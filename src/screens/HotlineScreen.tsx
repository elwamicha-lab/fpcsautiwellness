import React, { useState } from 'react';
import { Clock, HeartHandshake, MessageCircle, Phone, PhoneCall, Send } from 'lucide-react';
import { CallbackRequest, Language } from '../types/app';
import { HOTLINE_CONFIG } from '../data/hotline';
import { PHONE_NUMBERS } from '../config/phoneNumbers';
import { TRANSLATIONS } from '../config/translations';
import { URGENT_PALETTE } from '../config/theme';
import { CurvedDivider } from '../components/Illustrations';
import { ReadAloudButton, VoiceInputButton } from '../components/AccessibilityControls';

interface HotlineScreenProps {
  language: Language;
  outOfHoursDemo: boolean;
  onToggleOutOfHoursDemo: () => void;
  callbackQueue: CallbackRequest[];
  onSubmitCallback: (req: CallbackRequest) => void;
}

export const HotlineScreen: React.FC<HotlineScreenProps> = ({
  language,
  outOfHoursDemo,
  onToggleOutOfHoursDemo,
  callbackQueue,
  onSubmitCallback,
}) => {
  const [safeTime, setSafeTime] = useState('Today 4:00 PM – 5:00 PM');
  const [discreetNote, setDiscreetNote] = useState('Show caller ID as "Health Reminder"');
  const [channel, setChannel] = useState<'call' | 'whatsapp' | 'text'>('call');
  const [callbackKind, setCallbackKind] = useState<'general' | 'mental_wellness'>('general');
  const [textChatOpen, setTextChatOpen] = useState(false);
  const [chatMsgs, setChatMsgs] = useState<{ sender: 'me' | 'agent'; text: string }[]>([
    {
      sender: 'agent',
      text:
        language === 'sw'
          ? 'Hujambo, hapa ni Grace kutoka laini ya msaada. Unajisikiaje leo?'
          : 'Hello, this is Grace from the support desk. You are in a safe space — how can I support you today?',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  const isSw = language === 'sw';
  const t = TRANSLATIONS[language];

  const handleQueueCallback = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitCallback({
      id: `cb-${Date.now()}`,
      safeTime,
      discreetCallerNote: discreetNote.trim() || 'Discreet call',
      channel,
      kind: callbackKind,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'queued',
    });
    setActionBanner(
      callbackKind === 'mental_wellness'
        ? isSw
          ? `Ombi lako la kupigiwa simu ya ustawi wa akili (${PHONE_NUMBERS.mentalWellnessCallback}) limehifadhiwa kwa wakati wako salama.`
          : `Your mental-wellness callback request (${PHONE_NUMBERS.mentalWellnessCallback}) is queued for your chosen safe time.`
        : outOfHoursDemo
        ? isSw
          ? 'Ombi lako limehifadhiwa kwenye foleni kwa saa za kufungua. Laini za dharura ziko wazi saa 24.'
          : 'Your callback request is queued for opening hours. 24/7 crisis lines remain open below.'
        : isSw
        ? 'Ombi lako la kupigiwa simu limehifadhiwa kwa wakati wako salama.'
        : 'Your callback request is queued for your chosen safe time.'
    );
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatMsgs((prev) => [
      ...prev,
      { sender: 'me', text: msg },
      {
        sender: 'agent',
        text: isSw
          ? 'Asante kwa kushiriki. Nipo hapa kusikiliza bila hukumu—tuchukue hatua moja kwa wakati.'
          : 'Thank you for sharing that with me. I am listening without judgement—we can take this one step at a time.',
      },
    ]);
    setChatInput('');
  };

  const availabilityReadText = outOfHoursDemo
    ? isSw
      ? `Nje ya saa za kawaida. Laini za dharura ziko wazi saa 24. Laini ya dharura: ${PHONE_NUMBERS.crisisLine24h}. Msaada wa afya ya akili: ${PHONE_NUMBERS.mentalHealthCrisis}.`
      : `Currently out of hours. 24/7 crisis lines are open and callbacks can be queued. Crisis line: ${PHONE_NUMBERS.crisisLine24h}. Mental health crisis line: ${PHONE_NUMBERS.mentalHealthCrisis}.`
    : isSw
    ? `Washauri wanapatikana sasa. Muda wa kusubiri ni takriban dakika ${HOTLINE_CONFIG.estimatedWaitMinutes}.`
    : `Counsellors are available now. Estimated wait is about ${HOTLINE_CONFIG.estimatedWaitMinutes} minutes.`;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--theme-primary)' }}
          >
            {t.nav.hotline}
          </h1>
          <p className="text-base text-[#5C4752] mt-1">
            {isSw ? HOTLINE_CONFIG.hoursSw : HOTLINE_CONFIG.hoursEn}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start">
          <ReadAloudButton language={language} text={availabilityReadText} />
          <button
            type="button"
            onClick={onToggleOutOfHoursDemo}
            className="min-h-[44px] px-4 py-2 rounded-full border text-sm font-semibold"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
              color: '#3A2A33',
            }}
          >
            {outOfHoursDemo
              ? isSw
                ? 'Demo: Hali ya nje ya saa (Bofya kurudi)'
                : 'Demo: Out of hours ON (Switch to Open)'
              : isSw
              ? 'Demo: Jaribu hali ya nje ya saa'
              : 'Demo: Simulate out-of-hours'}
          </button>
        </div>
      </div>

      {/* Availability Status */}
      <section
        className="rounded-3xl border p-5 sm:p-6 space-y-2"
        style={{
          backgroundColor: outOfHoursDemo ? URGENT_PALETTE.surface : 'var(--theme-secondary-tint)',
          borderColor: outOfHoursDemo ? URGENT_PALETTE.border : 'var(--theme-secondary)',
        }}
      >
        <div
          className="flex items-center gap-2 font-semibold text-base"
          style={{ color: outOfHoursDemo ? URGENT_PALETTE.red : '#3A2A33' }}
        >
          <Clock className="w-5 h-5 shrink-0" />
          <span>
            {outOfHoursDemo
              ? isSw
                ? 'Nje ya saa za kawaida — Laini za dharura ziko wazi saa 24'
                : 'Currently out of hours — 24/7 crisis lines are open and callbacks can be queued'
              : isSw
              ? `Washauri wanapatikana sasa · Muda wa kusubiri ~dakika ${HOTLINE_CONFIG.estimatedWaitMinutes}`
              : `Counsellors available now · Estimated wait ~${HOTLINE_CONFIG.estimatedWaitMinutes} minutes`}
          </span>
        </div>
        {outOfHoursDemo && (
          <div className="pt-2 space-y-1 text-base text-[#3A2A33]">
            <p>
              {t.helpModal.crisisLine}:{' '}
              <strong className="tabular-nums">{PHONE_NUMBERS.crisisLine24h}</strong>
            </p>
            <p>
              {t.helpModal.mentalHealthLine}:{' '}
              <strong className="tabular-nums">{PHONE_NUMBERS.mentalHealthCrisis}</strong>
            </p>
          </div>
        )}
      </section>

      {actionBanner && (
        <div
          className="p-4 rounded-2xl border text-base font-semibold text-[#3A2A33]"
          style={{
            backgroundColor: 'var(--theme-secondary-tint)',
            borderColor: 'var(--theme-secondary)',
          }}
        >
          {actionBanner}
        </div>
      )}

      {/* Immediate contact options (numbers clearly shown on every call button) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={() =>
            setActionBanner(
              `${isSw ? 'Mfano wa kupiga simu:' : 'Prototype call:'} ${PHONE_NUMBERS.talkToPersonHotline}`
            )
          }
          className="min-h-[80px] p-5 rounded-3xl text-[#FBF6F1] text-left space-y-1"
          style={{ backgroundColor: 'var(--theme-primary)', boxShadow: 'var(--theme-shadow)' }}
        >
          <p className="text-base font-semibold flex items-center gap-2">
            <Phone className="w-4 h-4 shrink-0" />
            <span>
              {t.common.call} — {PHONE_NUMBERS.talkToPersonHotline}
            </span>
          </p>
          <p className="text-sm text-[#F6E3DE]">
            {isSw ? 'Zungumza na mshauri wa afya' : 'Speak directly with a counsellor'}
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            setActionBanner(
              `${isSw ? 'Mfano wa WhatsApp:' : 'Prototype WhatsApp:'} ${PHONE_NUMBERS.talkToPersonWhatsApp}`
            )
          }
          className="min-h-[80px] p-5 rounded-3xl border text-[#3A2A33] text-left space-y-1"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <p
            className="text-base font-semibold flex items-center gap-2"
            style={{ color: 'var(--theme-primary)' }}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>
              {t.common.whatsapp} — {PHONE_NUMBERS.talkToPersonWhatsApp}
            </span>
          </p>
          <p className="text-sm text-[#5C4752]">
            {isSw ? 'Ujumbe wa siri kupitia WhatsApp' : 'Private WhatsApp messaging'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setCallbackKind('mental_wellness');
            onSubmitCallback({
              id: `cb-mw-${Date.now()}`,
              safeTime,
              discreetCallerNote: discreetNote.trim() || 'Discreet wellness check-in',
              channel: 'call',
              kind: 'mental_wellness',
              createdAt: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
              status: 'queued',
            });
            setActionBanner(
              isSw
                ? `Ombi la kupigiwa simu ya ustawi wa akili limehifadhiwa (${PHONE_NUMBERS.mentalWellnessCallback}).`
                : `Mental-wellness callback requested (${PHONE_NUMBERS.mentalWellnessCallback}).`
            );
          }}
          className="min-h-[80px] p-5 rounded-3xl border text-left space-y-1"
          style={{
            backgroundColor: 'var(--theme-secondary-tint)',
            borderColor: 'var(--theme-secondary)',
            color: '#3A2A33',
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <p
            className="text-base font-semibold flex items-center gap-2"
            style={{ color: 'var(--theme-primary)' }}
          >
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>
              {t.helpModal.mentalWellnessCallback} — {PHONE_NUMBERS.mentalWellnessCallback}
            </span>
          </p>
          <p className="text-sm text-[#5C4752]">
            {isSw
              ? 'Mshauri wa afya ya akili atakupigia kwa siri'
              : 'A mental-wellness counsellor will call you discreetly'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setTextChatOpen((v) => !v)}
          className="min-h-[80px] p-5 rounded-3xl border text-left space-y-1"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-border)',
            color: '#3A2A33',
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <p
            className="text-base font-semibold flex items-center gap-2"
            style={{ color: 'var(--theme-primary)' }}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{isSw ? 'Gumzo la maandishi ndani ya programu' : 'In-app text chat'}</span>
          </p>
          <p className="text-sm text-[#5C4752]">
            {isSw ? 'Anza na mshauri hapa kimya kimya' : 'Chat quietly in-app'}
          </p>
        </button>
      </section>

      {/* In-app live text chat (mock) */}
      {textChatOpen && (
        <section
          className="rounded-3xl border p-6 space-y-4"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <h2 className="text-lg font-semibold text-[#3A2A33]">
            {isSw ? 'Gumzo la siri na mshauri' : 'Private text chat with a counsellor'}
          </h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {chatMsgs.map((m, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-2xl text-base max-w-[85%] leading-relaxed ${
                  m.sender === 'me' ? 'ml-auto' : 'border bg-[#FBF6F1]'
                }`}
                style={{
                  backgroundColor: m.sender === 'me' ? 'var(--theme-primary)' : '#FBF6F1',
                  color: m.sender === 'me' ? '#FBF6F1' : '#3A2A33',
                  borderColor: 'var(--theme-border)',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSendText} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={isSw ? 'Andika ujumbe...' : 'Write to the counsellor...'}
              className="flex-1 min-w-[180px] min-h-[48px] px-4 py-2.5 rounded-full border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            />
            <VoiceInputButton
              language={language}
              onTranscript={(spoken) =>
                setChatInput((prev) => (prev ? `${prev} ${spoken}` : spoken))
              }
            />
            <button
              type="submit"
              className="min-h-[48px] px-6 py-2.5 rounded-full text-[#FBF6F1] text-base font-semibold flex items-center gap-2"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Send className="w-4 h-4" />
              <span>{isSw ? 'Tuma' : 'Send'}</span>
            </button>
          </form>
        </section>
      )}

      <CurvedDivider />

      {/* Request callback with SAFE TIME and discreet caller-ID note */}
      <form
        onSubmit={handleQueueCallback}
        className="rounded-3xl border p-6 sm:p-7 space-y-5"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="flex items-center gap-2.5" style={{ color: 'var(--theme-primary)' }}>
          <PhoneCall className="w-5 h-5" />
          <h2 className="text-xl font-semibold text-[#3A2A33]">
            {isSw ? 'Omba kupigiwa simu wakati salama' : 'Request a callback at a safe time'}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCallbackKind('general')}
            className="min-h-[42px] px-4 py-1.5 rounded-full border text-sm font-semibold"
            style={{
              backgroundColor:
                callbackKind === 'general' ? 'var(--theme-primary)' : '#FBF6F1',
              borderColor:
                callbackKind === 'general' ? 'var(--theme-primary)' : 'var(--theme-border)',
              color: callbackKind === 'general' ? '#FBF6F1' : '#3A2A33',
            }}
          >
            {isSw ? 'Msaada wa kawaida' : 'General counsellor callback'} ({PHONE_NUMBERS.talkToPersonHotline})
          </button>
          <button
            type="button"
            onClick={() => setCallbackKind('mental_wellness')}
            className="min-h-[42px] px-4 py-1.5 rounded-full border text-sm font-semibold"
            style={{
              backgroundColor:
                callbackKind === 'mental_wellness' ? 'var(--theme-primary)' : '#FBF6F1',
              borderColor:
                callbackKind === 'mental_wellness'
                  ? 'var(--theme-primary)'
                  : 'var(--theme-border)',
              color: callbackKind === 'mental_wellness' ? '#FBF6F1' : '#3A2A33',
            }}
          >
            {t.helpModal.mentalWellnessCallback} ({PHONE_NUMBERS.mentalWellnessCallback})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="cb-time" className="block text-sm font-semibold text-[#3A2A33]">
              {isSw ? 'Wakati salama kwako' : 'Safe time window'}
            </label>
            <select
              id="cb-time"
              value={safeTime}
              onChange={(e) => setSafeTime(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <option>Today 4:00 PM – 5:00 PM</option>
              <option>Tomorrow 8:00 AM – 10:00 AM</option>
              <option>Tomorrow 1:00 PM – 3:00 PM</option>
              <option>Evening 7:00 PM – 8:30 PM</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="cb-channel" className="block text-sm font-semibold text-[#3A2A33]">
              {isSw ? 'Njia unayopendelea' : 'Preferred channel'}
            </label>
            <select
              id="cb-channel"
              value={channel}
              onChange={(e) => setChannel(e.target.value as 'call' | 'whatsapp' | 'text')}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <option value="call">{isSw ? 'Simu ya kawaida' : 'Voice call'}</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="text">{isSw ? 'Ujumbe wa maandishi' : 'Text message'}</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="cb-note" className="block text-sm font-semibold text-[#3A2A33]">
            {isSw ? 'Maelezo ya utambulisho wa siri wa mpigaji' : 'Discreet caller-ID note'}
          </label>
          <input
            id="cb-note"
            type="text"
            value={discreetNote}
            onChange={(e) => setDiscreetNote(e.target.value)}
            className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
            style={{ borderColor: 'var(--theme-border)' }}
          />
        </div>

        <button
          type="submit"
          className="min-h-[48px] px-7 py-3 rounded-full text-[#FBF6F1] text-base font-semibold"
          style={{ backgroundColor: 'var(--theme-primary)' }}
        >
          {outOfHoursDemo
            ? isSw
              ? 'Weka ombi kwenye foleni'
              : 'Queue callback request'
            : isSw
            ? 'Tuma ombi la kupigiwa simu'
            : 'Request callback'}
        </button>

        {callbackQueue.length > 0 && (
          <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--theme-border)' }}>
            <p className="text-sm font-semibold text-[#5C4752]">
              {isSw ? 'Maombi yako yaliyohifadhiwa:' : 'Your queued requests:'}
            </p>
            {callbackQueue.map((item) => (
              <div
                key={item.id}
                className="text-base text-[#3A2A33] bg-[#FBF6F1] p-3.5 rounded-2xl border"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <strong>{item.safeTime}</strong> · {item.channel}
                {item.kind === 'mental_wellness'
                  ? ` · ${t.helpModal.mentalWellnessCallback}`
                  : ''}{' '}
                · {item.discreetCallerNote}
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};
