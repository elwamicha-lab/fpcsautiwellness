import React, { useState } from 'react';
import { Check, ShieldCheck, Globe, Phone, ArrowLeft, HeartHandshake } from 'lucide-react';
import { AvatarId, Language, SupportPreference, UserProfile } from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { APP_CONFIG } from '../config/appConfig';
import { KENYA_COUNTIES, KENYA_COUNTY_TOWNS } from '../data/counties';
import { PHONE_NUMBERS } from '../config/phoneNumbers';
import { AVATAR_OPTIONS, AvatarIcon } from '../components/AvatarIcon';
import {
  CircleProgressRing,
  CurvedDivider,
  KangaBorder,
  OnboardingWomenIllustration,
} from '../components/Illustrations';

interface OnboardingScreenProps {
  language: Language;
  initialUnder18Blocked?: boolean;
  onChangeLanguage: (lang: Language) => void;
  onUnder18Blocked?: (blocked: boolean) => void;
  onComplete: (profile: UserProfile) => void;
  onGetHelpNow: () => void;
  onQuickExit: () => void;
}

function calculateAge(dobString: string): number | null {
  if (!dobString) return null;
  const dob = new Date(dobString + 'T00:00:00');
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  language,
  initialUnder18Blocked = false,
  onChangeLanguage,
  onUnder18Blocked,
  onComplete,
  onGetHelpNow,
  onQuickExit,
}) => {
  const [step, setStep] = useState<number>(1);
  const [dob, setDob] = useState<string>('1996-06-15');
  const [under18Blocked, setUnder18Blocked] = useState<boolean>(initialUnder18Blocked);
  const [dialNote, setDialNote] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);
  const [sensitiveConsent, setSensitiveConsent] = useState<boolean>(true);
  const [displayName, setDisplayName] = useState<string>('');
  const [avatarId, setAvatarId] = useState<AvatarId>('acacia');
  const [country, setCountry] = useState<string>(APP_CONFIG.countryDefault);
  const [county, setCounty] = useState<string>('Nairobi');
  const [town, setTown] = useState<string>(KENYA_COUNTY_TOWNS['Nairobi'][0] || '');
  const [supportPreferences, setSupportPreferences] = useState<SupportPreference[]>([
    'emotional',
    'health_info',
  ]);

  const t = TRANSLATIONS[language];
  const isSw = language === 'sw';
  const totalSteps = 6;
  const townsForCounty = KENYA_COUNTY_TOWNS[county] || [];

  const toggleSupport = (pref: SupportPreference) => {
    setSupportPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleNext = () => {
    if (step === 2) {
      const age = calculateAge(dob);
      if (age === null || age < 18) {
        setUnder18Blocked(true);
        if (onUnder18Blocked) onUnder18Blocked(true);
        return;
      }
      setUnder18Blocked(false);
      if (onUnder18Blocked) onUnder18Blocked(false);
    }
    if (step === 3 && !acceptedTerms) {
      return;
    }
    if (step < totalSteps) {
      setStep((s) => s + 1);
    } else {
      onComplete({
        completedOnboarding: true,
        under18Blocked: false,
        dob,
        acceptedTerms,
        consents: {
          sensitiveHealthData: sensitiveConsent,
          aiMemory: false,
          shareWithProviders: false,
          shareWithTrustedPeople: false,
          research: false,
        },
        displayName: displayName.trim() || (isSw ? 'Dada' : 'Sister'),
        avatarId,
        country,
        county,
        town,
        supportPreferences,
        privacyDefaults: {
          profileHidden: true,
          discreetNotifications: true,
        },
        discreetMode: false,
        appLockPin: null,
        theme: 'warm',
      });
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}
    >
      {/* Prototype notice */}
      <div
        className="text-sm text-center py-2 px-4 border-b"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          color: 'var(--theme-text)',
        }}
      >
        {APP_CONFIG.prototypeBanner[language]}
      </div>

      {/* Persistent Global Header */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md border-b px-4 py-3"
        style={{
          backgroundColor: 'rgba(251, 246, 241, 0.94)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <span
            className="font-display font-semibold text-base truncate"
            style={{ color: 'var(--theme-primary)' }}
          >
            {APP_CONFIG.workingTitle}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeLanguage(isSw ? 'en' : 'sw')}
              className="min-h-[42px] px-3 py-1.5 rounded-full border text-sm font-semibold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: '#3A2A33',
              }}
              aria-label={t.common.languageLabel}
            >
              {isSw ? 'EN' : 'SW'}
            </button>
            <button
              type="button"
              onClick={onGetHelpNow}
              className="min-h-[42px] px-4 py-1.5 rounded-full bg-[#B3261E] hover:bg-[#921D17] text-[#FBF6F1] text-sm font-semibold whitespace-nowrap"
            >
              {t.common.getHelpNow}
            </button>
            <button
              type="button"
              onClick={onQuickExit}
              className="min-h-[42px] px-4 py-1.5 rounded-full border text-sm font-semibold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text)',
              }}
            >
              {t.common.quickExit}
            </button>
          </div>
        </div>
      </header>
      <KangaBorder />

      <main className="flex-1 max-w-xl w-full mx-auto px-4 py-6 sm:py-10">
        {under18Blocked ? (
          <div
            className="rounded-3xl border p-6 sm:p-8 space-y-5"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
              boxShadow: 'var(--theme-shadow)',
            }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-primary)' }}
            >
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-semibold text-[#3A2A33]">
              {t.onboarding.under18Title}
            </h1>
            <p className="text-base text-[#3A2A33] leading-relaxed">
              {t.onboarding.under18Body}
            </p>

            {dialNote && (
              <div className="p-4 rounded-2xl bg-[#E9F0EB] border border-[#8FA89A] text-sm font-semibold text-[#3A2A33]">
                {dialNote}
              </div>
            )}

            <div className="space-y-3 pt-2">
              <div
                className="p-4 rounded-2xl border space-y-2.5"
                style={{ backgroundColor: '#FBF6F1', borderColor: 'var(--theme-border)' }}
              >
                <p className="text-base font-semibold text-[#6B2D5C]">
                  {t.onboarding.under18ChildLine}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDialNote(
                      `${t.onboarding.under18ChildLine}: ${PHONE_NUMBERS.childHelpline}`
                    )
                  }
                  className="w-full min-h-[46px] px-5 py-2.5 rounded-full bg-[#B3261E] text-[#FBF6F1] text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span className="tabular-nums">
                    {t.common.call} {PHONE_NUMBERS.childHelpline}
                  </span>
                </button>
              </div>

              <div
                className="p-4 rounded-2xl border space-y-2.5"
                style={{
                  backgroundColor: 'var(--theme-secondary-tint)',
                  borderColor: 'var(--theme-secondary)',
                }}
              >
                <p className="text-base font-semibold text-[#3A2A33]">
                  {t.onboarding.under18Youth}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDialNote(
                      `${t.onboarding.under18Youth}: ${PHONE_NUMBERS.youthFriendlyService}`
                    )
                  }
                  className="w-full min-h-[46px] px-5 py-2.5 rounded-full border border-[#6B2D5C] bg-[#FBF6F1] text-[#6B2D5C] text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span className="tabular-nums">
                    {t.common.call} {PHONE_NUMBERS.youthFriendlyService}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setUnder18Blocked(false);
                if (onUnder18Blocked) onUnder18Blocked(false);
                setStep(2);
              }}
              className="min-h-[48px] w-full px-6 py-3 rounded-full border text-base font-semibold"
              style={{
                backgroundColor: '#FBF6F1',
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-text)',
              }}
            >
              {t.onboarding.under18ChangeDob}
            </button>
          </div>
        ) : (
          <div
            className="rounded-3xl border p-6 sm:p-8 space-y-6"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
              boxShadow: 'var(--theme-shadow)',
            }}
          >
            {/* Circular Progress Motif */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CircleProgressRing
                  progress={step / totalSteps}
                  size={48}
                  label={`${step}/${totalSteps}`}
                />
                <div className="text-sm text-[#5C4752]">
                  <p className="font-semibold text-[#3A2A33]">
                    {t.onboarding.stepOf} {step} / {totalSteps}
                  </p>
                  <p className="text-sm">{APP_CONFIG.tagline[language].slice(0, 44)}…</p>
                </div>
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-5">
                <div className="flex justify-center py-1">
                  <OnboardingWomenIllustration />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2" style={{ color: 'var(--theme-primary)' }}>
                    <Globe className="w-5 h-5" />
                    <span className="text-sm font-semibold">{t.common.languageLabel}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-[#3A2A33]">
                    {t.onboarding.chooseLanguage}
                  </h1>
                  <p className="text-base text-[#3A2A33] leading-relaxed">
                    {t.onboarding.welcomeTitle} {t.onboarding.chooseLanguageHint}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['en', 'sw'] as Language[]).map((langOpt) => {
                    const active = language === langOpt;
                    return (
                      <button
                        key={langOpt}
                        type="button"
                        onClick={() => onChangeLanguage(langOpt)}
                        className="min-h-[64px] px-5 py-3.5 rounded-full border text-left flex items-center justify-between"
                        style={{
                          backgroundColor: active ? 'var(--theme-primary)' : '#FBF6F1',
                          borderColor: active ? 'var(--theme-primary)' : 'var(--theme-border)',
                          color: active ? '#FBF6F1' : '#3A2A33',
                        }}
                      >
                        <div>
                          <p className="font-semibold text-base">
                            {langOpt === 'en' ? 'English' : 'Kiswahili'}
                          </p>
                          <p
                            className="text-sm"
                            style={{ color: active ? '#F6E3DE' : '#5C4752' }}
                          >
                            {langOpt === 'en' ? 'Kenya English' : 'Kiswahili sanifu'}
                          </p>
                        </div>
                        {active && <Check className="w-5 h-5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h1 className="text-2xl font-semibold text-[#3A2A33]">{t.onboarding.dobTitle}</h1>
                  <p className="text-base text-[#3A2A33] leading-relaxed">{t.onboarding.dobHint}</p>
                </div>

                <div className="space-y-2">
                  <label htmlFor="onb-dob" className="block text-base font-semibold text-[#3A2A33]">
                    {t.onboarding.dobLabel}
                  </label>
                  <input
                    id="onb-dob"
                    type="date"
                    value={dob}
                    max={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full min-h-[50px] px-4 py-3 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33] tabular-nums"
                    style={{ borderColor: 'var(--theme-border)' }}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h1 className="text-2xl font-semibold text-[#3A2A33]">{t.onboarding.termsTitle}</h1>
                  <p className="text-base text-[#3A2A33] leading-relaxed">
                    {t.onboarding.termsSummary}
                  </p>
                </div>

                <label
                  className="flex items-start gap-3 p-4 rounded-2xl border cursor-pointer min-h-[56px]"
                  style={{ backgroundColor: '#FBF6F1', borderColor: 'var(--theme-border)' }}
                >
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 w-5 h-5 accent-[#6B2D5C] shrink-0"
                  />
                  <span className="text-base font-semibold text-[#3A2A33]">
                    {t.onboarding.acceptTermsLabel}
                  </span>
                </label>

                <CurvedDivider />

                <div
                  className="p-5 rounded-3xl border space-y-3"
                  style={{ backgroundColor: 'var(--theme-secondary-tint)', borderColor: 'var(--theme-secondary)' }}
                >
                  <h2 className="text-lg font-semibold text-[#3A2A33]">
                    {t.onboarding.sensitiveConsentTitle}
                  </h2>
                  <p className="text-base text-[#3A2A33] leading-relaxed">
                    {t.onboarding.sensitiveConsentBody}
                  </p>
                  <label className="flex items-start gap-3 pt-1 cursor-pointer min-h-[48px]">
                    <input
                      type="checkbox"
                      checked={sensitiveConsent}
                      onChange={(e) => setSensitiveConsent(e.target.checked)}
                      className="mt-1 w-5 h-5 accent-[#6B2D5C] shrink-0"
                    />
                    <span className="text-base font-semibold text-[#3A2A33]">
                      {t.onboarding.sensitiveConsentToggle}
                    </span>
                  </label>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <h1 className="text-2xl font-semibold text-[#3A2A33]">
                  {t.onboarding.profileTitle}
                </h1>

                <div className="space-y-2">
                  <label htmlFor="onb-name" className="block text-base font-semibold text-[#3A2A33]">
                    {t.onboarding.displayNameLabel}
                  </label>
                  <input
                    id="onb-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={t.onboarding.displayNamePlaceholder}
                    className="w-full min-h-[50px] px-4 py-3 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                    style={{ borderColor: 'var(--theme-border)' }}
                  />
                </div>

                <div className="space-y-2.5">
                  <p className="text-base font-semibold text-[#3A2A33]">{t.onboarding.avatarLabel}</p>
                  <div className="grid grid-cols-3 gap-3">
                    {AVATAR_OPTIONS.map((opt) => {
                      const selected = avatarId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAvatarId(opt.id)}
                          className="min-h-[84px] p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5"
                          style={{
                            backgroundColor: selected ? '#FBF6F1' : 'var(--theme-surface-elevated)',
                            borderColor: selected ? 'var(--theme-primary)' : 'var(--theme-border)',
                            borderWidth: selected ? '2px' : '1px',
                          }}
                        >
                          <AvatarIcon avatarId={opt.id} size="sm" />
                          <span className="text-sm font-semibold text-[#3A2A33]">
                            {isSw ? opt.labelSw : opt.labelEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h1 className="text-2xl font-semibold text-[#3A2A33]">
                    {t.onboarding.locationTitle}
                  </h1>
                  <p className="text-base text-[#3A2A33] leading-relaxed">
                    {t.onboarding.locationHint}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="onb-country" className="block text-base font-semibold text-[#3A2A33]">
                      {t.onboarding.countryLabel}
                    </label>
                    <input
                      id="onb-country"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full min-h-[50px] px-4 py-3 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                      style={{ borderColor: 'var(--theme-border)' }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="onb-county" className="block text-base font-semibold text-[#3A2A33]">
                      {t.onboarding.countyLabel}
                    </label>
                    <select
                      id="onb-county"
                      value={county}
                      onChange={(e) => {
                        const nextCounty = e.target.value;
                        setCounty(nextCounty);
                        setTown((KENYA_COUNTY_TOWNS[nextCounty] || [])[0] || '');
                      }}
                      className="w-full min-h-[50px] px-4 py-3 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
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
                    <label htmlFor="onb-town" className="block text-base font-semibold text-[#3A2A33]">
                      {t.onboarding.townLabel}
                    </label>
                    <select
                      id="onb-town"
                      value={town}
                      onChange={(e) => setTown(e.target.value)}
                      className="w-full min-h-[50px] px-4 py-3 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                      style={{ borderColor: 'var(--theme-border)' }}
                    >
                      <option value="">{isSw ? 'Chagua mji (hiari)' : 'Select town (optional)'}</option>
                      {townsForCounty.map((tn) => (
                        <option key={tn} value={tn}>
                          {tn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h1 className="text-2xl font-semibold text-[#3A2A33]">
                    {t.onboarding.supportTitle}
                  </h1>
                  <p className="text-base text-[#5C4752]">{t.onboarding.supportHint}</p>
                </div>

                <div className="space-y-3">
                  {(
                    ['emotional', 'health_info', 'peer_support', 'practical_help'] as SupportPreference[]
                  ).map((pref) => {
                    const selected = supportPreferences.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => toggleSupport(pref)}
                        className="w-full min-h-[54px] px-5 py-3 rounded-full border text-left flex items-center justify-between gap-3"
                        style={{
                          backgroundColor: selected ? 'var(--theme-primary)' : '#FBF6F1',
                          borderColor: selected ? 'var(--theme-primary)' : 'var(--theme-border)',
                          color: selected ? '#FBF6F1' : '#3A2A33',
                        }}
                      >
                        <span className="text-base font-semibold">
                          {t.onboarding.supportOptions[pref]}
                        </span>
                        <span
                          className="w-6 h-6 rounded-full border flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: selected ? '#FBF6F1' : 'transparent',
                            borderColor: selected ? '#FBF6F1' : 'var(--theme-border)',
                            color: 'var(--theme-primary)',
                          }}
                        >
                          {selected && <Check className="w-4 h-4" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="p-4 rounded-2xl border space-y-2"
                  style={{ backgroundColor: 'var(--theme-secondary-tint)', borderColor: 'var(--theme-secondary)' }}
                >
                  <div className="flex items-center gap-2 text-[#3A2A33] font-semibold text-base">
                    <ShieldCheck className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
                    <span>{t.onboarding.privacyDefaultsTitle}</span>
                  </div>
                  <p className="text-base text-[#3A2A33]">· {t.onboarding.privacyHiddenOn}</p>
                  <p className="text-base text-[#3A2A33]">· {t.onboarding.privacyDiscreetOn}</p>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-3 pt-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="min-h-[48px] px-5 py-2.5 rounded-full border text-base font-semibold flex items-center gap-1.5"
                  style={{
                    backgroundColor: '#FBF6F1',
                    borderColor: 'var(--theme-border)',
                    color: '#3A2A33',
                  }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.common.back}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNext}
                disabled={step === 3 && !acceptedTerms}
                className="min-h-[48px] px-7 py-2.5 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {step === totalSteps ? t.onboarding.finishButton : t.common.next}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
