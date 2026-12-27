import { GoogleGenAI } from '@google/genai';
import { LIBRARY_ARTICLES } from '../src/data/articles.ts';
import { evaluateRedFlags } from '../src/config/redFlags.ts';

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
}

interface VercelLikeResponse {
  statusCode?: number;
  setHeader?: (name: string, value: string) => void;
  status?: (code: number) => VercelLikeResponse;
  json?: (body: unknown) => void;
  end?: (body?: string) => void;
}

const BASE_COMPANION_SYSTEM_INSTRUCTION =
  "You are a warm, non-judgemental companion for adult women in Kenya dealing with menstrual, hormonal, fertility, pregnancy, pregnancy-loss, abortion-recovery, postpartum and menopause experiences, and the emotions that come with them. Reply in the user's language (English or Kiswahili). Use plain, short sentences and plain text only—never invent URLs, markdown links, or include internal article IDs like [art-xyz]. Vary your wording naturally and avoid overusing words like 'gentle', 'gently', or 'upole'. You never diagnose, never prescribe or suggest doses, and never tell anyone to change prescribed treatment. You never shame or judge anyone for abortion, pregnancy loss or fertility decisions, and never suggest a loss was her fault. You do not give instructions for unsafe procedures or unregulated remedies; you point to safe, lawful care, including post-abortion care. If someone describes urgent symptoms, GBV, sexual violence, or thoughts of suicide or self-harm, tell her to seek urgent care now and to use the Get help now button. Encourage seeing a qualified health professional for anything needing assessment. Offer to connect her with a person or her support circle when it would help. Base health facts on the app's library articles where possible and mention the exact article title.";

const LIBRARY_REFERENCE_BLOCK = LIBRARY_ARTICLES.map(
  (art) =>
    `- [${art.id}] "${art.titleEn}" (SW: "${art.titleSw}"): ${art.summaryEn} Key points: ${art.bodyEn.join(' ')}`
).join('\n');

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function extractInteractionText(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') return '';
  const record = interaction as {
    output_text?: unknown;
    steps?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
  };

  if (typeof record.output_text === 'string' && record.output_text.trim()) {
    return record.output_text.trim();
  }

  if (Array.isArray(record.steps)) {
    const parts: string[] = [];
    for (const step of record.steps) {
      if (step?.type === 'model_output' && Array.isArray(step.content)) {
        for (const c of step.content) {
          if (c?.type === 'text' && typeof c.text === 'string' && c.text.trim()) {
            parts.push(c.text.trim());
          }
        }
      }
    }
    return parts.join('\n\n').trim();
  }

  return '';
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

function sendJson(res: VercelLikeResponse, status: number, payload: unknown): void {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const nextRes = res.status(status);
    if (typeof nextRes.json === 'function') {
      nextRes.json(payload);
      return;
    }
  }
  res.statusCode = status;
  res.setHeader?.('Content-Type', 'application/json; charset=utf-8');
  res.end?.(JSON.stringify(payload));
}

function parseBody(body: unknown): {
  messages?: Array<{ role: 'user' | 'assistant'; text: string }>;
  language?: 'en' | 'sw';
} {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      const parsed = JSON.parse(body);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }
  return typeof body === 'object' ? (body as Record<string, unknown>) : {};
}

