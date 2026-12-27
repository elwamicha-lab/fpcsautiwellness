import React, { useState } from 'react';
import { Clock, HeartHandshake, MessageCircle, Phone, PhoneCall, Send } from 'lucide-react';
import { CallbackRequest, Language } from '../types/app';
import { HOTLINE_CONFIG } from '../data/hotline';
import { PHONE_NUMBERS } from '../config/phoneNumbers';
import { TRANSLATIONS } from '../config/translations';
import { SAUTILUME_PHOTOS } from '../config/photos';
import { CurvedDivider } from '../components/Illustrations';
import { SafePhoto } from '../components/SautiLumeBrand';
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
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-5 items-center">
        <div className="space-y-3">
          <div>
            <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
              {t.nav.hotline}
            </h1>
            <p className="text-[15.5px] text-[#6B5A52] mt-1">
              {isSw ? HOTLINE_CONFIG.hoursSw : HOTLINE_CONFIG.hoursEn}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start">
            <ReadAloudButton language={language} text={availabilityReadText} />
            <button
              type="button"
              onClick={onToggleOutOfHoursDemo}
              className="min-h-[44px] px-4 py-2 rounded-full border border-[#E6D8CC] bg-[#FFFCF8] text-[#2B211D] hover:border-[#9A4A32] text-sm font-bold"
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

        {/* Talk to a person card photo */}
        <SafePhoto
          src={SAUTILUME_PHOTOS.care}
          alt={
            isSw
              ? 'Mshauri wa afya akisikiliza kwa utulivu'
              : 'A compassionate Kenyan counsellor listening warmly in conversation'
          }
          className="w-full max-w-[360px] md:max-w-none aspect-[4/3] mx-auto md:mx-0"
          roundedClass="rounded-[22px]"
          imgClassName="object-cover object-[50%_20%]"
        />
      </div>

      {/* Availability Status */}
      <section
        className={`rounded-[22px] border p-5 space-y-2 ${
          outOfHoursDemo
            ? 'bg-[#F1DFD5] border-[#2B211D]'
            : 'bg-[#F1DFD5] border-[#E6D8CC]'
        }`}
      >
        <div className="flex items-center gap-2 font-bold text-[15.5px] text-[#2B211D]">
          <Clock className="w-5 h-5 shrink-0 text-[#9A4A32]" />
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
          <div className="pt-2 space-y-1 text-[15.5px] text-[#2B211D]">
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
        <div className="p-4 rounded-[18px] border border-[#9A4A32] bg-[#F1DFD5] text-[15px] font-bold text-[#2B211D]">
          {actionBanner}
        </div>
      )}

      {/* Immediate contact options (Ink call buttons with Phone icon + Call) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={() =>
            setActionBanner(
              `${isSw ? 'Mfano wa kupiga simu:' : 'Prototype call:'} ${PHONE_NUMBERS.talkToPersonHotline}`
            )
          }
          className="min-h-[82px] p-5 rounded-[22px] bg-[#2B211D] hover:bg-[#1A1310] text-white text-left space-y-1"
        >
          <p className="text-[15.5px] font-bold flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#E2B04A] shrink-0" />
            <span>
              {t.common.call} — {PHONE_NUMBERS.talkToPersonHotline}
            </span>
          </p>
          <p className="text-sm text-white/80">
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
          className="min-h-[82px] p-5 rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] hover:border-[#9A4A32] text-[#2B211D] text-left space-y-1"
        >
          <p className="text-[15.5px] font-bold flex items-center gap-2 text-[#9A4A32]">
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>
              {t.common.whatsapp} — {PHONE_NUMBERS.talkToPersonWhatsApp}
            </span>
          </p>
          <p className="text-sm text-[#6B5A52]">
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
          className="min-h-[82px] p-5 rounded-[22px] border border-[#E6D8CC] bg-[#F1DFD5] hover:border-[#9A4A32] text-left space-y-1"
        >
          <p className="text-[15.5px] font-bold flex items-center gap-2 text-[#2B211D]">
            <HeartHandshake className="w-4 h-4 text-[#9A4A32] shrink-0" />
            <span>
              {t.helpModal.mentalWellnessCallback} — {PHONE_NUMBERS.mentalWellnessCallback}
            </span>
          </p>
          <p className="text-sm text-[#6B5A52]">
            {isSw
              ? 'Mshauri wa afya ya akili atakupigia kwa siri'
              : 'A mental-wellness counsellor will call you discreetly'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setTextChatOpen((v) => !v)}
          className="min-h-[82px] p-5 rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] hover:border-[#9A4A32] text-left space-y-1"
        >
          <p className="text-[15.5px] font-bold flex items-center gap-2 text-[#9A4A32]">
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{isSw ? 'Gumzo la maandishi ndani ya programu' : 'In-app text chat'}</span>
          </p>
          <p className="text-sm text-[#6B5A52]">
            {isSw ? 'Anza na mshauri hapa kimya kimya' : 'Chat quietly in-app'}
          </p>
        </button>
      </section>

      {/* In-app live text chat (mock) */}
      {textChatOpen && (
        <section className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 space-y-4">
          <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
            {isSw ? 'Gumzo la siri na mshauri' : 'Private text chat with a counsellor'}
          </h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {chatMsgs.map((m, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-[20px] text-[15px] max-w-[85%] leading-[1.5] ${
                  m.sender === 'me'
                    ? 'ml-auto bg-[#9A4A32] text-white rounded-br-[6px]'
                    : 'border border-[#E6D8CC] bg-[#F7F1EA] text-[#2B211D] rounded-bl-[6px]'
                }`}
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
              className="flex-1 min-w-[180px] min-h-[50px] px-4 py-2.5 rounded-full border border-[#E6D8CC] bg-[#F7F1EA] text-[15.5px] text-[#2B211D]"
            />
            <VoiceInputButton
              language={language}
              onTranscript={(spoken) =>
                setChatInput((prev) => (prev ? `${prev} ${spoken}` : spoken))
              }
            />
            <button
              type="submit"
              className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[15px] font-bold flex items-center gap-2"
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
        className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
            <PhoneCall className="w-[18px] h-[18px] stroke-[1.75]" />
          </span>
          <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
            {isSw ? 'Omba kupigiwa simu wakati salama' : 'Request a callback at a safe time'}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCallbackKind('general')}
            className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-bold ${
              callbackKind === 'general'
                ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D]'
            }`}
          >
            {isSw ? 'Msaada wa kawaida' : 'General counsellor callback'} ({PHONE_NUMBERS.talkToPersonHotline})
          </button>
          <button
            type="button"
            onClick={() => setCallbackKind('mental_wellness')}
            className={`min-h-[44px] px-4 py-2 rounded-full border text-sm font-bold ${
              callbackKind === 'mental_wellness'
                ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D]'
            }`}
          >
            {t.helpModal.mentalWellnessCallback} ({PHONE_NUMBERS.mentalWellnessCallback})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="cb-time" className="block text-sm font-bold text-[#2B211D]">
              {isSw ? 'Wakati salama kwako' : 'Safe time window'}
            </label>
            <select
              id="cb-time"
              value={safeTime}
              onChange={(e) => setSafeTime(e.target.value)}
              className="w-full min-h-[50px] px-4 py-2.5 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
            >
              <option>Today 4:00 PM – 5:00 PM</option>
              <option>Tomorrow 8:00 AM – 10:00 AM</option>
              <option>Tomorrow 1:00 PM – 3:00 PM</option>
              <option>Evening 7:00 PM – 8:30 PM</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="cb-channel" className="block text-sm font-bold text-[#2B211D]">
              {isSw ? 'Njia unayopendelea' : 'Preferred channel'}
            </label>
            <select
              id="cb-channel"
              value={channel}
              onChange={(e) => setChannel(e.target.value as 'call' | 'whatsapp' | 'text')}
              className="w-full min-h-[50px] px-4 py-2.5 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
            >
              <option value="call">{isSw ? 'Simu ya kawaida' : 'Voice call'}</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="text">{isSw ? 'Ujumbe wa maandishi' : 'Text message'}</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="cb-note" className="block text-sm font-bold text-[#2B211D]">
            {isSw ? 'Maelezo ya utambulisho wa siri wa mpigaji' : 'Discreet caller-ID note'}
          </label>
          <input
            id="cb-note"
            type="text"
            value={discreetNote}
            onChange={(e) => setDiscreetNote(e.target.value)}
            className="w-full min-h-[50px] px-4 py-2.5 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[15.5px] font-bold"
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
          <div className="pt-4 border-t border-[#E6D8CC] space-y-2.5">
            <p className="text-sm font-bold text-[#6B5A52]">
              {isSw ? 'Maombi yako yaliyohifadhiwa:' : 'Your queued requests:'}
            </p>
            {callbackQueue.map((item) => (
              <div
                key={item.id}
                className="text-[15px] text-[#2B211D] bg-[#F7F1EA] p-3.5 rounded-[14px] border border-[#E6D8CC]"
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
