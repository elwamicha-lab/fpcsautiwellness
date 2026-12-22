import { AccessLogEntry, CallbackRequest, FlaggedPostItem, TrackerEntry } from '../types/app';

export const HOTLINE_CONFIG = {
  hoursEn: 'Mon–Sun, 7:00 AM – 10:00 PM EAT (Crisis lines open 24/7)',
  hoursSw: 'Jumatatu–Jumapili, 1:00 asubuhi – 4:00 usiku EAT (Laini za dharura wazi saa 24)',
  estimatedWaitMinutes: 6,
  agents: [
    { id: 'ag-1', name: 'Counselor Grace N.', status: 'available' as const, languages: 'EN / SW' },
    { id: 'ag-2', name: 'Nurse Midwife Amina H.', status: 'on_call' as const, languages: 'EN / SW' },
    { id: 'ag-3', name: 'Peer Supporter Mercy W.', status: 'available' as const, languages: 'EN / SW' },
  ],
};

export const INITIAL_CALLBACK_QUEUE: CallbackRequest[] = [
  {
    id: 'cb-101',
    safeTime: 'Tomorrow 10:00–11:00 AM',
    discreetCallerNote: 'Display as "Health Reminder" — do not mention pregnancy',
    channel: 'call',
    createdAt: '2026-12-20 08:15',
    status: 'queued',
  },
];

export const INITIAL_FLAGGED_POSTS: FlaggedPostItem[] = [
  {
    id: 'flag-1',
    postId: 'ext-post-91',
    circleId: 'pcos',
    excerpt: 'Try taking double doses of herbal bitters every morning to force your cycle back...',
    reason: 'Unregulated remedy / dosing claim',
    reportedAt: '2026-12-20 09:05',
    status: 'pending',
  },
  {
    id: 'flag-2',
    postId: 'ext-post-92',
    circleId: 'loss',
    excerpt: 'Maybe God took it away because you were too stressed at work...',
    reason: 'Blaming language in pregnancy loss circle',
    reportedAt: '2026-12-20 07:40',
    status: 'pending',
  },
];

export const INITIAL_ACCESS_LOG: AccessLogEntry[] = [
  {
    id: 'log-1',
    viewer: 'You (This device)',
    role: 'Account Owner',
    reasonEn: 'Completed private onboarding & saved local preferences',
    reasonSw: 'Ulikamilisha usajili wa siri na kuhifadhi mapendeleo',
    timestamp: 'Today, 08:10',
  },
  {
    id: 'log-2',
    viewer: 'Kilimani Gentle Midwifery Collective',
    role: 'Care Provider (Only if shared)',
    reasonEn: 'Not shared — Sharing with providers toggle is OFF',
    reasonSw: 'Haijashirikiwa — Kushiriki na watoa huduma KUMEZIMWA',
    timestamp: 'Blocked by privacy settings',
  },
];

export function generateInitialTrackerEntries(): TrackerEntry[] {
  const entries: TrackerEntry[] = [];
  const baseDate = new Date('2026-12-20T00:00:00');
  const bleedingPattern: TrackerEntry['bleeding'][] = [
    'moderate',
    'moderate',
    'light',
    'spotting',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
  ];

  for (let i = 13; i >= 0; i--) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const idx = 13 - i;
    entries.push({
      date: iso,
      mood: [3, 2, 3, 4, 4, 3, 4, 4, 5, 4, 3, 4, 4, 4][idx],
      pain: [6, 5, 3, 2, 1, 1, 0, 1, 0, 2, 2, 1, 1, 2][idx],
      bleeding: bleedingPattern[idx],
      energy: [2, 2, 3, 3, 4, 4, 4, 4, 5, 4, 3, 4, 4, 4][idx],
      sleepHours: [6, 5.5, 6.5, 7, 7.5, 7, 8, 7.5, 8, 7, 6.5, 7, 7.5, 7][idx],
      hotFlushes: idx === 5 || idx === 10,
      cycleDay: idx + 1,
    });
  }
  return entries;
}