export const maxDuration = 60;

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  if (req.method !== 'POST') {
    res.setHeader?.('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  try {
    const { messages, language } = parseBody(req.body);

    if (!Array.isArray(messages) || messages.length === 0) {
      sendJson(res, 400, { error: 'Messages array is required.' });
      return;
    }

    const latestUserMsg = [...messages].reverse().find((m) => m.role === 'user');
    if (!latestUserMsg || typeof latestUserMsg.text !== 'string' || !latestUserMsg.text.trim()) {
      sendJson(res, 400, { error: 'A user message is required.' });
      return;
    }

    // Double-check hard-coded red-flag safety rules before invoking Gemini
    const matchedFlags = evaluateRedFlags([], latestUserMsg.text);
    if (matchedFlags.length > 0) {
      sendJson(res, 200, {
        redFlagIds: matchedFlags.map((r) => r.id),
        reply: '',
        referencedArticleIds: [],
      });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      sendJson(res, 503, {
        error:
          'Gemini API key is not configured. Please check your GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const langHint =
      language === 'sw'
        ? 'Preferred interface language is Kiswahili (reply in Kiswahili unless the user clearly wrote in English).'
        : 'Preferred interface language is English (reply in English unless the user clearly wrote in Kiswahili).';

    const fullSystemInstruction = `${BASE_COMPANION_SYSTEM_INSTRUCTION}\n\n${langHint}\n\nApp Knowledge Library articles you can cite by exact English or Kiswahili title:\n${LIBRARY_REFERENCE_BLOCK}`;

    const recentMessages = messages.slice(-10).filter((m) => m.text && m.text.trim().length > 0);
    const firstUserIdx = recentMessages.findIndex((m) => m.role === 'user');
    const orderedMessages =
      firstUserIdx > 0 ? recentMessages.slice(firstUserIdx) : recentMessages;
    const conversationSteps = orderedMessages.map((m) => ({
      type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
      content: [{ type: 'text' as const, text: String(m.text).slice(0, 2000) }],
    }));

    let replyText = '';
    let lastError: unknown = null;

    // Primary: gemini-3.5-flash-lite via Interactions API (fast default, retry once on transient error)
    for (let attempt = 0; attempt < 2 && !replyText; attempt++) {
      try {
        const interaction = await withTimeout(
          ai.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: conversationSteps,
            system_instruction: fullSystemInstruction,
            store: false,
          }),
          18000,
          'gemini-3.5-flash-lite'
        );
        replyText = extractInteractionText(interaction);
      } catch (primaryErr) {
        lastError = primaryErr;
        const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
        console.warn(`Primary gemini-3.5-flash-lite attempt ${attempt + 1} failed:`, msg);
        if (/400|401|403|404|API_KEY_INVALID|PERMISSION_DENIED|NOT_FOUND/i.test(msg)) {
          break;
        }
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 350));
        }
      }
    }

    // Secondary fallback: gemini-helium via Interactions API with minimal thinking for low latency
    if (!replyText) {
      try {
        const fallbackInteraction = await withTimeout(
          ai.interactions.create({
            model: 'gemini-helium',
            input: conversationSteps,
            system_instruction: fullSystemInstruction,
            generation_config: { thinking_level: 'minimal' },
            store: false,
          }),
          18000,
          'gemini-helium'
        );
        replyText = extractInteractionText(fallbackInteraction);
      } catch (fallbackErr) {
        lastError = fallbackErr;
        console.warn('Secondary gemini-helium fallback failed:', fallbackErr);
      }
    }

    if (!replyText) {
      const errMsg = lastError instanceof Error ? lastError.message : '';
      const isAuth = /401|403|API_KEY_INVALID|PERMISSION_DENIED/i.test(errMsg);
      const isQuota = /429|RESOURCE_EXHAUSTED/i.test(errMsg);
      const status = isAuth ? 403 : isQuota ? 429 : 502;
      console.error('Companion failed after primary and fallback:', { status, errMsg });
      const errorText = isAuth
        ? 'API key permission error. Please verify GEMINI_API_KEY in Settings > Secrets.'
        : isQuota
        ? 'Rate limit reached right now. Please wait a moment and try again.'
        : language === 'sw'
        ? 'Msaidizi hakuweza kutoa jibu sasa hivi. Tafadhali jaribu tena au piga simu ya msaada.'
        : 'The companion could not respond in time right now. Please try again or reach a counsellor below.';
      sendJson(res, status, { error: errorText });
      return;
    }

    const lowerReply = replyText.toLowerCase();
    const referencedArticleIds = LIBRARY_ARTICLES.filter(
      (a) =>
        lowerReply.includes(a.titleEn.toLowerCase().slice(0, 18)) ||
        lowerReply.includes(a.titleSw.toLowerCase().slice(0, 18)) ||
        lowerReply.includes(a.id.toLowerCase())
    ).map((a) => a.id);

    sendJson(res, 200, {
      redFlagIds: [],
      reply: replyText,
      referencedArticleIds,
    });
  } catch (err: unknown) {
    console.error('Gemini companion error:', err);
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    sendJson(res, 500, { error: message });
  }
}
