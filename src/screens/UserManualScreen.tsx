import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { Language, ScreenId } from '../types/app';
import { APP_CONFIG } from '../config/appConfig';
import { URGENT_PALETTE } from '../config/theme';
import { BotanicalAccent, CurvedDivider } from '../components/Illustrations';
import { ReadAloudButton } from '../components/AccessibilityControls';

interface UserManualScreenProps {
  language: Language;
  onNavigate: (screen: ScreenId) => void;
  onGetHelpNow: () => void;
  onQuickExit: () => void;
}

interface ManualSection {
  id: string;
  titleEn: string;
  titleSw: string;
  summaryEn: string;
  summarySw: string;
  stepsEn: string[];
  stepsSw: string[];
  targetScreen?: ScreenId;
  buttonLabelEn?: string;
  buttonLabelSw?: string;
}

const MANUAL_SECTIONS: ManualSection[] = [
  {
    id: 'sec-onboarding',
    titleEn: '1. Onboarding & Under-18 Protection',
    titleSw: '1. Usajili na Ulinzi wa Chini ya Miaka 18',
    summaryEn: 'Set your language, verify you are 18+, choose a pseudonym, and select your county and town.',
    summarySw: 'Chagua lugha yako, thibitisha una miaka 18+, chagua jina bandia, na uchague kaunti na mji wako.',
    stepsEn: [
      'Choose English or Kiswahili first. You can switch languages on any screen.',
      'Enter your date of birth. Anyone under 18 sees a kind message explaining the app is for adults and a parent or guardian needs to be involved, with a Child Helpline (PLACEHOLDER - VERIFY), and cannot enter any other screen.',
      'Accept the Terms & Privacy Summary, then choose separately whether to opt in to sensitive health data storage.',
      'Pick a display name or pseudonym and a botanical avatar — no face photo, exact street address, or GPS location is ever asked.',
      'Select your Kenyan county (all 47 counties listed) and town, and choose the support you want. Profile hidden and discreet notifications start ON.',
    ],
    stepsSw: [
      'Chagua Kiingereza au Kiswahili kwanza. Unaweza kubadilisha lugha kwenye skrini yoyote.',
      'Weka tarehe yako ya kuzaliwa. Walio chini ya miaka 18 huona ujumbe wa upole ukieleza programu ni ya watu wazima na mzazi au mlezi anahitaji kushirikishwa, pamoja na Laini ya Msaada kwa Watoto (PLACEHOLDER - VERIFY), na hawaruhusiwi kufungua skrini nyingine.',
      'Kubali Masharti na Faragha, kisha chagua kando iwapo unakubali kuhifadhi taarifa nyeti za afya.',
      'Chagua jina bandia na ishara ya mmea — hatuombi picha ya uso, anwani kamili, wala eneo la GPS.',
      'Chagua kaunti yako (kaunti zote 47 za Kenya) na mji wako, kisha chagua msaada unaotaka.',
    ],
  },
  {
    id: 'sec-home',
    titleEn: '2. Home Dashboard',
    titleSw: '2. Ukurasa wa Nyumbani',
    summaryEn: 'Your calm starting hub with seven hideable cards tailored to your stage.',
    summarySw: 'Sehemu yako ya kuanzia yenye kadi saba zinazoweza kufichwa kulingana na mahitaji yako.',
    stepsEn: [
      'Tap "Hide card" on any card you do not want on screen right now.',
      'Tap "Customize cards" or "Show all cards" anytime to bring hidden cards back.',
      'If you record a pregnancy loss in the Loss Support pathway, all pregnancy-progress content is automatically hidden across the dashboard.',
    ],
    stepsSw: [
      'Bonyeza "Ficha kadi" kwenye kadi yoyote usiyotaka kuona kwa sasa.',
      'Bonyeza "Panga kadi" au "Onyesha kadi zote" wakati wowote kuzirudisha.',
      'Ukirekodi kupoteza mimba, maudhui yote ya ufuatiliaji wa ujauzito huondolewa kiotomatiki.',
    ],
    targetScreen: 'home',
    buttonLabelEn: 'Open Home',
    buttonLabelSw: 'Fungua Nyumbani',
  },
  {
    id: 'sec-symptoms',
    titleEn: '3. Symptom Check-In & Urgent Emergency Rules',
    titleSw: '3. Ukaguzi wa Dalili na Kanuni za Dharura',
    summaryEn: 'Tap category icon tabs to log symptoms cleanly in your browser. Urgent signs skip straight to emergency help.',
    summarySw: 'Bofya vichupo vya ikoni kurekodi dalili kwenye kivinjari chako pekee. Dalili za hatari huenda moja kwa moja kwenye msaada wa dharura.',
    stepsEn: [
      'Choose from 6 tappable category icon tabs: Bleeding, Pain, Mood and mental health, Pregnancy, Discharge, and Other.',
      'Enter when the symptom started using a number and unit selector: Days (0–31) or Months (1–12), select how often it comes, set severity (0–10), and optionally use your microphone for free-text notes.',
      'If you report heavy bleeding lasting more than 7 days, heavy bleeding with dizziness or fainting, suicidal thoughts, physical violence, or sexual violence, the normal flow stops immediately and opens the matching urgent emergency screen (Medical emergency, Gender-based violence, Mental health crisis, or Sexual violence).',
      'Your symptom check stays in your browser and is never sent to an external platform.',
    ],
    stepsSw: [
      'Chagua kutoka vichupo 6 vyenye ikoni: Kutokwa damu, Maumivu, Hisia na afya ya akili, Ujauzito, Uchafu wa uke, na Mengineyo.',
      'Weka muda ilipoanza kwa namba na kipimo: Siku (0–31) au Miezi (1–12), chagua marudio, weka ukali (0–10), na unaweza kutumia kipaza sauti kuongeza maelezo.',
      'Ukiripoti damu nyingi kwa zaidi ya siku 7, damu nyingi na kizunguzungu au kuzimia, mawazo ya kujidhuru, ukatili wa kimwili, au ukatili wa kijinsia, programu hukuletea skrini ya dharura inayolingana mara moja.',
      'Ukaguzi wako wa dalili unabaki kwenye kivinjari chako na hautumwi kwa jukwaa lolote la nje.',
    ],
    targetScreen: 'symptoms',
    buttonLabelEn: 'Open Symptom Check-In',
    buttonLabelSw: 'Fungua Ukaguzi wa Dalili',
  },
  {
    id: 'sec-companion',
    titleEn: '4. AI Companion – Not a Doctor',
    titleSw: '4. Msaidizi wa AI – Si Daktari',
    summaryEn: 'Have a warm, judgement-free conversation in English or Kiswahili, with voice input and read-aloud support.',
    summarySw: 'Zungumza kwa upole na bila hukumu kwa Kiingereza au Kiswahili, ukitumia sauti au kusikiliza majibu.',
    stepsEn: [
      'Before any message is sent, the app checks it against the local urgent safety rules first.',
      'You can speak using the microphone button or have any assistant reply read aloud.',
      'If the companion cannot reach the server, it shows a gentle helpline fallback message with "Talk to a person" and "Get help now" buttons.',
      'Use "New private chat" or "Delete chat" anytime to clear the conversation.',
    ],
    stepsSw: [
      'Kabla ya ujumbe kutumwa, programu hukagua kanuni za hatari ndani ya kivinjari kwanza.',
      'Unaweza kutumia kitufe cha kipaza sauti au kusikiliza majibu yakisomwa kwa sauti.',
      'Ikiwa seva haipatikani, ujumbe wa msaada wenye laini za simu na vitufe vya "Zungumza na mtu" au "Pata msaada sasa" huonekana.',
      'Tumia "Mazungumzo mapya ya siri" au "Futa mazungumzo" wakati wowote.',
    ],
    targetScreen: 'companion',
    buttonLabelEn: 'Open AI Companion',
    buttonLabelSw: 'Fungua Msaidizi wa AI',
  },
  {
    id: 'sec-library',
    titleEn: '5. Knowledge Library',
    titleSw: '5. Maktaba ya Maarifa',
    summaryEn: 'Read 15 guides including Family planning after pregnancy loss, HIV information, and Gender-based violence.',
    summarySw: 'Soma miongozo 15 ikiwemo Uzazi wa mpango baada ya kupoteza mimba, Taarifa za VVU, na Ukatili wa kijinsia.',
    stepsEn: [
      'Filter by topic—including Family planning & contraception after pregnancy loss, HIV information, and Gender-based violence—or by life stage.',
      'Every article displays its author, clinical reviewer, sources, and last review date, plus a "Read aloud" button.',
      'Tap Bookmark or Save offline (browser cache) to keep guides handy.',
    ],
    stepsSw: [
      'Chuja kwa mada—ikiwemo Uzazi wa mpango baada ya kupoteza mimba, Taarifa za VVU, na Ukatili wa kijinsia—au hatua ya maisha.',
      'Kila makala inaonyesha mwandishi, mkaguzi wa kimatibabu, vyanzo, tarehe ya ukaguzi, na kitufe cha "Soma kwa sauti".',
      'Tumia alamisho au "Hifadhi bila mtandao" kuhifadhi miongozo.',
    ],
    targetScreen: 'library',
    buttonLabelEn: 'Open Library',
    buttonLabelSw: 'Fungua Maktaba',
  },
  {
    id: 'sec-loss',
    titleEn: '6. Pregnancy Loss Pathway',
    titleSw: '6. Msaada Baada ya Kupoteza Mimba',
    summaryEn: 'Skippable, trauma-informed support that protects you from pregnancy content.',
    summarySw: 'Msaada wa upole unaoweza kurukwa na unaoondoa maudhui yote ya ujauzito.',
    stepsEn: [
      'Every question—including loss type and current stage—is optional and can be skipped.',
      'Recording a loss immediately removes all pregnancy-progress content and reminders across the entire app.',
      'Choose what to do with your due date: keep it privately, set a gentle reminder, or delete it completely.',
      'Use "Read aloud" for quiet audio reading and write private remembrance notes by typing or using voice input.',
    ],
    stepsSw: [
      'Kila swali—ikiwemo aina ya kupoteza na hatua yako—ni la hiari na linaweza kurukwa.',
      'Ukirekodi kupoteza mimba, maudhui yote ya ujauzito huondolewa mara moja kwenye programu nzima.',
      'Chagua cha kufanya na tarehe iliyotarajiwa: hifadhi kwa siri, weka ukumbusho wa upole, au futa kabisa.',
      'Tumia "Soma kwa sauti" au uandike kumbukumbu za siri kwa kuandika au kipaza sauti.',
    ],
    targetScreen: 'loss',
    buttonLabelEn: 'Open Loss Support',
    buttonLabelSw: 'Fungua Msaada wa Kupoteza',
  },
  {
    id: 'sec-care',
    titleEn: '7. Find Care, Insurance & Structured Referrals',
    titleSw: '7. Tafuta Huduma, Bima na Rufaa',
    summaryEn: 'Filter facilities by County then Town across all 47 counties, filter by SHA or private insurance, and print referrals.',
    summarySw: 'Chuja vituo kwa Kaunti kisha Mji katika kaunti zote 47, chagua bima (SHA au bima binafsi), na chapisha rufaa.',
    stepsEn: [
      'Pick your County (all 47 Kenyan counties) then Town—only matching facilities appear, and exact location or GPS is never requested.',
      'Filter by insurance (SHA or placeholder private insurers), speciality (including GBV support centres), cost tier, telehealth, or language.',
      'Every call button shows the actual phone number placeholder text ("PLACEHOLDER - VERIFY").',
      'Tap "Request referral" to complete the structured referral form (main symptom, onset, frequency, intensity 1–10, other symptoms, note, and mandatory consent checkbox) and download or print the referral summary card.',
    ],
    stepsSw: [
      'Chagua Kaunti yako (kaunti zote 47) kisha Mji—vituo vinavyolingana pekee ndivyo huonyeshwa bila kuomba GPS.',
      'Chuja kwa bima (SHA au orodha ya mfano ya bima binafsi), taaluma (ikiwemo vituo vya GBV), gharama, huduma ya simu, au lugha.',
      'Kila kitufe cha kupiga simu huonyesha namba ya maandishi ("PLACEHOLDER - VERIFY").',
      'Bonyeza "Omba rufaa" kujaza fomu kamili ya rufaa pamoja na kisanduku cha idhini ya lazima, kisha pakua au chapisha kadi ya muhtasari.',
    ],
    targetScreen: 'care',
    buttonLabelEn: 'Open Find Care',
    buttonLabelSw: 'Fungua Tafuta Huduma',
  },
  {
    id: 'sec-circles',
    titleEn: '8. Circles (Peer Communities)',
    titleSw: '8. Miduara ya Msaada wa Rika',
    summaryEn: 'Connect safely in four facilitator-led groups with strict privacy boundaries.',
    summarySw: 'Ungana kwa usalama katika miduara minne inayosimamiwa kwa faragha kali.',
    stepsEn: [
      'You must review and accept the circle guidelines before viewing or posting.',
      'Posts with sensitive details are hidden behind a content warning until you tap "Show anyway".',
      'In Miscarriage & Loss Support, pregnancy announcements and baby photos are prohibited, and you can hide specific topics.',
      'Use Report, Mute, or Block anytime. Forwarding is disabled, and Direct Messages only open when both people opt in.',
    ],
    stepsSw: [
      'Lazima ukubali mwongozo wa mduara kabla ya kuona au kuchapisha.',
      'Machapisho yenye maudhui mazito hufichwa nyuma ya onyo hadi ubonyeze "Onyesha hata hivyo".',
      'Katika mduara wa kupoteza mimba, matangazo ya ujauzito na picha za watoto haziruhusiwi, na unaweza kuficha mada.',
      'Unaweza kuripoti, kunyamazisha, au kuzuia. Ujumbe wa ana kwa ana hufunguka tu nyote wawili mkikubali.',
    ],
    targetScreen: 'circles',
    buttonLabelEn: 'Open Circles',
    buttonLabelSw: 'Fungua Miduara',
  },
  {
    id: 'sec-hotline',
    titleEn: '9. Emergency Pathways & Talk to a Person',
    titleSw: '9. Njia za Dharura na Zungumza na Mtu',
    summaryEn: 'Four separate emergency screens, safe reporting steps for GBV, and a mental-wellness callback option.',
    summarySw: 'Skrini nne za dharura, hatua za kuripoti GBV kwa usalama, na chaguo la kupigiwa simu ya ustawi wa akili.',
    stepsEn: [
      'Tap "Get help now" on any screen to open Medical emergency, Gender-based violence, Mental health crisis, or Sexual violence pathways.',
      'On the Gender-based violence screen, call the GBV helpline, search GBV centres by County & Town, and read step-by-step "How to report safely" guidance.',
      'On Hotline or Mental health crisis, request a discreet mental-wellness callback ("PLACEHOLDER - VERIFY") at a safe time window.',
      'Every call button shows its full placeholder phone number as visible text.',
    ],
    stepsSw: [
      'Bonyeza "Pata msaada sasa" kwenye skrini yoyote kufungua dharura ya matibabu, ukatili wa kijinsia, mgogoro wa akili, au ukatili wa kijinsia (kingono).',
      'Kwenye skrini ya GBV, piga laini ya GBV, tafuta vituo kwa Kaunti na Mji, na soma hatua za kuripoti kwa usalama.',
      'Kwenye Laini ya Msaada au mgogoro wa akili, omba kupigiwa simu ya ustawi wa akili ("PLACEHOLDER - VERIFY") wakati salama.',
      'Kila kitufe cha simu huonyesha namba yake wazi kama maandishi.',
    ],
    targetScreen: 'hotline',
    buttonLabelEn: 'Open Hotline',
    buttonLabelSw: 'Fungua Laini ya Msaada',
  },
  {
    id: 'sec-tracker',
    titleEn: '10. Mood Tracker & PIN-Protected Private Journal',
    titleSw: '10. Kifuatiliaji cha Hisia na Shajara Binafsi ya Siri',
    summaryEn: 'Track moods over 30 days and write private journal entries saved in your browser behind your 4-digit PIN.',
    summarySw: 'Fuatilia hisia kwa siku 30 na andika maingizo ya shajara yanayohifadhiwa kwenye kivinjari chako nyuma ya PIN ya tarakimu 4.',
    stepsEn: [
      'Log daily mood (1–5), pain, bleeding, energy, sleep, hot flushes, and cycle days, and view your 30-day chart.',
      'Switch to the "Private journal" tab to write dated entries, add optional folder tags (Bleeding, Moods, Pain, Wellbeing, Other), and dictate using your microphone.',
      'If a 4-digit PIN is set in Privacy & Safety, opening the Private journal prompts for your PIN first.',
    ],
    stepsSw: [
      'Andika hisia za kila siku (1–5), maumivu, damu, nguvu, usingizi, joto la ghafla, na hedhi kwenye chati ya siku 30.',
      'Fungua kichupo cha "Shajara binafsi" kuandika maingizo yenye tarehe, chaguo la folda, na kipaza sauti.',
      'Ikiwa PIN ya tarakimu 4 imewekwa kwenye Faragha na Usalama, Shajara binafsi itahitaji PIN yako kwanza.',
    ],
    targetScreen: 'tracker',
    buttonLabelEn: 'Open Tracker & Journal',
    buttonLabelSw: 'Fungua Kifuatiliaji na Shajara',
  },
  {
    id: 'sec-privacy',
    titleEn: '11. Privacy, Browser History & Delete All Data',
    titleSw: '11. Faragha, Vitufe vya Kurudi na Futa Taarifa Zote',
    summaryEn: 'Manage consents, PIN lock on app open, Discreet Mode, browser Back support, and "Delete all my data".',
    summarySw: 'Dhibiti idhini, kufuli ya PIN mwanzoni, Hali ya Siri, kitufe cha kurudi cha kivinjari, na "Futa taarifa zangu zote".',
    stepsEn: [
      'Your profile, PIN lock, journal entries, mood logs, and saved preferences stay in your browser localStorage. When a PIN is set, the app locks automatically on reload.',
      'Your browser Back button navigates smoothly between screens within the app instead of exiting.',
      'Use "Delete all my data" at the bottom of Privacy & Safety to wipe all localStorage records immediately and return to onboarding.',
    ],
    stepsSw: [
      'Wasifu wako, PIN, shajara, na rekodi za hisia huhifadhiwa kwenye localStorage ya kivinjari. PIN ikiwekwa, programu hujifunga inapofunguliwa upya.',
      'Kitufe cha Kurudi (Back) cha kivinjari kinakurudisha kwenye skrini ya nyuma ndani ya programu.',
      'Tumia "Futa taarifa zangu zote" kwenye Faragha na Usalama kufuta rekodi zote mara moja.',
    ],
    targetScreen: 'privacy',
    buttonLabelEn: 'Open Privacy & Safety',
    buttonLabelSw: 'Fungua Faragha na Usalama',
  },
];

