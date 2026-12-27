import React, { useState } from 'react';
import {
  Download,
  EyeOff,
  FileText,
  HelpCircle,
  Lock,
  MapPin,
  Palette,
  ShieldCheck,
  Trash2,
  UserCog,
} from 'lucide-react';
import { AccessLogEntry, Language, ScreenId, ThemeChoice, UserProfile } from '../types/app';
import { APP_CONFIG } from '../config/appConfig';
import { APP_THEMES } from '../config/theme';
import { KENYA_COUNTIES, KENYA_COUNTY_TOWNS } from '../data/counties';
import { TRANSLATIONS } from '../config/translations';
import { CurvedDivider } from '../components/Illustrations';
import { ReadAloudButton } from '../components/AccessibilityControls';

interface PrivacySafetyScreenProps {
  language: Language;
  profile: UserProfile;
  accessLog: AccessLogEntry[];
  journalCount?: number;
  symptomCheckCount?: number;
  onToggleConsent: (key: keyof UserProfile['consents']) => void;
  onToggleDiscreetMode: () => void;
  onPreviewDiscreetSplash: () => void;
  onSelectTheme: (theme: ThemeChoice) => void;
  onUpdateLocation?: (county: string, town: string) => void;
  onSetPin: (pin: string | null) => void;
  onLockNow: () => void;
  onDeleteAccount: () => void;
  onQuickExit: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const PrivacySafetyScreen: React.FC<PrivacySafetyScreenProps> = ({
  language,
  profile,
  accessLog,
  journalCount = 0,
  symptomCheckCount = 0,
  onToggleConsent,
  onToggleDiscreetMode,
  onPreviewDiscreetSplash,
  onSelectTheme,
  onUpdateLocation,
  onSetPin,
  onLockNow,
  onDeleteAccount,
  onQuickExit,
  onNavigate,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [exportJson, setExportJson] = useState<string | null>(null);
  const [confirmDeleteAcct, setConfirmDeleteAcct] = useState(false);

  const isSw = language === 'sw';
  const t = TRANSLATIONS[language];
  const themeOrder: ThemeChoice[] = ['warm', 'calm', 'neutral'];
  const countyTowns = KENYA_COUNTY_TOWNS[profile.county] ?? [profile.county];

  const consentsList: {
    key: keyof UserProfile['consents'];
    titleEn: string;
    titleSw: string;
    descEn: string;
    descSw: string;
  }[] = [
    {
      key: 'sensitiveHealthData',
      titleEn: 'Sensitive health data storage',
      titleSw: 'Kuhifadhi taarifa nyeti za afya',
      descEn: 'Keep symptom notes, tracker logs, journal entries, and loss notes locally in this browser.',
      descSw: 'Hifadhi kumbukumbu za dalili, kifuatiliaji, na shajara kwenye kivinjari hiki pekee.',
    },
    {
      key: 'aiMemory',
      titleEn: 'AI companion memory',
      titleSw: 'Kumbukumbu ya msaidizi wa AI',
      descEn: 'When OFF, AI companion chats clear automatically when you start a new chat.',
      descSw: 'Ikizimwa, mazungumzo ya AI hufutika unapoanza mazungumzo mapya.',
    },
    {
      key: 'shareWithProviders',
      titleEn: 'Sharing with care providers',
      titleSw: 'Kushiriki na watoa huduma',
      descEn: 'Allow selected appointment referrals to include summary notes you approve.',
      descSw: 'Ruhusu rufaa ulizochagua zijumuishe muhtasari uliouidhinisha.',
    },
    {
      key: 'shareWithTrustedPeople',
      titleEn: 'Sharing with trusted people',
      titleSw: 'Kushiriki na watu unaowaamini',
      descEn: 'Allow invited people to view remembrance notes you explicitly mark as shared.',
      descSw: 'Ruhusu watu uliowaalika kuona kumbukumbu ulizoweka kama zilizoshirikiwa.',
    },
    {
      key: 'research',
      titleEn: 'Anonymised women’s health research',
      titleSw: 'Utafiti wa afya ya wanawake bila majina',
      descEn: 'Optional consent for future de-identified research (always OFF by default).',
      descSw: 'Idhini ya hiari kwa utafiti usio na majina (imezimwa kwa chaguo-msingi).',
    },
  ];

  const handlePinSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{4}$/.test(pinInput)) {
      onSetPin(pinInput);
      setPinInput('');
    }
  };

