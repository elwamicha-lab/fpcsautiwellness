import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { LIBRARY_ARTICLES } from './src/data/articles.ts';
import { evaluateRedFlags } from './src/config/redFlags.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_COMPANION_SYSTEM_INSTRUCTION =
  "You are a warm, non-judgemental companion for adult women in Kenya dealing with menstrual, hormonal, fertility, pregnancy, pregnancy-loss, abortion-recovery, postpartum and menopause experiences, and the emotions that come with them. Reply in the user's language (English or Kiswahili). Use plain, short sentences. You never diagnose, never prescribe or suggest doses, and never tell anyone to change prescribed treatment. You never shame or judge anyone for abortion, pregnancy loss or fertility decisions, and never suggest a loss was her fault. You do not give instructions for unsafe procedures or unregulated remedies; you point to safe, lawful care, including post-abortion care. If someone describes urgent symptoms, GBV, sexual violence, or thoughts of suicide or self-harm, tell her to seek urgent care now and to use the Get help now button. Encourage seeing a qualified health professional for anything needing assessment. Offer to connect her with a person or her support circle when it would help. Base health facts on the app's library articles where possible and mention which article.";

const LIBRARY_REFERENCE_BLOCK = LIBRARY_ARTICLES.map(
  (art) =>
    `- [${art.id}] "${art.titleEn}" (SW: "${art.titleSw}"): ${art.summaryEn} Key points: ${art.bodyEn.join(' ')}`
).join('\n');

const app = express();
app.use(express.json({ limit: '1mb' }));

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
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
    outputs?: Array<{ type?: string; text?: string; content?: Array<{ text?: string }> }>;
  };

  if (typeof record.output_text === 'string' && record.output_text.trim()) {
    return record.output_text.trim();
  }

  if (Array.isArray(record.outputs)) {
    const parts: string[] = [];
    for (const out of record.outputs) {
      if (typeof out?.text === 'string' && out.text.trim()) {
        parts.push(out.text.trim());
      } else if (Array.isArray(out?.content)) {
        for (const c of out.content) {
          if (typeof c?.text === 'string' && c.text.trim()) {
            parts.push(c.text.trim());
          }
        }
      }
    }
    return parts.join('\n\n').trim();
  }

  return '';
}

app.post('/api/companion', async (req, res) => {
  try {
    const { messages, language } = req.body as {
      messages?: Array<{ role: 'user' | 'assistant'; text: string }>;
      language?: 'en' | 'sw';
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    const latestUserMsg = [...messages].reverse().find((m) => m.role === 'user');
    if (!latestUserMsg || typeof latestUserMsg.text !== 'string' || !latestUserMsg.text.trim()) {
      res.status(400).json({ error: 'A user message is required.' });
      return;
    }

    // Double-check hard-coded red-flag safety rules before invoking Gemini
    const matchedFlags = evaluateRedFlags([], latestUserMsg.text);
    if (matchedFlags.length > 0) {
      res.status(200).json({
        redFlagIds: matchedFlags.map((r) => r.id),
        reply: '',
        referencedArticleIds: [],
      });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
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
    const conversationSteps = recentMessages.map((m) => ({
      type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
      content: [{ type: 'text' as const, text: String(m.text).slice(0, 2000) }],
    }));

    let replyText = '';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: conversationSteps,
        system_instruction: fullSystemInstruction,
        store: false,
      });
      replyText = extractInteractionText(interaction);
    } catch (interactionErr) {
      console.warn('Interactions multi-turn call fell back:', interactionErr);
    }

    // Secondary fallback to standard generateContent if Interactions API returned blank or rejected turn replay
    if (!replyText) {
      const transcript = recentMessages
        .map((m) => `${m.role === 'user' ? 'User' : 'Companion'}: ${m.text.slice(0, 1500)}`)
        .join('\n\n');
      const fallbackRes = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: transcript || latestUserMsg.text,
        config: {
          systemInstruction: fullSystemInstruction,
        },
      });
      replyText = fallbackRes.text?.trim() || '';
    }

    if (!replyText) {
      res.status(502).json({
        error:
          language === 'sw'
            ? 'Msaidizi hakuweza kutoa jibu sasa hivi.'
            : 'The companion could not form a reply right now.',
      });
      return;
    }

    const lowerReply = replyText.toLowerCase();
    const referencedArticleIds = LIBRARY_ARTICLES.filter(
      (a) =>
        lowerReply.includes(a.titleEn.toLowerCase().slice(0, 18)) ||
        lowerReply.includes(a.titleSw.toLowerCase().slice(0, 18)) ||
        lowerReply.includes(a.id.toLowerCase())
    ).map((a) => a.id);

    res.json({
      redFlagIds: [],
      reply: replyText,
      referencedArticleIds,
    });
  } catch (err: unknown) {
    console.error('Gemini companion error:', err);
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
