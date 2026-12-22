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
import { APP_THEMES, URGENT_PALETTE } from '../config/theme';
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
          <h1
            className="text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--theme-primary)' }}
          >
            {isSw ? 'Kituo cha faragha na usalama' : 'Privacy and safety centre'}
          </h1>
          <p className="text-base text-[#5C4752] leading-relaxed">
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
        <section
          className="rounded-3xl border p-6 space-y-4"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
              <MapPin className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
              <span>
                {isSw ? 'Kaunti na mji wako (Kenya)' : 'Your county and town (Kenya)'}
              </span>
            </h2>
            <p className="text-sm text-[#5C4752] leading-relaxed">
              {t.onboarding.locationHint}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="priv-county" className="block text-sm font-semibold text-[#3A2A33]">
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
                className="w-full min-h-[48px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                {KENYA_COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="priv-town" className="block text-sm font-semibold text-[#3A2A33]">
                {t.onboarding.townLabel}
              </label>
              <select
                id="priv-town"
                value={profile.town && countyTowns.includes(profile.town) ? profile.town : countyTowns[0]}
                onChange={(e) => onUpdateLocation(profile.county, e.target.value)}
                className="w-full min-h-[48px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                style={{ borderColor: 'var(--theme-border)' }}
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
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
            <Palette className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
            <span>{isSw ? 'Chagua mwonekano wa rangi' : 'App colour theme'}</span>
          </h2>
          <p className="text-base text-[#5C4752] leading-relaxed">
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
                className="rounded-2xl border p-4 text-left space-y-2.5 transition-colors"
                style={{
                  backgroundColor: selected ? '#FBF6F1' : 'var(--theme-surface-elevated)',
                  borderColor: selected ? 'var(--theme-primary)' : 'var(--theme-border)',
                  boxShadow: selected ? '0 0 0 2px var(--theme-primary)' : 'none',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-semibold text-[#3A2A33]">
                    {isSw ? themeObj.labelSw : themeObj.labelEn}
                  </span>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span
                      className="w-4 h-4 rounded-full border border-[#3A2A33]/20"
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
                <p className="text-sm text-[#5C4752] leading-relaxed">
                  {isSw ? themeObj.descriptionSw : themeObj.descriptionEn}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Separate Consent Toggles */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface-elevated)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
          <span>{isSw ? 'Idhini zako (kila moja kando)' : 'Your separate consents'}</span>
        </h2>

        <div className="divide-y" style={{ borderColor: 'var(--theme-border)' }}>
          {consentsList.map((item) => {
            const on = profile.consents[item.key];
            return (
              <div
                key={item.key}
                className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <div>
                  <p className="text-base font-semibold text-[#3A2A33]">
                    {isSw ? item.titleSw : item.titleEn}
                  </p>
                  <p className="text-sm text-[#5C4752] mt-0.5 leading-relaxed">
                    {isSw ? item.descSw : item.descEn}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => onToggleConsent(item.key)}
                  className="min-h-[44px] min-w-[82px] px-4 py-2 rounded-full text-sm font-semibold border shrink-0"
                  style={{
                    backgroundColor: on ? 'var(--theme-primary)' : '#FBF6F1',
                    borderColor: on ? 'var(--theme-primary)' : 'var(--theme-border)',
                    color: on ? '#FBF6F1' : '#3A2A33',
                  }}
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
      <section
        className="rounded-3xl border p-6 space-y-5"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-base font-semibold text-[#3A2A33] flex items-center gap-2">
              <EyeOff className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
              <span>{isSw ? 'Hali ya siri (Discreet mode)' : 'Discreet mode'}</span>
            </p>
            <p className="text-sm text-[#5C4752] leading-relaxed">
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
              className="min-h-[44px] min-w-[82px] px-4 py-2 rounded-full text-sm font-semibold border"
              style={{
                backgroundColor: profile.discreetMode ? 'var(--theme-primary)' : '#FBF6F1',
                borderColor: profile.discreetMode ? 'var(--theme-primary)' : 'var(--theme-border)',
                color: profile.discreetMode ? '#FBF6F1' : '#3A2A33',
              }}
            >
              {profile.discreetMode ? (isSw ? 'IMEWASHWA' : 'ON') : isSw ? 'IMEZIMWA' : 'OFF'}
            </button>
          </div>
        </div>

        {profile.discreetMode && (
          <button
            type="button"
            onClick={onPreviewDiscreetSplash}
            className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold text-[#3A2A33]"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {isSw ? 'Onyesha skrini ya mwanzo ya Notes' : 'Preview discreet Notes splash screen'}
          </button>
        )}

        <div className="pt-4 border-t space-y-3" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="space-y-1">
            <p className="text-base font-semibold text-[#3A2A33] flex items-center gap-2">
              <Lock className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
              <span>{isSw ? 'Kufuli ya programu na Shajara (PIN ya tarakimu 4)' : 'App & Private Journal lock (4-digit PIN)'}</span>
            </p>
            <p className="text-sm text-[#5C4752] leading-relaxed">
              {isSw
                ? 'Ukiweka PIN, programu na shajara yako binafsi hufungwa kila unapofungua upya.'
                : 'When a PIN is set, both the app and your Private Journal lock automatically until you unlock them.'}
            </p>
          </div>

          {profile.appLockPin ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold" style={{ color: 'var(--theme-primary)' }}>
                {isSw ? 'PIN imewekwa (••••)' : '4-digit PIN active (••••)'}
              </span>
              <button
                type="button"
                onClick={onLockNow}
                className="min-h-[44px] px-5 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {isSw ? 'Funga skrini sasa' : 'Lock app now'}
              </button>
              <button
                type="button"
                onClick={() => onSetPin(null)}
                className="min-h-[44px] px-4 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold text-[#3A2A33]"
                style={{ borderColor: 'var(--theme-border)' }}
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
                className="min-h-[48px] w-44 px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33] tabular-nums"
                style={{ borderColor: 'var(--theme-border)' }}
              />
              <button
                type="submit"
                disabled={pinInput.length !== 4}
                className="min-h-[48px] px-6 py-2 rounded-full disabled:opacity-45 text-[#FBF6F1] text-sm font-semibold"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {isSw ? 'Weka PIN' : 'Save PIN'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Quick-exit tutorial */}
      <section
        className="rounded-3xl border p-6 space-y-3"
        style={{
          backgroundColor: 'var(--theme-secondary-tint)',
          borderColor: 'var(--theme-secondary)',
        }}
      >
        <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
          <HelpCircle className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
          <span>{isSw ? 'Mwongozo wa Toka haraka (Quick exit)' : 'Quick-exit guide'}</span>
        </h2>
        <p className="text-base text-[#3A2A33] leading-relaxed">{quickExitDescription}</p>
        <button
          type="button"
          onClick={onQuickExit}
          className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold"
          style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
        >
          {isSw ? 'Jaribu Toka haraka sasa' : 'Test Quick exit now'}
        </button>
      </section>

      {/* Access Log */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface-elevated)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
          <FileText className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
          <span>{isSw ? 'Rekodi ya waliotazama taarifa zangu (Mfano)' : 'Access log — who viewed my records (Mock)'}</span>
        </h2>
        <div className="divide-y" style={{ borderColor: 'var(--theme-border)' }}>
          {accessLog.map((entry) => (
            <div key={entry.id} className="py-3.5 first:pt-0 last:pb-0 text-sm space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-base text-[#3A2A33]">{entry.viewer}</span>
                <span className="text-[#5C4752] tabular-nums">{entry.timestamp}</span>
              </div>
              <p className="text-[#5C4752]">
                {entry.role} · {isSw ? entry.reasonSw : entry.reasonEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Download Data, Delete All Data, Staff View Demo Switch */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface-elevated)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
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
            className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold flex items-center gap-2"
            style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
          >
            <Download className="w-4 h-4" />
            <span>{isSw ? 'Pakua taarifa zangu (Mfano)' : 'Download my data (Mock)'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('staff')}
            className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2"
            style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-primary)' }}
          >
            <UserCog className="w-4 h-4" />
            <span>{isSw ? 'Fungua mwonekano wa wafanyakazi (Demo)' : 'Switch to Staff view (Demo)'}</span>
          </button>
        </div>

        {exportJson && (
          <pre
            className="bg-[#FBF6F1] border rounded-2xl p-4 text-sm overflow-x-auto text-[#3A2A33]"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {exportJson}
          </pre>
        )}

        <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--theme-border)' }}>
          {!confirmDeleteAcct ? (
            <button
              type="button"
              onClick={() => setConfirmDeleteAcct(true)}
              className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold flex items-center gap-2"
              style={{
                backgroundColor: URGENT_PALETTE.surface,
                borderColor: URGENT_PALETTE.border,
                color: URGENT_PALETTE.red,
              }}
            >
              <Trash2 className="w-4 h-4" />
              <span>{isSw ? 'Futa taarifa zangu zote' : 'Delete all my data'}</span>
            </button>
          ) : (
            <div
              className="p-5 rounded-2xl border space-y-3"
              style={{
                backgroundColor: URGENT_PALETTE.surface,
                borderColor: URGENT_PALETTE.border,
              }}
            >
              <p className="text-base text-[#3A2A33] leading-relaxed">
                {isSw
                  ? 'Hii itafuta wasifu wako, PIN, shajara binafsi, rekodi za hisia, na ukaguzi wote kutoka kwenye kivinjari hiki mara moja.'
                  : 'This immediately erases your profile, PIN, private journal, mood tracker, and saved records from this browser and returns to onboarding.'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onDeleteAccount}
                  className="min-h-[44px] px-5 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold"
                  style={{ backgroundColor: URGENT_PALETTE.red }}
                >
                  {isSw ? 'Thibitisha kufuta taarifa zote' : 'Confirm delete all my data'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteAcct(false)}
                  className="min-h-[44px] px-4 py-2 rounded-full bg-[#FBF6F1] border text-sm font-semibold text-[#3A2A33]"
                  style={{ borderColor: 'var(--theme-border)' }}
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