  const quickExitDescription = isSw
    ? 'Kitufe cha Toka haraka kipo juu ya kila skrini. Ukibonyeza, skrini inabadilika mara moja kuwa ukurasa wa kawaida wa hali ya hewa Kenya.'
    : 'The Quick exit button stays at the top of every screen. Tapping it instantly replaces your screen with a neutral Kenya weather forecast page.';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-2">
          <h1 className="text-[30px] leading-[1.15] font-semibold text-[#2B211D] font-display">
            {isSw ? 'Kituo cha faragha na usalama' : 'Privacy and safety centre'}
          </h1>
          <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
            {isSw
              ? 'Dhibiti kila idhini kando, chagua kaunti na mji, weka PIN ya tarakimu 4, au futa taarifa zako zote.'
              : 'Control every consent separately, update your county and town, set a 4-digit PIN lock, or delete all your browser data.'}
          </p>
        </div>
        <ReadAloudButton
          language={language}
          text={`${
            isSw ? 'Kituo cha faragha na usalama.' : 'Privacy and safety centre.'
          } ${quickExitDescription}`}
        />
      </div>

      {/* Location (County and Town only, never exact address or GPS) */}
      {onUpdateLocation && (
        <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#9A4A32]" />
              </span>
              <span>
                {isSw ? 'Kaunti na mji wako (Kenya)' : 'Your county and town (Kenya)'}
              </span>
            </h2>
            <p className="text-[14px] text-[#6B5A52] leading-[1.5]">
              {t.onboarding.locationHint}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="priv-county" className="block text-[14px] font-bold text-[#2B211D]">
                {t.onboarding.countyLabel}
              </label>
              <select
                id="priv-county"
                value={profile.county}
                onChange={(e) => {
                  const nextCounty = e.target.value;
                  const nextTowns = KENYA_COUNTY_TOWNS[nextCounty] ?? [nextCounty];
                  onUpdateLocation(nextCounty, nextTowns[0]);
                }}
                className="w-full sl-input min-h-[50px] px-4 py-2 text-[15.5px] text-[#2B211D]"
              >
                {KENYA_COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="priv-town" className="block text-[14px] font-bold text-[#2B211D]">
                {t.onboarding.townLabel}
              </label>
              <select
                id="priv-town"
                value={profile.town && countyTowns.includes(profile.town) ? profile.town : countyTowns[0]}
                onChange={(e) => onUpdateLocation(profile.county, e.target.value)}
                className="w-full sl-input min-h-[50px] px-4 py-2 text-[15.5px] text-[#2B211D]"
              >
                {countyTowns.map((tw) => (
                  <option key={tw} value={tw}>
                    {tw}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>
      )}

      {/* Theme Choice (Warm / Calm / Neutral) */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
              <Palette className="w-5 h-5 text-[#9A4A32]" />
            </span>
            <span>{isSw ? 'Chagua mwonekano wa rangi' : 'App colour theme'}</span>
          </h2>
          <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
            {isSw
              ? 'Chagua rangi zinazokupa utulivu zaidi. Chaguo lako linahifadhiwa kwenye kivinjari hiki.'
              : 'Choose the visual mood that feels most comfortable. Your choice is saved in your browser.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {themeOrder.map((tid) => {
            const themeObj = APP_THEMES[tid];
            const selected = profile.theme === tid;
            return (
              <button
                key={tid}
                type="button"
                onClick={() => onSelectTheme(tid)}
                className={`rounded-[18px] border p-4 text-left space-y-2.5 transition-colors ${
                  selected
                    ? 'bg-[#F1DFD5] border-[#9A4A32] ring-1 ring-[#9A4A32]'
                    : 'bg-[#F7F1EA] border-[#E6D8CC] hover:bg-[#F1DFD5]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15.5px] font-bold text-[#2B211D]">
                    {isSw ? themeObj.labelSw : themeObj.labelEn}
                  </span>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span
                      className="w-4 h-4 rounded-full border border-[#2B211D]/20"
                      style={{ backgroundColor: themeObj.surface }}
                    />
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: themeObj.primary }}
                    />
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: themeObj.secondary }}
                    />
                  </div>
                </div>
                <p className="text-[13.5px] text-[#6B5A52] leading-[1.45]">
                  {isSw ? themeObj.descriptionSw : themeObj.descriptionEn}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Separate Consent Toggles */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
        <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-[#9A4A32]" />
          </span>
          <span>{isSw ? 'Idhini zako (kila moja kando)' : 'Your separate consents'}</span>
        </h2>

        <div className="divide-y divide-[#E6D8CC]">
          {consentsList.map((item) => {
            const on = profile.consents[item.key];
            return (
              <div
                key={item.key}
                className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-[15.5px] font-bold text-[#2B211D]">
                    {isSw ? item.titleSw : item.titleEn}
                  </p>
                  <p className="text-[14px] text-[#6B5A52] mt-0.5 leading-[1.45]">
                    {isSw ? item.descSw : item.descEn}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => onToggleConsent(item.key)}
                  className={`min-h-[44px] min-w-[82px] px-4 py-2 rounded-full text-[13.5px] font-bold border shrink-0 ${
                    on
                      ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                      : 'bg-[#F7F1EA] border-[#E6D8CC] text-[#2B211D]'
                  }`}
                >
                  {on ? (isSw ? 'IMEWASHWA' : 'ON') : isSw ? 'IMEZIMWA' : 'OFF'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <CurvedDivider />

      {/* Discreet Mode & App Lock PIN */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[16px] font-bold text-[#2B211D] flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
                <EyeOff className="w-5 h-5 text-[#9A4A32]" />
              </span>
              <span>{isSw ? 'Hali ya siri (Discreet mode)' : 'Discreet mode'}</span>
            </p>
            <p className="text-[14px] text-[#6B5A52] leading-[1.5]">
              {isSw
                ? `Inabadilisha jina la programu, kichupo cha kivinjari, ikoni, na skrini ya mwanzo kuwa "${APP_CONFIG.discreetTitle}" yenye kijivu. Ndani ya programu kunabaki na mwonekano uliouchagua.`
                : `Switches the app name, browser tab title, icon, and splash screen to neutral grey "${APP_CONFIG.discreetTitle}". Inside the app keeps your selected theme.`}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={profile.discreetMode}
              onClick={onToggleDiscreetMode}
              className={`min-h-[44px] min-w-[82px] px-4 py-2 rounded-full text-[13.5px] font-bold border ${
                profile.discreetMode
                  ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                  : 'bg-[#F7F1EA] border-[#E6D8CC] text-[#2B211D]'
              }`}
            >
              {profile.discreetMode ? (isSw ? 'IMEWASHWA' : 'ON') : isSw ? 'IMEZIMWA' : 'OFF'}
            </button>
          </div>
        </div>

        {profile.discreetMode && (
          <button
            type="button"
            onClick={onPreviewDiscreetSplash}
            className="min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent hover:bg-[#F1DFD5] text-[14px] font-bold text-[#7A3824]"
          >
            {isSw ? 'Onyesha skrini ya mwanzo ya Notes' : 'Preview discreet Notes splash screen'}
          </button>
        )}

        <div className="pt-4 border-t border-[#E6D8CC] space-y-3">
          <div className="space-y-1">
            <p className="text-[16px] font-bold text-[#2B211D] flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-[#9A4A32]" />
              </span>
              <span>{isSw ? 'Kufuli ya programu na Shajara (PIN ya tarakimu 4)' : 'App & Private Journal lock (4-digit PIN)'}</span>
            </p>
            <p className="text-[14px] text-[#6B5A52] leading-[1.5]">
              {isSw
                ? 'Ukiweka PIN, programu na shajara yako binafsi hufungwa kila unapofungua upya.'
                : 'When a PIN is set, both the app and your Private Journal lock automatically until you unlock them.'}
            </p>
          </div>

          {profile.appLockPin ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[14px] font-bold text-[#9A4A32]">
                {isSw ? 'PIN imewekwa (••••)' : '4-digit PIN active (••••)'}
              </span>
              <button
                type="button"
                onClick={onLockNow}
                className="min-h-[44px] px-5 py-2 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[14px] font-bold"
              >
                {isSw ? 'Funga skrini sasa' : 'Lock app now'}
              </button>
              <button
                type="button"
                onClick={() => onSetPin(null)}
                className="min-h-[44px] px-4 py-2 rounded-full border border-[#E6D8CC] bg-[#F7F1EA] hover:bg-[#F1DFD5] text-[14px] font-bold text-[#2B211D]"
              >
                {isSw ? 'Ondoa PIN' : 'Remove PIN'}
              </button>
            </div>
          ) : (
            <form onSubmit={handlePinSave} className="flex flex-wrap items-center gap-2.5">
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder={isSw ? 'Weka tarakimu 4' : 'Enter 4 digits'}
                className="sl-input min-h-[50px] w-44 px-4 py-2 text-[15.5px] text-[#2B211D] tabular-nums"
              />
              <button
                type="submit"
                disabled={pinInput.length !== 4}
                className="min-h-[50px] px-6 py-2 rounded-full disabled:opacity-45 bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[14.5px] font-bold"
              >
                {isSw ? 'Weka PIN' : 'Save PIN'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Quick-exit tutorial */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#F1DFD5] p-6 space-y-3">
        <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[12px] bg-[#FFFCF8] flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5 text-[#9A4A32]" />
          </span>
          <span>{isSw ? 'Mwongozo wa Toka haraka (Quick exit)' : 'Quick-exit guide'}</span>
        </h2>
        <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">{quickExitDescription}</p>
        <button
          type="button"
          onClick={onQuickExit}
          className="min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-[#FFFCF8] hover:bg-[#F7F1EA] text-[14px] font-bold text-[#7A3824]"
        >
          {isSw ? 'Jaribu Toka haraka sasa' : 'Test Quick exit now'}
        </button>
      </section>

      {/* Access Log */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
        <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[#9A4A32]" />
          </span>
          <span>{isSw ? 'Rekodi ya waliotazama taarifa zangu (Mfano)' : 'Access log — who viewed my records (Mock)'}</span>
        </h2>
        <div className="divide-y divide-[#E6D8CC]">
          {accessLog.map((entry) => (
            <div key={entry.id} className="py-3.5 first:pt-0 last:pb-0 text-[14px] space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[15.5px] text-[#2B211D]">{entry.viewer}</span>
                <span className="text-[#6B5A52] tabular-nums">{entry.timestamp}</span>
              </div>
              <p className="text-[#6B5A52]">
                {entry.role} · {isSw ? entry.reasonSw : entry.reasonEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Download Data, Delete All Data, Staff View Demo Switch */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              setExportJson(
                JSON.stringify(
                  {
                    app: profile.discreetMode ? APP_CONFIG.discreetTitle : APP_CONFIG.workingTitle,
                    displayName: profile.displayName,
                    county: profile.county,
                    town: profile.town,
                    theme: profile.theme,
                    consents: profile.consents,
                    savedJournalEntries: journalCount,
                    savedSymptomChecks: symptomCheckCount,
                    note: 'Browser-only local storage data export',
                  },
                  null,
                  2
                )
              )
            }
            className="min-h-[46px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent hover:bg-[#F1DFD5] text-[#7A3824] text-[14px] font-bold flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>{isSw ? 'Pakua taarifa zangu (Mfano)' : 'Download my data (Mock)'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('staff')}
            className="min-h-[46px] px-5 py-2 rounded-full bg-[#F1DFD5] hover:bg-[#E6D8CC] text-[#7A3824] text-[14px] font-bold flex items-center gap-2"
          >
            <UserCog className="w-4 h-4" />
            <span>{isSw ? 'Fungua mwonekano wa wafanyakazi (Demo)' : 'Switch to Staff view (Demo)'}</span>
          </button>
        </div>

        {exportJson && (
          <pre className="bg-[#F7F1EA] border border-[#E6D8CC] rounded-[18px] p-4 text-[13.5px] overflow-x-auto text-[#2B211D]">
            {exportJson}
          </pre>
        )}

        <div className="pt-4 border-t border-[#E6D8CC] space-y-2.5">
          {!confirmDeleteAcct ? (
            <button
              type="button"
              onClick={() => setConfirmDeleteAcct(true)}
              className="min-h-[46px] px-5 py-2 rounded-full border border-[#2B211D] bg-[#FFFCF8] hover:bg-[#F1DFD5] text-[#2B211D] text-[14px] font-bold flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4 text-[#9A4A32]" />
              <span>{isSw ? 'Futa taarifa zangu zote' : 'Delete all my data'}</span>
            </button>
          ) : (
            <div className="p-5 rounded-[18px] border border-[#2B211D] bg-[#F1DFD5] space-y-3">
              <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">
                {isSw
                  ? 'Hii itafuta wasifu wako, PIN, shajara binafsi, rekodi za hisia, na ukaguzi wote kutoka kwenye kivinjari hiki mara moja.'
                  : 'This immediately erases your profile, PIN, private journal, mood tracker, and saved records from this browser and returns to onboarding.'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onDeleteAccount}
                  className="min-h-[46px] px-5 py-2 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-[14px] font-bold"
                >
                  {isSw ? 'Thibitisha kufuta taarifa zote' : 'Confirm delete all my data'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteAcct(false)}
                  className="min-h-[46px] px-4 py-2 rounded-full bg-[#FFFCF8] border border-[#E6D8CC] hover:bg-[#F7F1EA] text-[14px] font-bold text-[#2B211D]"
                >
                  {isSw ? 'Ghairi' : 'Cancel'}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
