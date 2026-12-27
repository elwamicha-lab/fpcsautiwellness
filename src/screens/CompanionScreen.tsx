import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  HeartHandshake,
  Phone,
  PlusCircle,
  Send,
  Trash2,
} from 'lucide-react';
import { CompanionMessage, Language, RedFlagRule, ScreenId } from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { evaluateRedFlags, RED_FLAG_RULES } from '../config/redFlags';
import { PHONE_NUMBERS } from '../config/phoneNumbers';
import { LIBRARY_ARTICLES } from '../data/articles';
import { CalmEmptyIllustration } from '../components/Illustrations';
import { ReadAloudButton, VoiceInputButton } from '../components/AccessibilityControls';

interface CompanionScreenProps {
  language: Language;
  aiMemoryEnabled: boolean;
  messages: CompanionMessage[];
  onUpdateMessages: (msgs: CompanionMessage[]) => void;
  onTriggerRedFlag: (rules: RedFlagRule[]) => void;
  onNavigate: (screen: ScreenId, articleId?: string) => void;
  onGetHelpNow: () => void;
}

export const CompanionScreen: React.FC<CompanionScreenProps> = ({
  language,
  aiMemoryEnabled,
  messages,
  onUpdateMessages,
  onTriggerRedFlag,
  onNavigate,
  onGetHelpNow,
}) => {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  const t = TRANSLATIONS[language];
  const isSw = language === 'sw';

  const createFallbackAssistantMessage = (reason?: string): CompanionMessage => ({
    id: `a-fallback-${Date.now()}`,
    role: 'assistant',
    isFallback: true,
    text: isSw
      ? `${
          reason ? `${reason} ` : 'Samahani, msaidizi wa AI hakuweza kujibu sasa hivi. '
        }Hauko peke yako — unaweza kuzungumza na mshauri wa kibinadamu au kupiga laini ya msaada (${PHONE_NUMBERS.talkToPersonHotline}).`
      : `${
          reason ? `${reason} ` : 'I am sorry, the AI companion could not respond right now. '
        }You do not have to carry this alone — you can talk directly with a trained Kenyan counsellor or call our helpline (${PHONE_NUMBERS.talkToPersonHotline}).`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const matchedFlags = evaluateRedFlags([], trimmed);
    if (matchedFlags.length > 0) {
      setInput('');
      onTriggerRedFlag(matchedFlags);
      return;
    }

    const userMsg: CompanionMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextMessages = [...messages, userMsg];
    onUpdateMessages(nextMessages);
    setInput('');
    setIsSending(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 32000);

    try {
      const response = await fetch('/api/companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          language,
          messages: nextMessages
            .filter((m) => !m.isFallback)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? ((await response.json()) as {
            redFlagIds?: string[];
            reply?: string;
            referencedArticleIds?: string[];
            error?: string;
          })
        : { error: undefined, redFlagIds: undefined, reply: undefined, referencedArticleIds: undefined };

      if (!response.ok) {
        onUpdateMessages([...nextMessages, createFallbackAssistantMessage(data.error)]);
        return;
      }

      if (Array.isArray(data.redFlagIds) && data.redFlagIds.length > 0) {
        const matched = RED_FLAG_RULES.filter((r) => data.redFlagIds!.includes(r.id));
        onTriggerRedFlag(matched);
        return;
      }

      const cleanReply = data.reply?.trim();
      if (!cleanReply) {
        onUpdateMessages([...nextMessages, createFallbackAssistantMessage(data.error)]);
        return;
      }

      const botMsg: CompanionMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: cleanReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        referencedArticleIds: data.referencedArticleIds ?? [],
      };
      onUpdateMessages([...nextMessages, botMsg]);
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError';
      onUpdateMessages([
        ...nextMessages,
        createFallbackAssistantMessage(
          timedOut
            ? isSw
              ? 'Muunganisho umechukua muda mrefu sana kujibu.'
              : 'The connection took too long to respond.'
            : undefined
        ),
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5">
      {/* Header explicitly labelled "AI companion – not a doctor" */}
      <div
        className="rounded-3xl border p-5 sm:p-6 space-y-3"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: 'var(--theme-primary)' }}>
              {t.companion.title}
            </h1>
            <p className="text-base text-[#5C4752] mt-0.5">{t.companion.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('hotline')}
              className="min-h-[44px] px-4 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <HeartHandshake className="w-4 h-4" />
              <span>{t.companion.talkToPerson}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateMessages([]);
              }}
              className="min-h-[44px] px-4 py-2 rounded-full border bg-[#FBF6F1] text-[#3A2A33] text-sm font-semibold flex items-center gap-1.5"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t.companion.newPrivateChat}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateMessages([]);
              }}
              className="min-h-[44px] px-4 py-2 rounded-full border bg-[#FBF6F1] text-[#B3261E] text-sm font-semibold flex items-center gap-1.5"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.companion.deleteChat}</span>
            </button>
          </div>
        </div>

        {!aiMemoryEnabled && (
          <p
            className="text-sm text-[#3A2A33] border rounded-2xl px-4 py-2.5"
            style={{ backgroundColor: '#FBF6F1', borderColor: 'var(--theme-border)' }}
          >
            {t.companion.memoryOffNotice}
          </p>
        )}
      </div>

      {/* Chat Stream */}
      <div
        className="rounded-3xl border p-5 sm:p-6 space-y-4 min-h-[360px]"
        style={{
          backgroundColor: 'var(--theme-surface-elevated)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div
          className="p-4 rounded-2xl border text-base text-[#3A2A33] leading-relaxed space-y-3"
          style={{ backgroundColor: 'var(--theme-secondary-tint)', borderColor: 'var(--theme-secondary)' }}
        >
          <p>{t.companion.welcomeMessage}</p>
          <ReadAloudButton language={language} text={t.companion.welcomeMessage} compact />
        </div>

        {messages.length === 0 && (
          <div className="space-y-4 pt-2">
            <CalmEmptyIllustration className="w-36 h-24 mx-auto" />
            <p className="text-sm font-semibold text-[#5C4752]">{t.companion.starterTitle}</p>
            <div className="space-y-2.5">
              {t.companion.starters.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="w-full min-h-[48px] px-5 py-3 rounded-2xl border text-left text-base text-[#3A2A33]"
                  style={{
                    backgroundColor: 'var(--theme-surface)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className="max-w-[90%] sm:max-w-[82%] rounded-3xl px-5 py-3.5 text-base leading-relaxed whitespace-pre-wrap border space-y-3"
              style={
                msg.role === 'user'
                  ? {
                      backgroundColor: 'var(--theme-primary)',
                      borderColor: 'var(--theme-primary)',
                      color: '#FBF6F1',
                    }
                  : msg.isFallback
                  ? {
                      backgroundColor: '#F6E4E1',
                      borderColor: '#D89691',
                      color: '#3A2A33',
                    }
                  : {
                      backgroundColor: 'var(--theme-surface)',
                      borderColor: 'var(--theme-border)',
                      color: '#3A2A33',
                    }
              }
            >
              <p>{msg.text}</p>

              {msg.isFallback && (
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('hotline')}
                    className="min-h-[44px] px-4 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold inline-flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--theme-primary)' }}
                  >
                    <Phone className="w-4 h-4" />
                    <span>
                      {t.common.talkToPerson} ({PHONE_NUMBERS.talkToPersonHotline})
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onGetHelpNow}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-[#B3261E] text-[#FBF6F1] text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>{t.common.getHelpNow}</span>
                  </button>
                </div>
              )}

              {msg.role === 'assistant' && msg.text && (
                <ReadAloudButton language={language} text={msg.text} compact />
              )}
            </div>

            <span className="text-xs text-[#5C4752] mt-1 tabular-nums px-2">
              {msg.timestamp}
            </span>

            {msg.role === 'assistant' &&
              msg.referencedArticleIds &&
              msg.referencedArticleIds.length > 0 && (
                <div className="mt-2 space-y-2 w-full max-w-[90%] sm:max-w-[82%]">
                  <p className="text-sm font-semibold text-[#5C4752]">
                    {t.companion.mentionedArticles}
                  </p>
                  {msg.referencedArticleIds.map((artId) => {
                    const art = LIBRARY_ARTICLES.find((a) => a.id === artId);
                    if (!art) return null;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => onNavigate('library', art.id)}
                        className="w-full min-h-[44px] px-4 py-2 rounded-full border text-left text-sm font-semibold flex items-center gap-2"
                        style={{
                          backgroundColor: '#FBF6F1',
                          borderColor: 'var(--theme-primary)',
                          color: 'var(--theme-primary)',
                        }}
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span className="truncate">{isSw ? art.titleSw : art.titleEn}</span>
                      </button>
                    );
                  })}
                </div>
              )}
          </div>
        ))}

        {isSending && (
          <div className="text-base text-[#5C4752] italic px-2">{t.common.loading}</div>
        )}
      </div>

      {/* Composer with Voice-to-Text Microphone */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="rounded-3xl sm:rounded-full border p-2 flex flex-wrap sm:flex-nowrap items-center gap-2"
        style={{
          backgroundColor: 'var(--theme-surface-elevated)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.companion.inputPlaceholder}
          aria-label={t.companion.inputPlaceholder}
          className="flex-1 min-w-[180px] min-h-[46px] px-4 py-2 text-base text-[#3A2A33] bg-transparent focus:outline-none"
        />
        <VoiceInputButton
          language={language}
          compact
          onTranscript={(spoken) =>
            setInput((prev) => (prev.trim() ? `${prev.trim()} ${spoken}` : spoken))
          }
        />
        <button
          type="submit"
          disabled={!input.trim() || isSending}
          className="min-h-[46px] px-5 py-2 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold flex items-center gap-1.5 shrink-0"
          style={{ backgroundColor: 'var(--theme-primary)' }}
        >
          <Send className="w-4 h-4" />
          <span>{t.companion.send}</span>
        </button>
      </form>
    </div>
  );
};
