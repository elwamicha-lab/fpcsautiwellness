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
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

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
    <div className="max-w-3xl mx-auto flex flex-col gap-4">
      {/* Header explicitly labelled "AI companion – not a doctor" */}
      <div className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-[28px] sm:text-[30px] leading-[1.15] font-normal text-[#2B211D]">
              {t.companion.title}
            </h1>
            <p className="text-[15.5px] text-[#6B5A52] mt-1">{t.companion.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('hotline')}
              className="min-h-[44px] px-4 py-2 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-sm font-bold flex items-center gap-1.5"
            >
              <HeartHandshake className="w-4 h-4 stroke-[1.75]" />
              <span>{t.companion.talkToPerson}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateMessages([]);
              }}
              className="min-h-[44px] px-4 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4 stroke-[1.75]" />
              <span>{t.companion.newPrivateChat}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateMessages([]);
              }}
              className="min-h-[44px] px-4 py-2 rounded-full border border-[#E6D8CC] bg-[#FFFCF8] text-[#2B211D] hover:border-[#9A4A32] text-sm font-bold flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4 stroke-[1.75]" />
              <span>{t.companion.deleteChat}</span>
            </button>
          </div>
        </div>

        {!aiMemoryEnabled && (
          <p className="text-sm text-[#2B211D] bg-[#F1DFD5] border border-[#E6D8CC] rounded-[14px] px-4 py-2.5">
            {t.companion.memoryOffNotice}
          </p>
        )}
      </div>

      {/* Not-a-doctor disclaimer in a Rose clay box above the chat */}
      <div className="p-4 rounded-[20px] bg-[#F1DFD5] border border-[#E6D8CC] text-[15px] text-[#2B211D] leading-[1.5] space-y-2.5">
        <p>{t.companion.welcomeMessage}</p>
        <ReadAloudButton language={language} text={t.companion.welcomeMessage} compact />
      </div>

      {/* Chat Stream */}
      <div className="rounded-[22px] bg-[#F7F1EA] border border-[#E6D8CC] p-4 sm:p-5 space-y-4 min-h-[340px]">
        {messages.length === 0 && (
          <div className="space-y-4 pt-1">
            <CalmEmptyIllustration className="w-36 h-24 mx-auto" />
            <p className="text-sm font-bold text-[#6B5A52]">{t.companion.starterTitle}</p>
            <div className="space-y-2.5">
              {t.companion.starters.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="w-full min-h-[48px] px-5 py-3 rounded-[18px] border border-[#E6D8CC] bg-[#FFFCF8] hover:border-[#9A4A32] text-left text-[15px] text-[#2B211D]"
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
              className={`max-w-[90%] sm:max-w-[82%] px-5 py-3.5 text-[15.5px] leading-[1.5] whitespace-pre-wrap border space-y-3 ${
                msg.role === 'user'
                  ? 'bg-[#9A4A32] border-[#9A4A32] text-white rounded-[20px] rounded-br-[6px]'
                  : msg.isFallback
                  ? 'bg-[#F1DFD5] border-[#9A4A32] text-[#2B211D] rounded-[20px] rounded-bl-[6px]'
                  : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] rounded-[20px] rounded-bl-[6px]'
              }`}
            >
              <p>{msg.text}</p>

              {msg.isFallback && (
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('hotline')}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-sm font-bold inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-4 h-4 text-[#E2B04A]" />
                    <span>
                      {t.common.talkToPerson} ({PHONE_NUMBERS.talkToPersonHotline})
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onGetHelpNow}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-sm font-bold inline-flex items-center gap-1.5"
                  >
                    <AlertTriangle className="w-4 h-4 text-[#E2B04A]" />
                    <span>{t.common.getHelpNow}</span>
                  </button>
                </div>
              )}

              {msg.role === 'assistant' && msg.text && (
                <ReadAloudButton language={language} text={msg.text} compact />
              )}
            </div>

            <span className="text-xs text-[#6B5A52] mt-1 tabular-nums px-2">
              {msg.timestamp}
            </span>

            {msg.role === 'assistant' &&
              msg.referencedArticleIds &&
              msg.referencedArticleIds.length > 0 && (
                <div className="mt-2 space-y-2 w-full max-w-[90%] sm:max-w-[82%]">
                  <p className="text-sm font-bold text-[#6B5A52]">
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
                        className="w-full min-h-[44px] px-4 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-[#FFFCF8] text-[#7A3824] hover:bg-[#F1DFD5] text-left text-sm font-bold flex items-center gap-2"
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
          <div className="text-[15px] text-[#6B5A52] italic px-2">{t.common.loading}</div>
        )}
      </div>

      {/* Composer — pill with round Clay send button */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="rounded-full bg-[#FFFCF8] border border-[#E6D8CC] p-1.5 pl-4 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.companion.inputPlaceholder}
          aria-label={t.companion.inputPlaceholder}
          className="flex-1 min-w-0 min-h-[44px] py-2 text-[15.5px] text-[#2B211D] placeholder:text-[#6B5A52]/70 bg-transparent focus:outline-none"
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
          aria-label={t.companion.send}
          className="w-11 h-11 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] disabled:opacity-45 text-white flex items-center justify-center shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
