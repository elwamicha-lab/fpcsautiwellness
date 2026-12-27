import React, { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  BookOpenCheck,
  CalendarHeart,
  Headphones,
  Heart,
  Home,
  Menu,
  MessageSquareHeart,
  ShieldCheck,
  Stethoscope,
  StickyNote,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import {
  AccessLogEntry,
  CallbackRequest,
  CareRequest,
  CareRequestStatus,
  CircleId,
  CirclePeerDM,
  CirclePost,
  CompanionMessage,
  EmergencyPathwayType,
  FlaggedPostItem,
  HomeCardId,
  JournalEntry,
  Language,
  LossPathwayState,
  RedFlagRule,
  ScreenId,
  SymptomCheckRecord,
  TrackerEntry,
  UserProfile,
} from './types/app';
import { APP_CONFIG } from './config/appConfig';
import { DISCREET_NOTES_PALETTE, URGENT_PALETTE, getThemeCssVars } from './config/theme';
import { TRANSLATIONS } from './config/translations';
import { INITIAL_CIRCLE_POSTS, INITIAL_PEER_DMS } from './data/circles';
import {
  INITIAL_ACCESS_LOG,
  INITIAL_CALLBACK_QUEUE,
  INITIAL_FLAGGED_POSTS,
  generateInitialTrackerEntries,
} from './data/hotline';
import {
  STORAGE_KEYS,
  clearAllAppData,
  loadFromStorage,
  saveToStorage,
} from './utils/storage';
import { AvatarIcon } from './components/AvatarIcon';
import { QuickExitWeather } from './components/QuickExitWeather';
import { GetHelpNowModal } from './components/GetHelpNowModal';
import { RedFlagUrgentScreen } from './components/RedFlagUrgentScreen';
import { AppLockScreen } from './components/AppLockScreen';
import { DiscreetSplash } from './components/DiscreetSplash';
import { KangaBorder } from './components/Illustrations';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { SymptomCheckScreen } from './screens/SymptomCheckScreen';
import { CompanionScreen } from './screens/CompanionScreen';
import { LibraryScreen } from './screens/LibraryScreen';
import { LossPathwayScreen } from './screens/LossPathwayScreen';
import { FindCareScreen } from './screens/FindCareScreen';
import { CirclesScreen } from './screens/CirclesScreen';
import { HotlineScreen } from './screens/HotlineScreen';
import { TrackerScreen } from './screens/TrackerScreen';
import { PrivacySafetyScreen } from './screens/PrivacySafetyScreen';
import { StaffViewScreen } from './screens/StaffViewScreen';
import { UserManualScreen } from './screens/UserManualScreen';

const INITIAL_PROFILE: UserProfile = {
  completedOnboarding: false,
  under18Blocked: false,
  dob: '1996-06-15',
  acceptedTerms: false,
  consents: {
    sensitiveHealthData: true,
    aiMemory: false,
    shareWithProviders: false,
    shareWithTrustedPeople: false,
    research: false,
  },
  displayName: 'Acacia',
  avatarId: 'acacia',
  country: APP_CONFIG.countryDefault,
  county: 'Nairobi',
  town: 'Kilimani',
  supportPreferences: ['emotional', 'health_info'],
  privacyDefaults: {
    profileHidden: true,
    discreetNotifications: true,
  },
  discreetMode: false,
  appLockPin: null,
  theme: 'warm',
};

const INITIAL_LOSS_STATE: LossPathwayState = {
  recorded: false,
  dueDateChoice: null,
  remembranceNotes: [
    {
      id: 'rem-init-1',
      title: 'Quiet evening note',
      content: 'Taking one gentle breath at a time today.',
      createdAt: '2026-12-18',
      visibility: 'private',
    },
  ],
};

const INITIAL_CARE_REQUESTS: CareRequest[] = [
  {
    id: 'req-init-1',
    providerId: 'prov-2',
    providerName: 'Kilimani Gentle Midwifery Collective',
    providerCounty: 'Nairobi',
    providerTown: 'Kilimani',
    requestType: 'appointment',
    preferredTime: 'Morning (9:00 AM – 12:00 PM)',
    note: 'Initial follow-up consultation',
    status: 'accepted',
    alternativeProviderIds: ['prov-1', 'prov-3'],
    createdAt: '2026-12-19',
  },
];

const VALID_SCREENS: ScreenId[] = [
  'home',
  'symptoms',
  'companion',
  'library',
  'loss',
  'care',
  'circles',
  'hotline',
  'tracker',
  'privacy',
  'staff',
  'manual',
];

const WARM_FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='%236B2D5C'/%3E%3Ccircle cx='32' cy='32' r='16' fill='none' stroke='%23FBF6F1' stroke-width='3'/%3E%3Ccircle cx='32' cy='32' r='5' fill='%23F6E3DE'/%3E%3C/svg%3E";

const NOTES_FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%236B6B6B'/%3E%3Cpath d='M20 22h24M20 32h24M20 42h16' stroke='%23EFEFEF' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E";

function loadInitialProfile(): UserProfile {
  const saved = loadFromStorage<Partial<UserProfile>>(STORAGE_KEYS.profile, INITIAL_PROFILE);
  return {
    ...INITIAL_PROFILE,
    ...saved,
    consents: {
      ...INITIAL_PROFILE.consents,
      ...(saved.consents ?? {}),
    },
    privacyDefaults: {
      ...INITIAL_PROFILE.privacyDefaults,
      ...(saved.privacyDefaults ?? {}),
    },
  };
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() =>
    loadFromStorage<Language>(STORAGE_KEYS.language, 'en')
  );
  const [profile, setProfile] = useState<UserProfile>(loadInitialProfile);
  const [activeScreen, setActiveScreen] = useState<ScreenId>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '') as ScreenId;
      if (VALID_SCREENS.includes(hash)) return hash;
    }
    return 'home';
  });
  const [libraryTargetId, setLibraryTargetId] = useState<string | null>(null);

  // Global overlays & safety states
  const [quickExitActive, setQuickExitActive] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [activeRedFlags, setActiveRedFlags] = useState<RedFlagRule[] | null>(null);
  const [urgentPathway, setUrgentPathway] = useState<EmergencyPathwayType | null>(null);
  // Lock app immediately on open if a 4-digit PIN is set
  const [isLocked, setIsLocked] = useState<boolean>(() =>
    Boolean(loadInitialProfile().appLockPin)
  );
  const [showDiscreetSplash, setShowDiscreetSplash] = useState(false);
  const [moreDrawerOpen, setMoreDrawerOpen] = useState(false);

  // Feature states persisted locally in browser localStorage
  const [hiddenCards, setHiddenCards] = useState<HomeCardId[]>(() =>
    loadFromStorage<HomeCardId[]>(STORAGE_KEYS.hiddenCards, [])
  );
  const [companionMessages, setCompanionMessages] = useState<CompanionMessage[]>([]);
  const [bookmarkedArticleIds, setBookmarkedArticleIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.bookmarks, ['art-miscarriage'])
  );
  const [offlineSavedIds, setOfflineSavedIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.offlineSaved, ['art-recovery-loss'])
  );

  const [lossState, setLossState] = useState<LossPathwayState>(() =>
    loadFromStorage<LossPathwayState>(STORAGE_KEYS.lossState, INITIAL_LOSS_STATE)
  );

  const [careRequests, setCareRequests] = useState<CareRequest[]>(() =>
    loadFromStorage<CareRequest[]>(STORAGE_KEYS.careRequests, INITIAL_CARE_REQUESTS)
  );

  const [joinedCircles, setJoinedCircles] = useState<CircleId[]>(() =>
    loadFromStorage<CircleId[]>(STORAGE_KEYS.joinedCircles, [])
  );
  const [circlePosts, setCirclePosts] = useState<CirclePost[]>(() =>
    loadFromStorage<CirclePost[]>(STORAGE_KEYS.circlePosts, INITIAL_CIRCLE_POSTS)
  );
  const [circleDms, setCircleDms] = useState<CirclePeerDM[]>(INITIAL_PEER_DMS);
  const [mutedAuthors, setMutedAuthors] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.mutedAuthors, [])
  );
  const [blockedAuthors, setBlockedAuthors] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.blockedAuthors, [])
  );
  const [hiddenTopicsByCircle, setHiddenTopicsByCircle] = useState<Record<string, string[]>>(() =>
    loadFromStorage<Record<string, string[]>>(STORAGE_KEYS.hiddenTopics, {})
  );

  const [outOfHoursDemo, setOutOfHoursDemo] = useState(false);
  const [callbackQueue, setCallbackQueue] = useState<CallbackRequest[]>(() =>
    loadFromStorage<CallbackRequest[]>(STORAGE_KEYS.callbackQueue, INITIAL_CALLBACK_QUEUE)
  );

  const [trackingEnabled, setTrackingEnabled] = useState<boolean>(() =>
    loadFromStorage<boolean>(STORAGE_KEYS.trackingEnabled, true)
  );
  const [trackerEntries, setTrackerEntries] = useState<TrackerEntry[]>(() =>
    loadFromStorage<TrackerEntry[]>(
      STORAGE_KEYS.trackerEntries,
      generateInitialTrackerEntries()
    )
  );
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() =>
    loadFromStorage<JournalEntry[]>(STORAGE_KEYS.journalEntries, [])
  );
  const [symptomChecks, setSymptomChecks] = useState<SymptomCheckRecord[]>(() =>
    loadFromStorage<SymptomCheckRecord[]>(STORAGE_KEYS.symptomChecks, [])
  );

  const [flaggedPosts, setFlaggedPosts] = useState<FlaggedPostItem[]>(INITIAL_FLAGGED_POSTS);
  const [accessLog] = useState<AccessLogEntry[]>(INITIAL_ACCESS_LOG);

  // Persist updates to browser localStorage
  useEffect(() => saveToStorage(STORAGE_KEYS.language, language), [language]);
  useEffect(() => saveToStorage(STORAGE_KEYS.profile, profile), [profile]);
  useEffect(() => saveToStorage(STORAGE_KEYS.hiddenCards, hiddenCards), [hiddenCards]);
  useEffect(() => saveToStorage(STORAGE_KEYS.bookmarks, bookmarkedArticleIds), [bookmarkedArticleIds]);
  useEffect(() => saveToStorage(STORAGE_KEYS.offlineSaved, offlineSavedIds), [offlineSavedIds]);
  useEffect(() => saveToStorage(STORAGE_KEYS.lossState, lossState), [lossState]);
  useEffect(() => saveToStorage(STORAGE_KEYS.careRequests, careRequests), [careRequests]);
  useEffect(() => saveToStorage(STORAGE_KEYS.joinedCircles, joinedCircles), [joinedCircles]);
  useEffect(() => saveToStorage(STORAGE_KEYS.circlePosts, circlePosts), [circlePosts]);
  useEffect(() => saveToStorage(STORAGE_KEYS.mutedAuthors, mutedAuthors), [mutedAuthors]);
  useEffect(() => saveToStorage(STORAGE_KEYS.blockedAuthors, blockedAuthors), [blockedAuthors]);
  useEffect(() => saveToStorage(STORAGE_KEYS.hiddenTopics, hiddenTopicsByCircle), [hiddenTopicsByCircle]);
  useEffect(() => saveToStorage(STORAGE_KEYS.trackingEnabled, trackingEnabled), [trackingEnabled]);
  useEffect(() => saveToStorage(STORAGE_KEYS.trackerEntries, trackerEntries), [trackerEntries]);
  useEffect(() => saveToStorage(STORAGE_KEYS.journalEntries, journalEntries), [journalEntries]);
  useEffect(() => saveToStorage(STORAGE_KEYS.symptomChecks, symptomChecks), [symptomChecks]);
  useEffect(() => saveToStorage(STORAGE_KEYS.callbackQueue, callbackQueue), [callbackQueue]);

  // Browser Back / Forward navigation support
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.history.replaceState(
      { screen: activeScreen, libraryTargetId },
      '',
      `#${activeScreen}`
    );

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as {
        screen?: ScreenId;
        libraryTargetId?: string | null;
      } | null;
      const hashScreen = window.location.hash.replace('#', '') as ScreenId;
      const targetScreen =
        state?.screen && VALID_SCREENS.includes(state.screen)
          ? state.screen
          : VALID_SCREENS.includes(hashScreen)
          ? hashScreen
          : 'home';

      setUrgentPathway(null);
      setHelpModalOpen(false);
      setMoreDrawerOpen(false);
      setActiveScreen(targetScreen);
      setLibraryTargetId(state?.libraryTargetId ?? null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const themeVars = getThemeCssVars(profile.theme) as React.CSSProperties;

  const visibleAppTitle = profile.discreetMode
    ? APP_CONFIG.discreetTitle
    : APP_CONFIG.workingTitle;

  useEffect(() => {
    document.title = profile.discreetMode
      ? APP_CONFIG.discreetTitle
      : APP_CONFIG.workingTitle;

    let iconLink = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!iconLink) {
      iconLink = document.createElement('link');
      iconLink.rel = 'icon';
      document.head.appendChild(iconLink);
    }
    iconLink.href = profile.discreetMode ? NOTES_FAVICON : WARM_FAVICON;
  }, [profile.discreetMode]);

  const t = TRANSLATIONS[language];

  const navigate = (screen: ScreenId, articleId?: string) => {
    if (profile.under18Blocked) return;
    const nextArticleId = articleId ? articleId : screen !== 'library' ? null : libraryTargetId;
    setLibraryTargetId(nextArticleId);
    setActiveScreen(screen);
    setMoreDrawerOpen(false);
    setUrgentPathway(null);
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { screen, libraryTargetId: nextArticleId },
        '',
        `#${screen}`
      );
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteAllData = () => {
    clearAllAppData();
    setProfile(INITIAL_PROFILE);
    setHiddenCards([]);
    setCompanionMessages([]);
    setBookmarkedArticleIds(['art-miscarriage']);
    setOfflineSavedIds(['art-recovery-loss']);
    setLossState(INITIAL_LOSS_STATE);
    setCareRequests(INITIAL_CARE_REQUESTS);
    setJoinedCircles([]);
    setCirclePosts(INITIAL_CIRCLE_POSTS);
    setMutedAuthors([]);
    setBlockedAuthors([]);
    setHiddenTopicsByCircle({});
    setCallbackQueue(INITIAL_CALLBACK_QUEUE);
    setTrackingEnabled(true);
    setTrackerEntries(generateInitialTrackerEntries());
    setJournalEntries([]);
    setSymptomChecks([]);
    setActiveRedFlags(null);
    setUrgentPathway(null);
    setIsLocked(false);
    setActiveScreen('home');
    if (typeof window !== 'undefined') {
      window.history.replaceState({ screen: 'home', libraryTargetId: null }, '', '#home');
    }
  };

  // Instant Quick Exit overrides everything immediately
  if (quickExitActive) {
    return (
      <QuickExitWeather
        language={language}
        onReturn={() => setQuickExitActive(false)}
      />
    );
  }

  // Discreet Notes Splash Screen when enabled / previewed
  if (showDiscreetSplash && profile.discreetMode) {
    return (
      <div style={themeVars}>
        <DiscreetSplash
          language={language}
          onContinue={() => setShowDiscreetSplash(false)}
        />
      </div>
    );
  }

  // App Lock screen if PIN active & locked (blocks on load when PIN is saved)
  if (isLocked && profile.appLockPin) {
    return (
      <div style={themeVars}>
        <AppLockScreen
          language={language}
          expectedPin={profile.appLockPin}
          discreetMode={profile.discreetMode}
          onUnlock={() => setIsLocked(false)}
          onQuickExit={() => setQuickExitActive(true)}
        />
      </div>
    );
  }

  // Un-dismissible full-screen Urgent Pathway Screen (Red Flags or Emergency Modal Launcher)
  if ((activeRedFlags && activeRedFlags.length > 0) || urgentPathway !== null) {
    return (
      <div style={themeVars}>
        <RedFlagUrgentScreen
          language={language}
          county={profile.county}
          matchedRules={activeRedFlags ?? []}
          initialPathway={urgentPathway ?? activeRedFlags?.[0]?.pathway ?? 'medical'}
          onQuickExit={() => setQuickExitActive(true)}
          onTalkToPerson={() => {
            setActiveRedFlags(null);
            setUrgentPathway(null);
            navigate('hotline');
          }}
          onQueueCallback={(req) => setCallbackQueue((prev) => [req, ...prev])}
          onCompleteFollowUp={() => {
            setActiveRedFlags(null);
            setUrgentPathway(null);
          }}
        />
      </div>
    );
  }

  // Onboarding Flow & Strict Under-18 Block
  if (!profile.completedOnboarding || profile.under18Blocked) {
    return (
      <div style={themeVars}>
        <OnboardingScreen
          language={language}
          initialUnder18Blocked={profile.under18Blocked}
          onChangeLanguage={setLanguage}
          onUnder18Blocked={(blocked) =>
            setProfile((p) => ({
              ...p,
              under18Blocked: blocked,
              completedOnboarding: blocked ? false : p.completedOnboarding,
            }))
          }
          onComplete={(completedProfile) => {
            setProfile(completedProfile);
            setActiveScreen('home');
            if (typeof window !== 'undefined') {
              window.history.replaceState({ screen: 'home', libraryTargetId: null }, '', '#home');
            }
          }}
          onGetHelpNow={() => setHelpModalOpen(true)}
          onQuickExit={() => setQuickExitActive(true)}
        />
        <GetHelpNowModal
          isOpen={helpModalOpen}
          language={language}
          county={profile.county}
          under18Restricted={profile.under18Blocked}
          onClose={() => setHelpModalOpen(false)}
          onOpenHotline={() => {
            if (profile.under18Blocked) return;
            setProfile((p) => ({ ...p, completedOnboarding: true }));
            setActiveScreen('hotline');
            if (typeof window !== 'undefined') {
              window.history.pushState({ screen: 'hotline', libraryTargetId: null }, '', '#hotline');
            }
          }}
          onOpenEmergencyPathway={
            profile.under18Blocked ? undefined : (pw) => setUrgentPathway(pw)
          }
        />
      </div>
    );
  }

  const navItems: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'symptoms', label: t.nav.symptoms, icon: Activity },
    { id: 'companion', label: t.nav.companion, icon: MessageSquareHeart },
    { id: 'circles', label: t.nav.circles, icon: Users },
    { id: 'library', label: t.nav.library, icon: BookOpen },
    { id: 'loss', label: t.nav.lossPathway, icon: Heart },
    { id: 'care', label: t.nav.findCare, icon: Stethoscope },
    { id: 'hotline', label: t.nav.hotline, icon: Headphones },
    { id: 'tracker', label: t.nav.tracker, icon: CalendarHeart },
    { id: 'privacy', label: t.nav.privacy, icon: ShieldCheck },
    { id: 'manual', label: t.nav.manual, icon: BookOpenCheck },
    { id: 'staff', label: t.nav.staff, icon: UserCog },
  ];

  const primaryBottomTabs: ScreenId[] = ['home', 'symptoms', 'companion', 'circles'];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        ...themeVars,
        backgroundColor: 'var(--theme-bg)',
        color: 'var(--theme-text)',
      }}
    >
      {/* Compact Sticky Top Bar + subtle Kanga accent */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md border-b"
        style={{
          backgroundColor: profile.discreetMode ? DISCREET_NOTES_PALETTE.bg : 'var(--theme-bg)',
          borderColor: profile.discreetMode ? DISCREET_NOTES_PALETTE.border : 'var(--theme-border)',
        }}
      >
        <div className="max-w-7xl mx-auto h-14 px-3 sm:px-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 min-h-[44px] min-w-0 text-left"
          >
            {profile.discreetMode ? (
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: DISCREET_NOTES_PALETTE.surface,
                  color: DISCREET_NOTES_PALETTE.text,
                }}
              >
                <StickyNote className="w-4 h-4" />
              </span>
            ) : (
              <AvatarIcon avatarId={profile.avatarId} size="sm" />
            )}
            <span
              className={`font-semibold text-base truncate ${
                profile.discreetMode ? 'font-sans' : 'font-display'
              }`}
              style={{
                color: profile.discreetMode
                  ? DISCREET_NOTES_PALETTE.text
                  : 'var(--theme-primary)',
              }}
            >
              {visibleAppTitle}
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
              className="min-h-[40px] px-3 py-1.5 rounded-full border text-sm font-semibold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
                color: '#3A2A33',
              }}
              aria-label={t.common.languageLabel}
            >
              {language === 'en' ? 'SW' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => setHelpModalOpen(true)}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full text-[#FBF6F1] text-sm font-semibold whitespace-nowrap"
              style={{ backgroundColor: URGENT_PALETTE.red }}
            >
              {t.common.getHelpNow}
            </button>

            <button
              type="button"
              onClick={() => setQuickExitActive(true)}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full border bg-[#FBF6F1] text-[#3A2A33] text-sm font-semibold whitespace-nowrap"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              {t.common.quickExit}
            </button>
          </div>
        </div>
        {!profile.discreetMode && <KangaBorder muted={activeScreen === 'loss'} />}
      </header>

      {/* Main Layout: Desktop Left Sidebar + Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        <aside
          className="hidden lg:flex flex-col w-64 shrink-0 border-r p-4 gap-1.5"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <div className="px-3.5 py-2 mb-2 text-sm font-semibold text-[#5C4752]">
            {profile.displayName} · {profile.county}
            {profile.town ? ` (${profile.town})` : ''}
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className="min-h-[46px] px-4 py-2.5 rounded-full text-base flex items-center gap-3 text-left transition-colors"
                style={{
                  backgroundColor: active ? 'var(--theme-surface)' : 'transparent',
                  color: active ? 'var(--theme-primary)' : '#5C4752',
                  fontWeight: active ? 600 : 400,
                }}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </aside>

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:pb-14 space-y-6">
          {/* Prototype disclaimer banner */}
          <div
            className="border text-sm rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
              color: '#3A2A33',
            }}
          >
            <span>{APP_CONFIG.prototypeBanner[language]}</span>
            <span className="text-[#5C4752]">
              {language === 'en' ? 'Language: English' : 'Lugha: Kiswahili'}
            </span>
          </div>

          <div key={activeScreen} className="spatial-enter space-y-6">
          {activeScreen === 'home' && (
            <HomeScreen
              language={language}
              profile={profile}
              lossState={lossState}
              hiddenCards={hiddenCards}
              joinedCircles={joinedCircles}
              careRequests={careRequests}
              onToggleHideCard={(cid) =>
                setHiddenCards((prev) =>
                  prev.includes(cid) ? prev.filter((x) => x !== cid) : [...prev, cid]
                )
              }
              onRestoreAllCards={() => setHiddenCards([])}
              onNavigate={navigate}
            />
          )}

          {activeScreen === 'symptoms' && (
            <SymptomCheckScreen
              language={language}
              onTriggerRedFlag={(rules) => setActiveRedFlags(rules)}
              onSaveCheckRecord={(rec) => setSymptomChecks((prev) => [rec, ...prev])}
              onNavigate={navigate}
            />
          )}

          {activeScreen === 'companion' && (
            <CompanionScreen
              language={language}
              aiMemoryEnabled={profile.consents.aiMemory}
              messages={companionMessages}
              onUpdateMessages={setCompanionMessages}
              onTriggerRedFlag={(rules) => setActiveRedFlags(rules)}
              onNavigate={navigate}
              onGetHelpNow={() => setHelpModalOpen(true)}
            />
          )}

          {activeScreen === 'library' && (
            <LibraryScreen
              language={language}
              initialArticleId={libraryTargetId}
              bookmarkedIds={bookmarkedArticleIds}
              offlineSavedIds={offlineSavedIds}
              onToggleBookmark={(id) =>
                setBookmarkedArticleIds((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                )
              }
              onToggleOffline={(id) =>
                setOfflineSavedIds((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                )
              }
              onNavigate={navigate}
            />
          )}

          {activeScreen === 'loss' && (
            <LossPathwayScreen
              language={language}
              lossState={lossState}
              onUpdateLossState={setLossState}
              onNavigate={navigate}
              onGetHelpNow={() => setHelpModalOpen(true)}
            />
          )}

          {activeScreen === 'care' && (
            <FindCareScreen
              language={language}
              defaultCounty={profile.county}
              defaultTown={profile.town}
              requests={careRequests}
              onCreateRequest={(req) => setCareRequests((prev) => [req, ...prev])}
              onUpdateRequestStatus={(id: string, status: CareRequestStatus) =>
                setCareRequests((prev) =>
                  prev.map((r) => (r.id === id ? { ...r, status } : r))
                )
              }
            />
          )}

          {activeScreen === 'circles' && (
            <CirclesScreen
              language={language}
              displayName={profile.displayName}
              joinedCircles={joinedCircles}
              posts={circlePosts}
              dms={circleDms}
              mutedAuthors={mutedAuthors}
              blockedAuthors={blockedAuthors}
              hiddenTopicsByCircle={hiddenTopicsByCircle}
              onAcceptGuidelinesAndJoin={(cid) =>
                setJoinedCircles((prev) => (prev.includes(cid) ? prev : [...prev, cid]))
              }
              onCreatePost={(cid, text, hasWarning) =>
                setCirclePosts((prev) => [
                  {
                    id: `post-${Date.now()}`,
                    circleId: cid,
                    authorAlias: profile.displayName,
                    createdAt: language === 'sw' ? 'Sasa hivi' : 'Just now',
                    topicTag: 'general',
                    contentWarning: hasWarning
                      ? {
                          en: 'Member marked this post with a content warning',
                          sw: 'Mwanachama aliweka onyo la maudhui',
                        }
                      : undefined,
                    contentEn: text,
                    contentSw: text,
                    supportCount: 0,
                    replies: [],
                  },
                  ...prev,
                ])
              }
              onReportPost={(post, reason) =>
                setFlaggedPosts((prev) => [
                  {
                    id: `flag-${Date.now()}`,
                    postId: post.id,
                    circleId: post.circleId,
                    excerpt: post.contentEn.slice(0, 120),
                    reason,
                    reportedAt: new Date().toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    }),
                    status: 'pending',
                  },
                  ...prev,
                ])
              }
              onMuteAuthor={(author) =>
                setMutedAuthors((prev) => (prev.includes(author) ? prev : [...prev, author]))
              }
              onBlockAuthor={(author) =>
                setBlockedAuthors((prev) => (prev.includes(author) ? prev : [...prev, author]))
              }
              onToggleHideTopic={(cid, topicId) =>
                setHiddenTopicsByCircle((prev) => {
                  const cur = prev[cid] ?? [];
                  return {
                    ...prev,
                    [cid]: cur.includes(topicId)
                      ? cur.filter((tId) => tId !== topicId)
                      : [...cur, topicId],
                  };
                })
              }
              onToggleDmOptIn={(dmId) =>
                setCircleDms((prev) =>
                  prev.map((d) =>
                    d.id === dmId ? { ...d, userOptedIn: !d.userOptedIn } : d
                  )
                )
              }
              onSendDm={(dmId, text) =>
                setCircleDms((prev) =>
                  prev.map((d) =>
                    d.id === dmId
                      ? {
                          ...d,
                          messages: [
                            ...d.messages,
                            {
                              id: `m-${Date.now()}`,
                              sender: 'me',
                              text,
                              time: 'Now',
                            },
                          ],
                        }
                      : d
                  )
                )
              }
            />
          )}

          {activeScreen === 'hotline' && (
            <HotlineScreen
              language={language}
              outOfHoursDemo={outOfHoursDemo}
              onToggleOutOfHoursDemo={() => setOutOfHoursDemo((v) => !v)}
              callbackQueue={callbackQueue}
              onSubmitCallback={(req) => setCallbackQueue((prev) => [req, ...prev])}
            />
          )}

          {activeScreen === 'tracker' && (
            <TrackerScreen
              language={language}
              theme={profile.theme}
              trackingEnabled={trackingEnabled}
              entries={trackerEntries}
              journalEntries={journalEntries}
              appLockPin={profile.appLockPin}
              lossState={lossState}
              onAddEntry={(entry) =>
                setTrackerEntries((prev) =>
                  [...prev.filter((e) => e.date !== entry.date), entry].sort((a, b) =>
                    a.date.localeCompare(b.date)
                  )
                )
              }
              onAddJournalEntry={(entry) =>
                setJournalEntries((prev) => [entry, ...prev])
              }
              onDeleteJournalEntry={(id) =>
                setJournalEntries((prev) => prev.filter((j) => j.id !== id))
              }
              onToggleTracking={() => setTrackingEnabled((v) => !v)}
              onDeleteHistory={() => {
                setTrackerEntries([]);
                setJournalEntries([]);
              }}
              onNavigate={navigate}
            />
          )}

          {activeScreen === 'privacy' && (
            <PrivacySafetyScreen
              language={language}
              profile={profile}
              accessLog={accessLog}
              journalCount={journalEntries.length}
              symptomCheckCount={symptomChecks.length}
              onToggleConsent={(key) =>
                setProfile((p) => ({
                  ...p,
                  consents: { ...p.consents, [key]: !p.consents[key] },
                }))
              }
              onToggleDiscreetMode={() => {
                setProfile((p) => {
                  const nextDiscreet = !p.discreetMode;
                  if (nextDiscreet) {
                    setShowDiscreetSplash(true);
                  }
                  return { ...p, discreetMode: nextDiscreet };
                });
              }}
              onPreviewDiscreetSplash={() => setShowDiscreetSplash(true)}
              onSelectTheme={(theme) => setProfile((p) => ({ ...p, theme }))}
              onUpdateLocation={(county, town) =>
                setProfile((p) => ({ ...p, county, town }))
              }
              onSetPin={(pin) =>
                setProfile((p) => ({ ...p, appLockPin: pin }))
              }
              onLockNow={() => setIsLocked(true)}
              onDeleteAccount={handleDeleteAllData}
              onQuickExit={() => setQuickExitActive(true)}
              onNavigate={navigate}
            />
          )}

          {activeScreen === 'staff' && (
            <StaffViewScreen
              language={language}
              flaggedPosts={flaggedPosts}
              callbackQueue={callbackQueue}
              onModeratePost={(id, decision) =>
                setFlaggedPosts((prev) =>
                  prev.map((f) => (f.id === id ? { ...f, status: decision } : f))
                )
              }
              onNavigate={navigate}
            />
          )}

          {activeScreen === 'manual' && (
            <UserManualScreen
              language={language}
              onNavigate={navigate}
              onGetHelpNow={() => setHelpModalOpen(true)}
              onQuickExit={() => setQuickExitActive(true)}
            />
          )}
          </div>
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (5 evenly distributed destinations) */}
      <nav
        aria-label="Primary mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 backdrop-blur-md border-t grid grid-cols-5 items-center"
        style={{
          backgroundColor: 'var(--theme-bg)',
          borderColor: 'var(--theme-border)',
        }}
      >
        {primaryBottomTabs.map((tabId) => {
          const item = navItems.find((n) => n.id === tabId)!;
          const Icon = item.icon;
          const active = activeScreen === tabId;
          return (
            <button
              key={tabId}
              type="button"
              onClick={() => navigate(tabId)}
              className="h-full flex flex-col items-center justify-center gap-0.5 px-1"
              style={{
                color: active ? 'var(--theme-primary)' : '#5C4752',
                fontWeight: active ? 600 : 400,
              }}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs truncate max-w-full">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreDrawerOpen(true)}
          className="h-full flex flex-col items-center justify-center gap-0.5 px-1"
          style={{
            color: !primaryBottomTabs.includes(activeScreen) ? 'var(--theme-primary)' : '#5C4752',
            fontWeight: !primaryBottomTabs.includes(activeScreen) ? 600 : 400,
          }}
        >
          <Menu className="w-5 h-5" />
          <span className="text-xs">{t.nav.more}</span>
        </button>
      </nav>

      {/* Mobile "More" Bottom Sheet for remaining screens */}
      {moreDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-[#3A2A33]/45 backdrop-blur-sm flex items-end"
          onClick={() => setMoreDrawerOpen(false)}
        >
          <div
            className="bg-[#FBF6F1] w-full rounded-t-3xl p-6 space-y-3 border-t max-h-[82vh] overflow-y-auto"
            style={{ borderColor: 'var(--theme-border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-10 h-1.5 rounded-full mx-auto"
              style={{ backgroundColor: 'var(--theme-border)' }}
            />
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-[#3A2A33] font-display">{t.nav.more}</p>
              <button
                type="button"
                onClick={() => setMoreDrawerOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#5C4752]"
                aria-label={t.common.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              {navItems
                .filter((n) => !primaryBottomTabs.includes(n.id))
                .map((item) => {
                  const Icon = item.icon;
                  const active = activeScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className="w-full min-h-[52px] px-5 py-3 rounded-full flex items-center gap-3 text-left text-base border"
                      style={{
                        backgroundColor: active ? 'var(--theme-surface)' : 'var(--theme-surface-elevated)',
                        borderColor: active ? 'var(--theme-primary)' : 'var(--theme-border)',
                        color: active ? 'var(--theme-primary)' : '#3A2A33',
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Get Help Now Modal */}
      <GetHelpNowModal
        isOpen={helpModalOpen}
        language={language}
        county={profile.county}
        under18Restricted={profile.under18Blocked}
        onClose={() => setHelpModalOpen(false)}
        onOpenHotline={() => navigate('hotline')}
        onOpenEmergencyPathway={(pw) => setUrgentPathway(pw)}
      />
    </div>
  );
}
