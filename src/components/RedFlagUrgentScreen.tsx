import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  Phone,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CallbackRequest, EmergencyPathwayType, Language, RedFlagRule } from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { MOCK_URGENT_FACILITIES, PHONE_NUMBERS } from '../config/phoneNumbers';
import { KENYA_COUNTIES, KENYA_COUNTY_TOWNS } from '../data/counties';
import { URGENT_PALETTE } from '../config/theme';
import { ReadAloudButton } from './AccessibilityControls';

interface RedFlagUrgentScreenProps {
  language: Language;
  county: string;
  matchedRules: RedFlagRule[];
  initialPathway?: EmergencyPathwayType;
  onTalkToPerson: () => void;
  onQuickExit: () => void;
  onQueueCallback?: (req: CallbackRequest) => void;
  onCompleteFollowUp: (status: 'yes' | 'not_yet' | 'need_help') => void;
}

const PATHWAY_COPY: Record<
  EmergencyPathwayType,
  {
    tabEn: string;
    tabSw: string;
    titleEn: string;
    titleSw: string;
    subtitleEn: string;
    subtitleSw: string;
  }
> = {
  medical: {
    tabEn: 'Medical emergency',
    tabSw: 'Dharura ya matibabu',
    titleEn: 'Get urgent medical care now',
    titleSw: 'Pata huduma ya dharura ya matibabu sasa',
    subtitleEn:
      'What you described needs urgent in-person medical assessment right away. Please go to a hospital or call emergency support without waiting.',
    subtitleSw:
      'Ulichoeleza kinahitaji uchunguzi wa haraka wa daktari ana kwa ana mara moja. Tafadhali nenda hospitalini au piga simu ya dharura bila kusubiri.',
  },
  gbv: {
    tabEn: 'Gender-based violence',
    tabSw: 'Ukatili wa kijinsia (GBV)',
    titleEn: 'You deserve safety right now',
    titleSw: 'Unastahili usalama sasa hivi',
    subtitleEn:
      'What happened to you is never your fault. Move to a safer room or trusted neighbour if you can, use Quick Exit anytime, and reach confidential GBV help below.',
    subtitleSw:
      'Kilichokupata si kosa lako kamwe. Hamia sehemu salama ikiwa unaweza, tumia Toka haraka wakati wowote, na uwasiliane na msaada wa siri hapa chini.',
  },
  mental_health: {
    tabEn: 'Mental health crisis',
    tabSw: 'Shida ya afya ya akili',
    titleEn: 'Please stay — support is right here',
    titleSw: 'Tafadhali baki nasi — msaada upo hapa',
    subtitleEn:
      'Painful thoughts can feel overwhelming, and you do not have to carry this alone. Call a crisis line below or request an immediate mental-wellness callback.',
    subtitleSw:
      'Mawazo mazito yanaweza kulemea, lakini huhitaji kubeba hili peke yako. Piga laini ya msaada hapa chini au omba kupigiwa simu ya afya ya akili sasa.',
  },
  sexual_violence: {
    tabEn: 'Sexual violence',
    tabSw: 'Ukatili wa kijinsia / Ubakaji',
    titleEn: 'Confidential care & protection now',
    titleSw: 'Huduma ya siri na ulinzi sasa',
    subtitleEn:
      'It was never your fault. Seeking hospital care within 72 hours allows access to HIV prevention (PEP), emergency contraception, and caring trauma support—even if you are not ready to report to police.',
    subtitleSw:
      'Si kosa lako kamwe. Kufika hospitalini ndani ya saa 72 kunasaidia kupata dawa za kuzuia VVU (PEP), huduma ya dharura, na ushauri wenye huruma—hata kama hauko tayari kuripoti polisi bado.',
  },
};