export const UserManualScreen: React.FC<UserManualScreenProps> = ({
  language,
  onNavigate,
  onGetHelpNow,
  onQuickExit,
}) => {
  const [openIds, setOpenIds] = useState<string[]>(['sec-onboarding', 'sec-symptoms']);
  const isSw = language === 'sw';

  const toggleSection = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <section
        className="rounded-3xl border p-6 sm:p-7 flex items-start justify-between gap-4"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5" style={{ color: 'var(--theme-primary)' }}>
            <BookOpenCheck className="w-5 h-5" />
            <span className="text-sm font-semibold">
              {isSw ? 'Mwongozo wa Mtumiaji na Majaribio' : 'User Manual and Testing Guide'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#3A2A33]">
            {APP_CONFIG.workingTitle}
          </h1>
          <p className="text-base text-[#5C4752] leading-relaxed">
            {isSw
              ? 'Mwongozo huu wa hatua kwa hatua unaeleza jinsi ya kutumia na kujaribu kila sehemu ya mfano huu kwa usalama. Namba zote za simu zimewekwa kama PLACEHOLDER - VERIFY.'
              : 'This step-by-step manual explains how to use and test every feature in the prototype safely. All records, providers, and phone numbers are placeholders marked "PLACEHOLDER - VERIFY".'}
          </p>
          <ReadAloudButton
            language={language}
            text={
              isSw
                ? 'Mwongozo huu wa hatua kwa hatua unaeleza jinsi ya kutumia kila sehemu ya programu kwa usalama.'
                : 'This step-by-step manual explains how to use and test every feature in the prototype safely.'
            }
          />
        </div>
        <BotanicalAccent className="w-12 h-12 shrink-0 hidden sm:block" />
      </section>

      {/* Global Controls Quick Reference */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-secondary-tint)',
          borderColor: 'var(--theme-secondary)',
        }}
      >
        <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
          <span>
            {isSw
              ? 'Vidhibiti vya Usalama Vilivyopo Kwenye Kila Skrini'
              : 'Always-Available Safety Controls (Every Screen)'}
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-base">
          <div
            className="bg-[#FBF6F1] rounded-2xl border p-4 space-y-2.5"
            style={{ borderColor: URGENT_PALETTE.border }}
          >
            <p className="font-semibold" style={{ color: URGENT_PALETTE.red }}>
              {isSw ? 'Pata msaada sasa' : 'Get help now'}
            </p>
            <p className="text-sm text-[#5C4752] leading-relaxed">
              {isSw
                ? 'Hufungua njia 4 za dharura, namba za msaada (PLACEHOLDER - VERIFY), vituo vilivyo karibu, na Zungumza na mtu.'
                : 'Opens 4 emergency pathways, helpline numbers (PLACEHOLDER - VERIFY), nearest facilities, and Talk to a person.'}
            </p>
            <button
              type="button"
              onClick={onGetHelpNow}
              className="min-h-[42px] px-4 py-1.5 rounded-full text-[#FBF6F1] text-sm font-semibold"
              style={{ backgroundColor: URGENT_PALETTE.red }}
            >
              {isSw ? 'Jaribu sasa' : 'Try now'}
            </button>
          </div>

          <div
            className="bg-[#FBF6F1] rounded-2xl border p-4 space-y-2.5"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <p className="font-semibold text-[#3A2A33]">
              {isSw ? 'Toka haraka (Quick exit)' : 'Quick exit'}
            </p>
            <p className="text-sm text-[#5C4752] leading-relaxed">
              {isSw
                ? 'Hubadilisha skrini mara moja kuwa ukurasa wa hali ya hewa Kenya. Bofya chini ya ukurasa kurudi.'
                : 'Instantly replaces the screen with a neutral Kenya weather page. Tap the bottom footer link to return.'}
            </p>
            <button
              type="button"
              onClick={onQuickExit}
              className="min-h-[42px] px-4 py-1.5 rounded-full border text-sm font-semibold text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              {isSw ? 'Jaribu sasa' : 'Try now'}
            </button>
          </div>

          <div
            className="bg-[#FBF6F1] rounded-2xl border p-4 space-y-2.5"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <p
              className="font-semibold flex items-center gap-1.5"
              style={{ color: 'var(--theme-primary)' }}
            >
              <Globe className="w-4 h-4" />
              <span>{isSw ? 'Lugha (EN / SW)' : 'Language (EN / SW)'}</span>
            </p>
            <p className="text-sm text-[#5C4752] leading-relaxed">
              {isSw
                ? 'Kitufe cha EN / SW juu ya skrini hubadilisha maandishi yote kati ya Kiingereza na Kiswahili.'
                : 'The EN / SW button in the top bar translates all interface screens between English and Kiswahili.'}
            </p>
          </div>
        </div>
      </section>

      {/* Red-Flag Testing Tip */}
      <section
        className="rounded-3xl border p-5 sm:p-6 space-y-2"
        style={{
          backgroundColor: URGENT_PALETTE.surface,
          borderColor: URGENT_PALETTE.border,
        }}
      >
        <p className="text-base font-semibold flex items-center gap-2" style={{ color: URGENT_PALETTE.red }}>
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>
            {isSw
              ? 'Jinsi ya kujaribu tahadhari za dharura (Urgent Rules)'
              : 'How to test urgent emergency pathway rules'}
          </span>
        </p>
        <p className="text-base text-[#3A2A33] leading-relaxed">
          {isSw
            ? 'Katika Ukaguzi wa Dalili, chagua damu nyingi kwa zaidi ya siku 7 au damu nyingi yenye kizunguzungu, au andika "suicidal thoughts", "physical violence", au "sexual violence". Skrini ya dharura inayolingana itafunguka mara moja ndani ya kivinjari.'
            : 'In Symptom Check-In, select heavy bleeding for more than 7 days or heavy bleeding with dizziness/fainting, or report suicidal thoughts, physical violence, or sexual violence. The matching emergency pathway opens immediately without sending symptom inputs to any external platform.'}
        </p>
      </section>

      <CurvedDivider />

      {/* Expandable Sections */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-[#3A2A33]">
            {isSw ? 'Mwongozo wa Skrini Zote' : 'Guide to Every Screen'}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setOpenIds(MANUAL_SECTIONS.map((s) => s.id))}
              className="text-sm font-semibold min-h-[40px] px-3 rounded-full"
              style={{ color: 'var(--theme-primary)' }}
            >
              {isSw ? 'Fungua zote' : 'Expand all'}
            </button>
            <button
              type="button"
              onClick={() => setOpenIds([])}
              className="text-sm font-semibold text-[#5C4752] min-h-[40px] px-3 rounded-full"
            >
              {isSw ? 'Funga zote' : 'Collapse all'}
            </button>
          </div>
        </div>

        {MANUAL_SECTIONS.map((sec) => {
          const isOpen = openIds.includes(sec.id);
          return (
            <article
              key={sec.id}
              className="rounded-3xl border overflow-hidden"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                boxShadow: 'var(--theme-shadow)',
              }}
            >
              <button
                type="button"
                onClick={() => toggleSection(sec.id)}
                className="w-full min-h-[60px] p-5 flex items-center justify-between gap-3 text-left transition-colors"
              >
                <div>
                  <h3 className="text-lg font-semibold text-[#3A2A33]">
                    {isSw ? sec.titleSw : sec.titleEn}
                  </h3>
                  <p className="text-sm text-[#5C4752] mt-0.5 leading-relaxed">
                    {isSw ? sec.summarySw : sec.summaryEn}
                  </p>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-[#5C4752] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#5C4752] shrink-0" />
                )}
              </button>

              {isOpen && (
                <div
                  className="px-5 pb-5 pt-3 border-t space-y-4"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <ReadAloudButton
                    language={language}
                    text={`${isSw ? sec.titleSw : sec.titleEn}. ${(isSw
                      ? sec.stepsSw
                      : sec.stepsEn
                    ).join(' ')}`}
                  />
                  <ol className="list-decimal list-inside space-y-2 text-base text-[#3A2A33] leading-relaxed">
                    {(isSw ? sec.stepsSw : sec.stepsEn).map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                  {sec.targetScreen && (
                    <button
                      type="button"
                      onClick={() => onNavigate(sec.targetScreen!)}
                      className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold inline-flex items-center gap-2 border"
                      style={{
                        backgroundColor: 'var(--theme-surface)',
                        borderColor: 'var(--theme-border)',
                        color: 'var(--theme-primary)',
                      }}
                    >
                      <span>{isSw ? sec.buttonLabelSw : sec.buttonLabelEn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
