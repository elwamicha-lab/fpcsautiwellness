export const STORAGE_KEYS = {
  language: 'whc_language_v1',
  profile: 'whc_profile_v1',
  hiddenCards: 'whc_hidden_cards_v1',
  bookmarks: 'whc_bookmarks_v1',
  offlineSaved: 'whc_offline_v1',
  lossState: 'whc_loss_state_v1',
  careRequests: 'whc_care_requests_v1',
  joinedCircles: 'whc_joined_circles_v1',
  circlePosts: 'whc_circle_posts_v1',
  mutedAuthors: 'whc_muted_authors_v1',
  blockedAuthors: 'whc_blocked_authors_v1',
  hiddenTopics: 'whc_hidden_topics_v1',
  trackingEnabled: 'whc_tracking_enabled_v1',
  trackerEntries: 'whc_tracker_entries_v1',
  journalEntries: 'whc_journal_entries_v1',
  symptomChecks: 'whc_symptom_checks_v1',
  callbackQueue: 'whc_callback_queue_v1',
} as const;

export function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly in prototype
  }
}

export function clearAllAppData(): void {
  if (typeof window === 'undefined') return;
  try {
    Object.values(STORAGE_KEYS).forEach((k) => {
      window.localStorage.removeItem(k);
    });
  } catch {
    // Ignore storage errors cleanly
  }
}