export const RedFlagUrgentScreen: React.FC<RedFlagUrgentScreenProps> = ({
  language,
  county,
  matchedRules,
  initialPathway,
  onTalkToPerson,
  onQuickExit,
  onQueueCallback,
  onCompleteFollowUp,
}) => {
  const defaultPathway: EmergencyPathwayType =
    initialPathway || matchedRules[0]?.pathway || 'medical';

  const [activePathway, setActivePathway] = useState<EmergencyPathwayType>(defaultPathway);
  const [step, setStep] = useState<'urgent' | 'followup' | 'recorded'>('urgent');
  const [dialNote, setDialNote] = useState<string | null>(null);
  const [recordedChoice, setRecordedChoice] = useState<'yes' | 'not_yet' | 'need_help' | null>(
    null
  );
  const [centreCounty, setCentreCounty] = useState<string>(county || 'Nairobi');
  const [centreTown, setCentreTown] = useState<string>('all');
  const [showReportingSteps, setShowReportingSteps] = useState<boolean>(false);
  const [callbackWindow, setCallbackWindow] = useState<string>('As soon as possible (within 15 min)');
  const [callbackSent, setCallbackSent] = useState<boolean>(false);

  const t = TRANSLATIONS[language];
  const isSw = language === 'sw';
  const copy = PATHWAY_COPY[activePathway];

  const townsInCounty = KENYA_COUNTY_TOWNS[centreCounty] || [];

  const matchedFacilities = MOCK_URGENT_FACILITIES.filter((f) => {
    if (f.county !== centreCounty) return false;
    if (centreTown !== 'all' && f.town !== centreTown) return false;
    if (activePathway === 'gbv') return f.supportsGbv;
    if (activePathway === 'sexual_violence') return f.supportsSexualViolence;
    return true;
  });

  const handleCall = (label: string, num: string) => {
    setDialNote(
      isSw
        ? `Mfano wa simu ya dharura: ${label} (${num}). Katika programu halisi, hii hupiga simu mara moja.`
        : `Prototype emergency dial: ${label} (${num}). In a live app, this places the call immediately.`
    );
  };

  const handleMentalWellnessCallback = () => {
    if (onQueueCallback) {
      onQueueCallback({
        id: `cb-mw-${Date.now()}`,
        safeTime: callbackWindow,
        discreetCallerNote: `Mental-wellness callback (${PHONE_NUMBERS.mentalWellnessCallback})`,
        channel: 'call',
        kind: 'mental_wellness',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'queued',
      });
    }
    setCallbackSent(true);
  };

  const reportingStepsEn =
    activePathway === 'sexual_violence'
      ? [
          '1. Safety & medical care first: Go to a public hospital or Gender Violence Recovery Centre within 72 hours for PEP, emergency care, and a P3 medical report. You do not need a police OB number before getting medical treatment.',
          '2. Preserve evidence if safe: If you have not showered or washed clothes yet, place items in a clean paper bag (not plastic) until seen at the clinic.',
          '3. Report safely when ready: Visit the Police Gender Desk (or ask a hospital social worker or FIDA advocate to accompany you) to obtain an OB number and P3 form.',
          '4. Keep control of your safety: Use Quick Exit at the top of this screen whenever someone walks nearby.',
        ]
      : [
          '1. Put immediate physical safety first: Move away from danger if possible, or contact a trusted neighbour, friend, or chief.',
          '2. Document injuries at a clinic: Ask a clinician to record injuries and fill a P3 form—this confidential medical record helps if you decide to report later.',
          '3. Report safely: Contact the Police Gender Desk, County GBV officer, or FIDA legal aid for a protection order or shelter referral.',
          '4. Keep a discreet record: Use Quick Exit anytime to hide this screen.',
        ];

  const reportingStepsSw =
    activePathway === 'sexual_violence'
      ? [
          '1. Usalama na matibabu kwanza: Nenda hospitali ya umma au Kituo cha GVRC ndani ya saa 72 kupata PEP, huduma ya dharura, na ripoti ya P3. Huhitaji namba ya OB ya polisi kabla ya kutibiwa.',
          '2. Hifadhi ushahidi ikiwa ni salama: Ikiwa hujaoga au kufua nguo, weka kwenye mfuko wa karatasi (sio plastiki) hadi kliniki.',
          '3. Ripoti kwa usalama ukiwa tayari: Tembelea Dawati la Jinsia la Polisi (au mwombe mshauri wa hospitali akusindikize) kupata OB na fomu ya P3.',
          '4. Linda usalama wako: Tumia kitufe cha Toka haraka juu ya skrini wakati wowote.',
        ]
      : [
          '1. Tanguliza usalama wako: Ondoka sehemu yenye hatari ikiwa inawezekana, au mweleze jirani unayemwamini.',
          '2. Rekodi majeraha kliniki: Mwombe daktari arekodi majeraha na kujaza fomu ya P3 kwa ajili ya ushahidi wa kisheria.',
          '3. Ripoti kwa usalama: Wasiliana na Dawati la Jinsia la Polisi, afisa wa GBV, au FIDA kwa msaada wa kisheria na makazi salama.',
          '4. Linda faragha: Tumia Toka haraka wakati wowote kuficha skrini hii.',
        ];

  if (step === 'followup') {
    return (
      <div
        className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8 flex items-center justify-center"
        style={{ backgroundColor: URGENT_PALETTE.bg }}
      >
        <div
          className="w-full max-w-lg rounded-3xl border-2 p-6 sm:p-8 space-y-6"
          style={{
            backgroundColor: URGENT_PALETTE.bg,
            borderColor: URGENT_PALETTE.red,
            boxShadow: '0 4px 20px rgba(179, 38, 30, 0.1)',
          }}
        >
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#B3261E]">{t.redFlag.badge}</p>
            <h1 className="text-2xl font-semibold text-[#3A2A33]">{t.redFlag.followUpTitle}</h1>
            <p className="text-base text-[#3A2A33] leading-relaxed">{t.redFlag.followUpBody}</p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                setRecordedChoice('yes');
                setStep('recorded');
              }}
              className="w-full min-h-[52px] px-6 py-3 rounded-full bg-[#6B2D5C] hover:bg-[#56234A] text-[#FBF6F1] font-semibold text-base text-center"
            >
              {t.redFlag.gotCareYes}
            </button>
            <button
              type="button"
              onClick={() => {
                setRecordedChoice('not_yet');
                setStep('recorded');
              }}
              className="w-full min-h-[52px] px-6 py-3 rounded-full border-2 border-[#6B2D5C] text-[#6B2D5C] bg-[#FBF6F1] font-semibold text-base text-center"
            >
              {t.redFlag.gotCareNotYet}
            </button>
            <button
              type="button"
              onClick={() => setStep('urgent')}
              className="w-full min-h-[52px] px-6 py-3 rounded-full bg-[#B3261E] hover:bg-[#921D17] text-[#FBF6F1] font-semibold text-base text-center"
            >
              {t.redFlag.gotCareNeedHelp}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'recorded' && recordedChoice) {
    return (
      <div
        className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8 flex items-center justify-center"
        style={{ backgroundColor: URGENT_PALETTE.bg }}
      >
        <div
          className="w-full max-w-lg rounded-3xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: '#F6E3DE', borderColor: '#E5CFC9' }}
        >
          <div className="flex items-center gap-3 text-[#6B2D5C]">
            <CheckCircle2 className="w-7 h-7 shrink-0" />
            <h1 className="text-xl font-semibold text-[#3A2A33]">{t.redFlag.followUpRecorded}</h1>
          </div>
          {recordedChoice === 'not_yet' && (
            <p className="text-base text-[#3A2A33] bg-[#FBF6F1] border border-[#B3261E] rounded-2xl p-4 leading-relaxed">
              {isSw
                ? 'Tafadhali endelea kufika kituo cha afya haraka iwezekanavyo. Unaweza kubonyeza "Pata msaada sasa" wakati wowote.'
                : 'Please keep arranging transport to reach care as soon as you can. You can tap "Get help now" at any time.'}
            </p>
          )}
          <button
            type="button"
            onClick={() => onCompleteFollowUp(recordedChoice)}
            className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#6B2D5C] hover:bg-[#56234A] text-[#FBF6F1] font-semibold text-base"
          >
            {t.redFlag.returnSafe}
          </button>
        </div>
      </div>
    );
  }

  const callButtonsForPathway: { label: string; number: string }[] =
    activePathway === 'gbv'
      ? [
          { label: t.helpModal.gbvLine, number: PHONE_NUMBERS.gbvHelpline },
          { label: t.helpModal.nationalEmergency, number: PHONE_NUMBERS.nationalEmergency },
          { label: t.helpModal.crisisLine, number: PHONE_NUMBERS.crisisLine24h },
          {
            label: isSw ? 'Dawati la Jinsia Polisi' : 'Police Gender Desk',
            number: PHONE_NUMBERS.policeGenderDesk,
          },
        ]
      : activePathway === 'sexual_violence'
      ? [
          { label: t.helpModal.sexualViolenceLine, number: PHONE_NUMBERS.sexualViolenceHelpline },
          { label: t.helpModal.gbvLine, number: PHONE_NUMBERS.gbvHelpline },
          { label: t.helpModal.ambulance, number: PHONE_NUMBERS.emergencyAmbulance },
          { label: t.helpModal.crisisLine, number: PHONE_NUMBERS.crisisLine24h },
        ]
      : activePathway === 'mental_health'
      ? [
          { label: t.helpModal.mentalHealthLine, number: PHONE_NUMBERS.mentalHealthCrisis },
          { label: t.helpModal.mentalWellnessCallback, number: PHONE_NUMBERS.mentalWellnessCallback },
          { label: t.helpModal.crisisLine, number: PHONE_NUMBERS.crisisLine24h },
          { label: t.helpModal.nationalEmergency, number: PHONE_NUMBERS.nationalEmergency },
        ]
      : [
          { label: t.helpModal.ambulance, number: PHONE_NUMBERS.emergencyAmbulance },
          { label: t.helpModal.nationalEmergency, number: PHONE_NUMBERS.nationalEmergency },
          { label: t.helpModal.crisisLine, number: PHONE_NUMBERS.crisisLine24h },
          { label: t.helpModal.mentalHealthLine, number: PHONE_NUMBERS.mentalHealthCrisis },
        ];

  const readAloudPayload = `${isSw ? copy.titleSw : copy.titleEn}. ${
    isSw ? copy.subtitleSw : copy.subtitleEn
  } ${
    activePathway === 'gbv' || activePathway === 'sexual_violence'
      ? (isSw ? reportingStepsSw : reportingStepsEn).join(' ')
      : ''
  }`;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ backgroundColor: URGENT_PALETTE.bg, color: URGENT_PALETTE.text }}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="redflag-urgent-title"
    >
      {/* Solid #B3261E Urgent Header Band */}
      <div className="bg-[#B3261E] text-[#FBF6F1] px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-6 h-6 shrink-0" />
            <span className="text-base font-semibold">{t.redFlag.badge}</span>
          </div>
          <button
            type="button"
            onClick={onQuickExit}
            className="min-h-[44px] px-4 py-2 rounded-full bg-[#FBF6F1] text-[#3A2A33] text-sm font-semibold shrink-0"
          >
            {t.common.quickExit}
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8 space-y-6">
        {/* 4 Dedicated Emergency Pathway Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            ['medical', 'gbv', 'mental_health', 'sexual_violence'] as EmergencyPathwayType[]
          ).map((pid) => {
            const pCopy = PATHWAY_COPY[pid];
            const active = activePathway === pid;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => setActivePathway(pid)}
                className="min-h-[44px] px-3 py-2 rounded-2xl border text-xs sm:text-sm font-semibold text-center transition-colors"
                style={{
                  backgroundColor: active ? URGENT_PALETTE.red : '#FBF6F1',
                  borderColor: URGENT_PALETTE.red,
                  color: active ? '#FBF6F1' : URGENT_PALETTE.red,
                }}
              >
                {isSw ? pCopy.tabSw : pCopy.tabEn}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 id="redflag-urgent-title" className="text-3xl sm:text-4xl font-semibold text-[#B3261E]">
              {isSw ? copy.titleSw : copy.titleEn}
            </h1>
            <ReadAloudButton language={language} text={readAloudPayload} />
          </div>
          <p className="text-base text-[#3A2A33] leading-relaxed">
            {isSw ? copy.subtitleSw : copy.subtitleEn}
          </p>
        </div>

        {matchedRules.length > 0 && (
          <div
            className="rounded-3xl border-2 p-5 space-y-3"
            style={{ backgroundColor: URGENT_PALETTE.surface, borderColor: URGENT_PALETTE.red }}
          >
            <p className="text-sm font-semibold text-[#B3261E]">{t.redFlag.matchedSigns}</p>
            <ul className="space-y-2.5">
              {matchedRules.map((rule) => (
                <li key={rule.id} className="text-base text-[#3A2A33] leading-relaxed">
                  <span className="font-semibold">
                    {isSw ? rule.titleSw : rule.titleEn}:
                  </span>{' '}
                  <span>{isSw ? rule.descriptionSw : rule.descriptionEn}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {dialNote && (
          <div className="bg-[#E9F0EB] border border-[#8FA89A] text-[#3A2A33] rounded-2xl p-4 text-base font-semibold">
            {dialNote}
          </div>
        )}

        {/* Emergency Phone Numbers — actual phone number text shown inside every button */}
        <div
          className="rounded-3xl border-2 p-5 space-y-4"
          style={{ backgroundColor: '#FBF6F1', borderColor: URGENT_PALETTE.red }}
        >
          <h2 className="text-lg font-semibold text-[#B3261E] font-display">
            {t.redFlag.emergencyNumbers}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {callButtonsForPathway.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleCall(item.label, item.number)}
                className="min-h-[60px] px-5 py-3 rounded-full bg-[#B3261E] hover:bg-[#921D17] text-[#FBF6F1] text-left flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[#FBF6F1]/90">{item.label}</p>
                  <p className="text-sm font-semibold tabular-nums">
                    {t.common.call} {item.number}
                  </p>
                </div>
                <Phone className="w-5 h-5 shrink-0" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onTalkToPerson}
            className="w-full min-h-[52px] px-6 py-3 rounded-full bg-[#6B2D5C] hover:bg-[#56234A] text-[#FBF6F1] font-semibold text-base flex items-center justify-center gap-2"
          >
            <HeartHandshake className="w-5 h-5" />
            <span>
              {t.common.talkToPerson} ({PHONE_NUMBERS.talkToPersonHotline})
            </span>
          </button>
        </div>

        {/* Dedicated Mental-Wellness Callback option on Mental Health Crisis screen */}
        {activePathway === 'mental_health' && (
          <div
            className="rounded-3xl border p-5 space-y-4"
            style={{ backgroundColor: '#F6E3DE', borderColor: '#6B2D5C' }}
          >
            <div className="flex items-start gap-3">
              <PhoneCall className="w-5 h-5 text-[#6B2D5C] shrink-0 mt-1" />
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-[#3A2A33] font-display">
                  {t.helpModal.mentalWellnessCallback}
                </h2>
                <p className="text-sm text-[#3A2A33]">
                  {isSw
                    ? `Namba maalumu ya kupigiwa simu ya afya ya akili: ${PHONE_NUMBERS.mentalWellnessCallback}. Chagua muda na mshauri atakupigia kwa siri.`
                    : `Dedicated mental-wellness callback number: ${PHONE_NUMBERS.mentalWellnessCallback}. Choose a time and a trained counsellor will call you discreetly.`}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <select
                aria-label={isSw ? 'Muda salama wa kupigiwa simu' : 'Safe callback window'}
                value={callbackWindow}
                onChange={(e) => setCallbackWindow(e.target.value)}
                className="flex-1 min-h-[48px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                style={{ borderColor: '#E5CFC9' }}
              >
                <option value="As soon as possible (within 15 min)">
                  {isSw ? 'Haraka iwezekanavyo (ndani ya dakika 15)' : 'As soon as possible (within 15 min)'}
                </option>
                <option value="Today — quiet evening window">
                  {isSw ? 'Leo jioni kwa utulivu' : 'Today — quiet evening window'}
                </option>
                <option value="Tomorrow morning">
                  {isSw ? 'Kesho asubuhi' : 'Tomorrow morning'}
                </option>
              </select>
              <button
                type="button"
                onClick={handleMentalWellnessCallback}
                className="min-h-[48px] px-5 py-2.5 rounded-full bg-[#6B2D5C] text-[#FBF6F1] text-sm font-semibold"
              >
                {isSw ? 'Omba kupigiwa simu' : 'Request wellness callback'}
              </button>
            </div>

            {callbackSent && (
              <p className="text-sm font-semibold text-[#3A2A33] bg-[#E9F0EB] border border-[#8FA89A] rounded-2xl p-3.5">
                {isSw
                  ? `Ombi limehifadhiwa (${PHONE_NUMBERS.mentalWellnessCallback}). Mshauri atakupigia katika dirisha ulilochagua.`
                  : `Mental-wellness callback queued (${PHONE_NUMBERS.mentalWellnessCallback}). A counsellor will reach out in your chosen window.`}
              </p>
            )}
          </div>
        )}

        {/* How to report safely steps on GBV and Sexual Violence screens */}
        {(activePathway === 'gbv' || activePathway === 'sexual_violence') && (
          <div
            className="rounded-3xl border p-5 space-y-3"
            style={{ backgroundColor: '#F6E3DE', borderColor: '#B3261E' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2 font-display">
                <ShieldAlert className="w-5 h-5 text-[#B3261E]" />
                <span>{isSw ? 'Jinsi ya kuripoti kwa usalama' : 'How to report safely'}</span>
              </h2>
              <button
                type="button"
                onClick={() => setShowReportingSteps((v) => !v)}
                className="min-h-[42px] px-4 py-1.5 rounded-full border border-[#B3261E] bg-[#FBF6F1] text-[#B3261E] text-sm font-semibold"
              >
                {showReportingSteps
                  ? isSw
                    ? 'Ficha hatua'
                    : 'Hide steps'
                  : isSw
                  ? 'Onyesha hatua'
                  : 'Show steps'}
              </button>
            </div>

            {showReportingSteps || activePathway === 'gbv' || activePathway === 'sexual_violence' ? (
              <ul className="space-y-2.5 text-base text-[#3A2A33] leading-relaxed">
                {(isSw ? reportingStepsSw : reportingStepsEn).map((st) => (
                  <li key={st} className="bg-[#FBF6F1] rounded-2xl p-3.5 border border-[#E5CFC9]">
                    {st}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}

        {/* Nearest Centres / Find a GBV Support Centre Near Me (County -> Town) */}
        <div
          className="rounded-3xl border p-5 space-y-4"
          style={{ backgroundColor: URGENT_PALETTE.surface, borderColor: URGENT_PALETTE.border }}
        >
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#3A2A33] font-display flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#B3261E]" />
              <span>
                {activePathway === 'gbv' || activePathway === 'sexual_violence'
                  ? isSw
                    ? 'Tafuta kituo cha msaada wa GBV karibu nami'
                    : 'Find a GBV support centre near me'
                  : t.redFlag.nearestFacilities}
              </span>
            </h2>
            <p className="text-sm text-[#5C4752]">
              {isSw
                ? 'Chagua kaunti na mji kuona vituo vinavyopatikana bila kushiriki GPS.'
                : 'Select a county and town to view available centres without sharing GPS.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              aria-label={isSw ? 'Kaunti' : 'County'}
              value={centreCounty}
              onChange={(e) => {
                setCentreCounty(e.target.value);
                setCentreTown('all');
              }}
              className="min-h-[46px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: URGENT_PALETTE.border }}
            >
              {KENYA_COUNTIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              aria-label={isSw ? 'Mji' : 'Town'}
              value={centreTown}
              onChange={(e) => setCentreTown(e.target.value)}
              className="min-h-[46px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: URGENT_PALETTE.border }}
            >
              <option value="all">{isSw ? 'Miji yote katika kaunti' : 'All towns in county'}</option>
              {townsInCounty.map((tn) => (
                <option key={tn} value={tn}>
                  {tn}
                </option>
              ))}
            </select>
          </div>

          {matchedFacilities.length === 0 ? (
            <div className="p-4 rounded-2xl bg-[#FBF6F1] border border-[#D89691] text-base text-[#3A2A33]">
              {isSw
                ? `Hakuna kituo kilichoorodheshwa bado katika ${centreCounty}${
                    centreTown !== 'all' ? ` (${centreTown})` : ''
                  }. Tafadhali piga simu ya dharura hapo juu (${PHONE_NUMBERS.crisisLine24h}).`
                : `No facility listed yet in ${centreCounty}${
                    centreTown !== 'all' ? ` (${centreTown})` : ''
                  }. Please call the 24/7 helpline above (${PHONE_NUMBERS.crisisLine24h}).`}
            </div>
          ) : (
            <div className="divide-y divide-[#D89691]/50">
              {matchedFacilities.map((fac) => (
                <div
                  key={fac.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-[#3A2A33]">{fac.name}</p>
                    <p className="text-sm text-[#3A2A33] mt-0.5">
                      {fac.county} · {fac.town} · {isSw ? fac.hoursSw : fac.hoursEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCall(fac.name, fac.phone)}
                    className="min-h-[44px] px-4 py-2 rounded-full border-2 border-[#B3261E] bg-[#FBF6F1] text-[#B3261E] text-sm font-semibold shrink-0 flex items-center gap-1.5"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>
                      {t.common.call} {fac.phone}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-2 space-y-3 text-center">
          <p className="text-sm text-[#3A2A33]">{t.redFlag.cannotDismissNote}</p>
          <button
            type="button"
            onClick={() => setStep('followup')}
            className="w-full min-h-[50px] px-6 py-3 rounded-full border-2 border-[#B3261E] bg-[#FBF6F1] text-[#B3261E] hover:bg-[#F6E4E1] text-base font-semibold"
          >
            {t.redFlag.followUpButton}
          </button>
        </div>
      </div>
    </div>
  );
};
