import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  Globe,
  Phone,
  ArrowLeft,
  HeartHandshake,
  Lock,
  Languages,
  MapPin,
} from 'lucide-react';
import { AvatarId, Language, SupportPreference, UserProfile } from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { APP_CONFIG } from '../config/appConfig';
import { KENYA_COUNTIES, KENYA_COUNTY_TOWNS } from '../data/counties';
import { PHONE_NUMBERS } from '../config/phoneNumbers';
import { SAUTILUME_PHOTOS } from '../config/photos';
import { AVATAR_OPTIONS, AvatarIcon } from '../components/AvatarIcon';
import {
  CircleProgressRing,
  KangaBorder,
} from '../components/Illustrations';
import {
  SafePhoto,
  SautiLumeMark,
  SautiLumeWordmark,
} from '../components/SautiLumeBrand';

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
    <div className="min-h-screen flex flex-col bg-[#F7F1EA] text-[#2B211D]">
      {/* Prototype notice */}
      <div className="text-sm text-center py-2 px-4 bg-[#F1DFD5] border-b border-[#E6D8CC] text-[#2B211D]">
        {APP_CONFIG.prototypeBanner[language]}
      </div>

      {/* Persistent Global Header */}
      <header className="sticky top-0 z-30 bg-[#F7F1EA] border-b border-[#E6D8CC] px-4 py-2.5">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <SautiLumeMark className="w-7 h-7 shrink-0" />
            <SautiLumeWordmark sizeClass="text-xl" />
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeLanguage(isSw ? 'en' : 'sw')}
              className="min-h-[40px] px-3 py-1.5 rounded-full border border-[#E6D8CC] bg-[#FFFCF8] text-[#2B211D] text-sm font-bold whitespace-nowrap hover:border-[#9A4A32]"
              aria-label={t.common.languageLabel}
            >
              {isSw ? 'EN' : 'SW'}
            </button>
            <button
              type="button"
              onClick={onGetHelpNow}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-sm font-bold whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#E2B04A] shrink-0" />
              <span>{t.common.getHelpNow}</span>
            </button>
            <button
              type="button"
              onClick={onQuickExit}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold whitespace-nowrap"
            >
              {t.common.quickExit}
            </button>
          </div>
        </div>
      </header>
      <KangaBorder />

      <main className="flex-1 max-w-xl w-full mx-auto px-4 py-5 sm:py-8">
        {under18Blocked ? (
          <div className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-6 sm:p-8 space-y-5">
            <div className="w-11 h-11 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center">
              <HeartHandshake className="w-6 h-6 stroke-[1.75]" />
            </div>
            <h1 className="font-display text-[28px] sm:text-[30px] leading-[1.15] font-normal text-[#2B211D]">
              {t.onboarding.under18Title}
            </h1>
            <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">
              {t.onboarding.under18Body}
            </p>

            {dialNote && (
              <div className="p-4 rounded-[18px] bg-[#F1DFD5] border border-[#E6D8CC] text-sm font-bold text-[#2B211D]">
                {dialNote}
              </div>
            )}

            <div className="space-y-3 pt-1">
              <div className="p-4 rounded-[18px] bg-[#F7F1EA] border border-[#E6D8CC] space-y-2.5">
                <p className="text-[15.5px] font-bold text-[#2B211D]">
                  {t.onboarding.under18ChildLine}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDialNote(
                      `${t.onboarding.under18ChildLine}: ${PHONE_NUMBERS.childHelpline}`
                    )
                  }
                  className="w-full min-h-[48px] px-5 py-2.5 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-sm font-bold flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#E2B04A]" />
                  <span className="tabular-nums">
                    {t.common.call} {PHONE_NUMBERS.childHelpline}
                  </span>
                </button>
              </div>

              <div className="p-4 rounded-[18px] bg-[#F1DFD5] border border-[#E6D8CC] space-y-2.5">
                <p className="text-[15.5px] font-bold text-[#2B211D]">
                  {t.onboarding.under18Youth}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDialNote(
                      `${t.onboarding.under18Youth}: ${PHONE_NUMBERS.youthFriendlyService}`
                    )
                  }
                  className="w-full min-h-[48px] px-5 py-2.5 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-sm font-bold flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#E2B04A]" />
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
              className="min-h-[48px] w-full px-6 py-3 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-[15.5px] font-bold"
            >
              {t.onboarding.under18ChangeDob}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Step progress strip */}
            <div className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] px-4 py-3 flex items-center gap-3">
              <CircleProgressRing
                progress={step / totalSteps}
                size={46}
                label={`${step}/${totalSteps}`}
              />
              <div className="min-w-0">
                <p className="font-bold text-[14px] text-[#2B211D]">
                  {t.onboarding.stepOf} {step} / {totalSteps}
                </p>
                <p className="text-[13.5px] text-[#6B5A52] leading-snug truncate">
                  {APP_CONFIG.tagline[language]}
                </p>
              </div>
            </div>

            <div className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 sm:p-7 space-y-5">
              {step === 1 && (
                <div className="space-y-5">
                  <SafePhoto
                    src={SAUTILUME_PHOTOS.thinking}
                    alt={
                      isSw
                        ? 'Mwanamke wa Kenya akiwa katika utulivu karibu na dirisha lenye mwanga wa asubuhi'
                        : 'A Kenyan woman pausing calmly by a sunlit window'
                    }
                    className="w-full max-w-[260px] sm:max-w-[280px] aspect-[3/4] mx-auto"
                    roundedClass="rounded-[24px]"
                    imgClassName="object-cover object-[center_28%]"
                  />

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#9A4A32]">
                      <Globe className="w-4 h-4 stroke-[1.75]" />
                      <span className="text-sm font-bold">{t.common.languageLabel}</span>
                    </div>
                    <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
                      {isSw ? (
                        <>
                          Chagua <em className="italic text-[#9A4A32]">lugha</em> yako
                        </>
                      ) : (
                        <>
                          A calm space to <em className="italic text-[#9A4A32]">begin</em>
                        </>
                      )}
                    </h1>
                    <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
                      {t.onboarding.welcomeTitle} {t.onboarding.chooseLanguageHint}
                    </p>
                  </div>

                  {/* Three calm reassurance rows */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                        <Lock className="w-[18px] h-[18px] stroke-[1.75]" />
                      </span>
                      <p className="text-[15px] text-[#2B211D] leading-snug">
                        {isSw
                          ? 'Faragha kwanza — hakuna jina halisi linalohitajika'
                          : 'Private by default — no real name needed'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                        <Languages className="w-[18px] h-[18px] stroke-[1.75]" />
                      </span>
                      <p className="text-[15px] text-[#2B211D] leading-snug">
                        {isSw
                          ? 'Inapatikana kwa Kiingereza na Kiswahili wakati wote'
                          : 'English or Kiswahili on every screen'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                        <MapPin className="w-[18px] h-[18px] stroke-[1.75]" />
                      </span>
                      <p className="text-[15px] text-[#2B211D] leading-snug">
                        {isSw
                          ? 'Nambari za dharura na huduma za afya karibu nawe'
                          : 'Emergency lines and care near you'}
                      </p>
                    </div>
                  </div>

                  {/* Language pill chips */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {(['en', 'sw'] as Language[]).map((langOpt) => {
                      const active = language === langOpt;
                      return (
                        <button
                          key={langOpt}
                          type="button"
                          onClick={() => onChangeLanguage(langOpt)}
                          className={`min-h-[56px] px-5 py-3 rounded-full border text-left flex items-center justify-between ${
                            active
                              ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                              : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] hover:border-[#9A4A32]'
                          }`}
                        >
                          <div>
                            <p className="font-bold text-[15.5px]">
                              {langOpt === 'en' ? 'English' : 'Kiswahili'}
                            </p>
                            <p
                              className={`text-xs ${
                                active ? 'text-white/85' : 'text-[#6B5A52]'
                              }`}
                            >
                              {langOpt === 'en' ? 'Kenya English' : 'Kiswahili sanifu'}
                            </p>
                          </div>
                          {active && <Check className="w-5 h-5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
                      {isSw ? (
                        <>
                          Tarehe yako ya <em className="italic text-[#9A4A32]">kuzaliwa</em>
                        </>
                      ) : (
                        <>
                          Your <em className="italic text-[#9A4A32]">date of birth</em>
                        </>
                      )}
                    </h1>
                    <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
                      {t.onboarding.dobHint}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="onb-dob" className="block text-[15px] font-bold text-[#2B211D]">
                      {t.onboarding.dobLabel}
                    </label>
                    <input
                      id="onb-dob"
                      type="date"
                      value={dob}
                      max={new Date().toISOString().slice(0, 10)}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full min-h-[50px] px-4 py-3 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D] tabular-nums focus:border-[#9A4A32]"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
                      {isSw ? (
                        <>
                          Faragha na <em className="italic text-[#9A4A32]">idhini</em> yako
                        </>
                      ) : (
                        <>
                          Terms and <em className="italic text-[#9A4A32]">privacy</em>
                        </>
                      )}
                    </h1>
                    <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
                      {t.onboarding.termsSummary}
                    </p>
                  </div>

                  <label
                    className={`flex items-start gap-3 p-4 rounded-[18px] border cursor-pointer min-h-[56px] ${
                      acceptedTerms
                        ? 'bg-[#F1DFD5] border-[#9A4A32]'
                        : 'bg-[#FFFCF8] border-[#E6D8CC]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="sr-only"
                    />
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-[7px] border flex items-center justify-center shrink-0 ${
                        acceptedTerms
                          ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                          : 'bg-[#FFFCF8] border-[#E6D8CC]'
                      }`}
                    >
                      {acceptedTerms && <Check className="w-4 h-4 stroke-[2.5]" />}
                    </span>
                    <span className="text-[15px] font-bold text-[#2B211D]">
                      {t.onboarding.acceptTermsLabel}
                    </span>
                  </label>

                  <KangaBorder />

                  <div className="p-5 rounded-[22px] bg-[#F1DFD5] border border-[#E6D8CC] space-y-3">
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                      {t.onboarding.sensitiveConsentTitle}
                    </h2>
                    <p className="text-[15px] text-[#2B211D] leading-[1.5]">
                      {t.onboarding.sensitiveConsentBody}
                    </p>
                    <label className="flex items-start gap-3 pt-1 cursor-pointer min-h-[48px]">
                      <input
                        type="checkbox"
                        checked={sensitiveConsent}
                        onChange={(e) => setSensitiveConsent(e.target.checked)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 w-6 h-6 rounded-[7px] border flex items-center justify-center shrink-0 ${
                          sensitiveConsent
                            ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                            : 'bg-[#FFFCF8] border-[#E6D8CC]'
                        }`}
                      >
                        {sensitiveConsent && <Check className="w-4 h-4 stroke-[2.5]" />}
                      </span>
                      <span className="text-[15px] font-bold text-[#2B211D]">
                        {t.onboarding.sensitiveConsentToggle}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5">
                  <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
                    {isSw ? (
                      <>
                        Jina la siri na <em className="italic text-[#9A4A32]">picha</em>
                      </>
                    ) : (
                      <>
                        Your name and <em className="italic text-[#9A4A32]">avatar</em>
                      </>
                    )}
                  </h1>

                  <div className="space-y-2">
                    <label htmlFor="onb-name" className="block text-[15px] font-bold text-[#2B211D]">
                      {t.onboarding.displayNameLabel}
                    </label>
                    <input
                      id="onb-name"
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder={t.onboarding.displayNamePlaceholder}
                      className="w-full min-h-[50px] px-4 py-3 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D] placeholder:text-[#6B5A52]/70 focus:border-[#9A4A32]"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[15px] font-bold text-[#2B211D]">{t.onboarding.avatarLabel}</p>
                    <div className="grid grid-cols-3 gap-3">
                      {AVATAR_OPTIONS.map((opt) => {
                        const selected = avatarId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAvatarId(opt.id)}
                            className={`min-h-[88px] p-3 rounded-[18px] border flex flex-col items-center justify-center gap-1.5 ${
                              selected
                                ? 'bg-[#F1DFD5] border-[#9A4A32] border-[1.5px]'
                                : 'bg-[#FFFCF8] border-[#E6D8CC] hover:border-[#9A4A32]'
                            }`}
                          >
                            <AvatarIcon avatarId={opt.id} size="sm" />
                            <span className="text-sm font-bold text-[#2B211D]">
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
                    <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
                      {isSw ? (
                        <>
                          Kaunti na <em className="italic text-[#9A4A32]">mji</em> wako
                        </>
                      ) : (
                        <>
                          Where to find <em className="italic text-[#9A4A32]">care</em>
                        </>
                      )}
                    </h1>
                    <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
                      {t.onboarding.locationHint}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label htmlFor="onb-country" className="block text-[15px] font-bold text-[#2B211D]">
                        {t.onboarding.countryLabel}
                      </label>
                      <input
                        id="onb-country"
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full min-h-[50px] px-4 py-3 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D] focus:border-[#9A4A32]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="onb-county" className="block text-[15px] font-bold text-[#2B211D]">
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
                        className="w-full min-h-[50px] px-4 py-3 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D] focus:border-[#9A4A32]"
                      >
                        {KENYA_COUNTIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="onb-town" className="block text-[15px] font-bold text-[#2B211D]">
                        {t.onboarding.townLabel}
                      </label>
                      <select
                        id="onb-town"
                        value={town}
                        onChange={(e) => setTown(e.target.value)}
                        className="w-full min-h-[50px] px-4 py-3 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D] focus:border-[#9A4A32]"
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
                    <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
                      {isSw ? (
                        <>
                          Msaada <em className="italic text-[#9A4A32]">unaohitaji</em>
                        </>
                      ) : (
                        <>
                          What <em className="italic text-[#9A4A32]">support</em> helps
                        </>
                      )}
                    </h1>
                    <p className="text-[15.5px] text-[#6B5A52]">{t.onboarding.supportHint}</p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {(
                      ['emotional', 'health_info', 'peer_support', 'practical_help'] as SupportPreference[]
                    ).map((pref) => {
                      const selected = supportPreferences.includes(pref);
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => toggleSupport(pref)}
                          className={`w-full min-h-[52px] px-5 py-3 rounded-full border text-left flex items-center justify-between gap-3 ${
                            selected
                              ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                              : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] hover:border-[#9A4A32]'
                          }`}
                        >
                          <span className="text-[15px] font-bold">
                            {t.onboarding.supportOptions[pref]}
                          </span>
                          <span
                            className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                              selected
                                ? 'bg-white border-white text-[#9A4A32]'
                                : 'border-[#E6D8CC] bg-transparent'
                            }`}
                          >
                            {selected && <Check className="w-4 h-4 stroke-[2.5]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-4 rounded-[18px] bg-[#F1DFD5] border border-[#E6D8CC] space-y-1.5">
                    <div className="flex items-center gap-2 text-[#2B211D] font-bold text-[15px]">
                      <ShieldCheck className="w-5 h-5 text-[#9A4A32] shrink-0" />
                      <span>{t.onboarding.privacyDefaultsTitle}</span>
                    </div>
                    <p className="text-[14.5px] text-[#2B211D]">· {t.onboarding.privacyHiddenOn}</p>
                    <p className="text-[14.5px] text-[#2B211D]">· {t.onboarding.privacyDiscreetOn}</p>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="min-h-[48px] px-5 py-2.5 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-[15px] font-bold flex items-center justify-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.common.back}</span>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={step === 3 && !acceptedTerms}
                  className="w-full sm:w-auto min-h-[48px] px-7 py-2.5 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] disabled:opacity-45 text-white text-[15.5px] font-bold"
                >
                  {step === totalSteps ? t.onboarding.finishButton : t.common.next}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
