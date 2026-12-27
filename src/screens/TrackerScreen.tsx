import React, { useState } from 'react';
import { BookLock, Calendar, Download, Folder, Lock, Plus, Power, Trash2 } from 'lucide-react';
import {
  JournalEntry,
  JournalFolder,
  Language,
  LossPathwayState,
  ScreenId,
  ThemeChoice,
  TrackerEntry,
} from '../types/app';
import { URGENT_PALETTE } from '../config/theme';
import {
  BotanicalAccent,
  CalmEmptyIllustration,
  CircleProgressRing,
  CurvedDivider,
} from '../components/Illustrations';
import { ThreeMoodLandscape } from '../components/ThreeMoodLandscape';
import { ReadAloudButton, VoiceInputButton } from '../components/AccessibilityControls';

interface TrackerScreenProps {
  language: Language;
  theme?: ThemeChoice;
  trackingEnabled: boolean;
  entries: TrackerEntry[];
  journalEntries: JournalEntry[];
  appLockPin: string | null;
  lossState: LossPathwayState;
  onAddEntry: (entry: TrackerEntry) => void;
  onAddJournalEntry: (entry: JournalEntry) => void;
  onDeleteJournalEntry: (id: string) => void;
  onToggleTracking: () => void;
  onDeleteHistory: () => void;
  onNavigate?: (screen: ScreenId) => void;
}

const JOURNAL_FOLDERS: { id: JournalFolder; en: string; sw: string }[] = [
  { id: 'bleeding', en: 'Bleeding', sw: 'Kutokwa damu' },
  { id: 'moods', en: 'Moods', sw: 'Hisia' },
  { id: 'pain', en: 'Pain', sw: 'Maumivu' },
  { id: 'wellbeing', en: 'Wellbeing', sw: 'Ustawi' },
  { id: 'other', en: 'Other', sw: 'Mengineyo' },
];

export const TrackerScreen: React.FC<TrackerScreenProps> = ({
  language,
  theme = 'warm',
  trackingEnabled,
  entries,
  journalEntries,
  appLockPin,
  lossState,
  onAddEntry,
  onAddJournalEntry,
  onDeleteJournalEntry,
  onToggleTracking,
  onDeleteHistory,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'mood' | 'journal'>('mood');
  const [chartMode, setChartMode] = useState<'3d' | '2d'>('3d');

  // Mood / symptom tracker state
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [mood, setMood] = useState(4);
  const [pain, setPain] = useState(2);
  const [bleeding, setBleeding] = useState<TrackerEntry['bleeding']>('none');
  const [energy, setEnergy] = useState(4);
  const [sleepHours, setSleepHours] = useState(7);
  const [hotFlushes, setHotFlushes] = useState(false);
  const [cycleDay, setCycleDay] = useState<string>('');
  const [exportPreview, setExportPreview] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // Private journal state
  const [journalUnlocked, setJournalUnlocked] = useState<boolean>(!appLockPin);
  const [journalPinInput, setJournalPinInput] = useState<string>('');
  const [journalPinError, setJournalPinError] = useState<boolean>(false);
  const [journalDate, setJournalDate] = useState(new Date().toISOString().slice(0, 10));
  const [journalFolder, setJournalFolder] = useState<JournalFolder | ''>('');
  const [journalText, setJournalText] = useState('');
  const [folderFilter, setFolderFilter] = useState<JournalFolder | 'all'>('all');

  const isSw = language === 'sw';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onAddEntry({
      date,
      mood,
      pain,
      bleeding,
      energy,
      sleepHours,
      hotFlushes,
      cycleDay: cycleDay ? Number(cycleDay) : undefined,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalText.trim()) return;
    onAddJournalEntry({
      id: `jrn-${Date.now()}`,
      date: journalDate,
      folder: journalFolder || undefined,
      text: journalText.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setJournalText('');
  };

  const handleUnlockJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appLockPin || journalPinInput === appLockPin) {
      setJournalUnlocked(true);
      setJournalPinInput('');
      setJournalPinError(false);
    } else {
      setJournalPinError(true);
      setJournalPinInput('');
    }
  };

  const handleExportMockPdf = () => {
    const lines = [
      'PRIVATE HEALTH TRACKER SUMMARY (PROTOTYPE)',
      `Generated: ${new Date().toISOString().slice(0, 10)}`,
      `Total logged days: ${entries.length}`,
      '---',
      ...entries.slice(-30).map(
        (e) =>
          `${e.date} | Mood ${e.mood}/5 | Pain ${e.pain}/10 | Bleeding: ${e.bleeding} | Energy ${e.energy}/5 | Sleep ${e.sleepHours}h${e.hotFlushes ? ' | Hot flushes' : ''}`
      ),
    ];
    setExportPreview(lines.join('\n'));
  };

  // Last 30 days slice for SVG chart
  const chartData = entries.slice(-30);
  const chartW = 560;
  const chartH = 140;
  const padX = 18;
  const padY = 16;

  const avgMood =
    chartData.length > 0
      ? chartData.reduce((acc, cur) => acc + cur.mood, 0) / chartData.length
      : 0;
  const avgEnergy =
    chartData.length > 0
      ? chartData.reduce((acc, cur) => acc + cur.energy, 0) / chartData.length
      : 0;

  const pointsPain = chartData
    .map((e, i) => {
      const x =
        chartData.length <= 1
          ? chartW / 2
          : padX + (i / (chartData.length - 1)) * (chartW - padX * 2);
      const y = chartH - padY - (e.pain / 10) * (chartH - padY * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const pointsMood = chartData
    .map((e, i) => {
      const x =
        chartData.length <= 1
          ? chartW / 2
          : padX + (i / (chartData.length - 1)) * (chartW - padX * 2);
      const y = chartH - padY - ((e.mood - 1) / 4) * (chartH - padY * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const filteredJournal = journalEntries.filter((entry) =>
    folderFilter === 'all' ? true : entry.folder === folderFilter
  );

  const folderName = (f?: JournalFolder) => {
    if (!f) return '';
    const found = JOURNAL_FOLDERS.find((item) => item.id === f);
    return found ? (isSw ? found.sw : found.en) : f;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1
            className="text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--theme-primary)' }}
          >
            {isSw ? 'Kifuatiliaji na shajara ya siri' : 'My tracker & private journal'}
          </h1>
          <p className="text-base text-[#5C4752] mt-1 leading-relaxed">
            {isSw
              ? 'Fuatilia hisia za siku 30, maumivu na mzunguko, au andika katika shajara yako ya siri.'
              : 'Track 30-day mood, pain, bleeding and sleep, or write in your PIN-protected private journal.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTracking}
          className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold flex items-center gap-2 self-start"
          style={{
            backgroundColor: trackingEnabled ? 'var(--theme-surface-elevated)' : 'var(--theme-primary)',
            borderColor: trackingEnabled ? 'var(--theme-border)' : 'var(--theme-primary)',
            color: trackingEnabled ? '#3A2A33' : '#FBF6F1',
          }}
        >
          <Power className="w-4 h-4" />
          <span>
            {trackingEnabled
              ? isSw
                ? 'Zima ufuatiliaji'
                : 'Turn tracking off'
              : isSw
              ? 'Washa ufuatiliaji'
              : 'Turn tracking back on'}
          </span>
        </button>
      </div>

      {/* Section Tabs: Mood Tracker vs Private Journal */}
      <div className="grid grid-cols-2 gap-3" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'mood'}
          onClick={() => setActiveTab('mood')}
          className="min-h-[48px] px-5 py-2.5 rounded-full border text-base font-semibold"
          style={{
            backgroundColor: activeTab === 'mood' ? 'var(--theme-primary)' : '#FBF6F1',
            borderColor: activeTab === 'mood' ? 'var(--theme-primary)' : 'var(--theme-border)',
            color: activeTab === 'mood' ? '#FBF6F1' : '#3A2A33',
          }}
        >
          {isSw ? 'Kifuatiliaji cha hisia (Siku 30)' : 'Mood & cycle tracker'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'journal'}
          onClick={() => setActiveTab('journal')}
          className="min-h-[48px] px-5 py-2.5 rounded-full border text-base font-semibold flex items-center justify-center gap-2"
          style={{
            backgroundColor: activeTab === 'journal' ? 'var(--theme-primary)' : '#FBF6F1',
            borderColor: activeTab === 'journal' ? 'var(--theme-primary)' : 'var(--theme-border)',
            color: activeTab === 'journal' ? '#FBF6F1' : '#3A2A33',
          }}
        >
          <BookLock className="w-4 h-4" />
          <span>{isSw ? 'Shajara ya siri' : 'Private journal'}</span>
        </button>
      </div>

      {activeTab === 'journal' ? (
        /* PRIVATE JOURNAL VIEW (PIN-protected when PIN is set) */
        <div className="space-y-6">
          {appLockPin && !journalUnlocked ? (
            <form
              onSubmit={handleUnlockJournal}
              className="rounded-3xl border p-6 sm:p-8 max-w-md mx-auto text-center space-y-5"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
                boxShadow: 'var(--theme-shadow)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full mx-auto flex items-center justify-center"
                style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-primary)' }}
              >
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-semibold text-[#3A2A33]">
                  {isSw ? 'Shajara imefungwa kwa PIN' : 'Private journal locked'}
                </h2>
                <p className="text-sm text-[#5C4752]">
                  {isSw
                    ? 'Weka PIN yako ya tarakimu 4 kufungua shajara.'
                    : 'Enter your 4-digit PIN to read or add journal entries.'}
                </p>
              </div>
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={journalPinInput}
                onChange={(e) => {
                  setJournalPinError(false);
                  setJournalPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                }}
                placeholder="••••"
                className="w-44 mx-auto block text-center tracking-widest min-h-[48px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-lg tabular-nums"
                style={{ borderColor: 'var(--theme-border)' }}
              />
              {journalPinError && (
                <p className="text-sm font-semibold text-[#B3261E]">
                  {isSw ? 'PIN si sahihi. Jaribu tena.' : 'Incorrect PIN. Please try again.'}
                </p>
              )}
              <button
                type="submit"
                disabled={journalPinInput.length !== 4}
                className="min-h-[48px] px-7 py-2.5 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {isSw ? 'Fungua shajara' : 'Unlock journal'}
              </button>
            </form>
          ) : (
            <>
              <div
                className="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3"
                style={{
                  backgroundColor: 'var(--theme-secondary-tint)',
                  borderColor: 'var(--theme-secondary)',
                }}
              >
                <p className="text-sm text-[#3A2A33]">
                  {appLockPin
                    ? isSw
                      ? 'Shajara inalindwa na PIN yako ya tarakimu 4.'
                      : 'Protected by your 4-digit PIN.'
                    : isSw
                    ? 'Unaweza kuweka PIN ya tarakimu 4 kulinda shajara katika Faragha na Usalama.'
                    : 'You can set an optional 4-digit PIN to lock your journal in Privacy & Safety.'}
                </p>
                {appLockPin ? (
                  <button
                    type="button"
                    onClick={() => setJournalUnlocked(false)}
                    className="min-h-[40px] px-4 py-1.5 rounded-full border bg-[#FBF6F1] text-sm font-semibold text-[#3A2A33] flex items-center gap-1.5"
                    style={{ borderColor: 'var(--theme-border)' }}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{isSw ? 'Funga shajara' : 'Lock journal'}</span>
                  </button>
                ) : (
                  onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('privacy')}
                      className="min-h-[40px] px-4 py-1.5 rounded-full border bg-[#FBF6F1] text-sm font-semibold"
                      style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
                    >
                      {isSw ? 'Weka PIN' : 'Set 4-digit PIN'}
                    </button>
                  )
                )}
              </div>

              {/* New Journal Entry Form */}
              <form
                onSubmit={handleSaveJournal}
                className="rounded-3xl border p-6 space-y-4"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                  boxShadow: 'var(--theme-shadow)',
                }}
              >
                <h2 className="text-xl font-semibold text-[#3A2A33]">
                  {isSw ? 'Andika kwenye shajara yako' : 'Write a private journal entry'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="jrn-date" className="block text-sm font-semibold text-[#3A2A33]">
                      {isSw ? 'Tarehe' : 'Date'}
                    </label>
                    <input
                      id="jrn-date"
                      type="date"
                      value={journalDate}
                      onChange={(e) => setJournalDate(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base tabular-nums"
                      style={{ borderColor: 'var(--theme-border)' }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="jrn-folder" className="block text-sm font-semibold text-[#3A2A33]">
                      {isSw ? 'Folda / Lebo (hiari)' : 'Folder / Tag (optional)'}
                    </label>
                    <select
                      id="jrn-folder"
                      value={journalFolder}
                      onChange={(e) => setJournalFolder(e.target.value as JournalFolder | '')}
                      className="w-full min-h-[48px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                      style={{ borderColor: 'var(--theme-border)' }}
                    >
                      <option value="">{isSw ? 'Hakuna folda (Jumla)' : 'No folder (General)'}</option>
                      {JOURNAL_FOLDERS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {isSw ? f.sw : f.en}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="jrn-text" className="block text-sm font-semibold text-[#3A2A33]">
                      {isSw ? 'Maelezo yako' : 'Your note'}
                    </label>
                    <VoiceInputButton
                      language={language}
                      onTranscript={(spoken) =>
                        setJournalText((prev) => (prev.trim() ? `${prev.trim()} ${spoken}` : spoken))
                      }
                    />
                  </div>
                  <textarea
                    id="jrn-text"
                    rows={4}
                    value={journalText}
                    onChange={(e) => setJournalText(e.target.value)}
                    placeholder={
                      isSw
                        ? 'Andika au zungumza hisia zako, dalili, au tafakari ya leo...'
                        : 'Write or speak whatever is on your mind today...'
                    }
                    className="w-full p-4 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33] leading-relaxed"
                    style={{ borderColor: 'var(--theme-border)' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={!journalText.trim()}
                  className="min-h-[48px] px-6 py-2.5 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold inline-flex items-center gap-2"
                  style={{ backgroundColor: 'var(--theme-primary)' }}
                >
                  <Plus className="w-4 h-4" />
                  <span>{isSw ? 'Hifadhi kwenye shajara' : 'Save journal entry'}</span>
                </button>
              </form>

              {/* Folder Filters + Saved Journal Entries */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFolderFilter('all')}
                    className="min-h-[40px] px-4 py-1.5 rounded-full border text-sm font-semibold"
                    style={{
                      backgroundColor: folderFilter === 'all' ? 'var(--theme-primary)' : '#FBF6F1',
                      borderColor: folderFilter === 'all' ? 'var(--theme-primary)' : 'var(--theme-border)',
                      color: folderFilter === 'all' ? '#FBF6F1' : '#3A2A33',
                    }}
                  >
                    {isSw ? 'Zote' : 'All folders'}
                  </button>
                  {JOURNAL_FOLDERS.map((f) => {
                    const active = folderFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFolderFilter(f.id)}
                        className="min-h-[40px] px-4 py-1.5 rounded-full border text-sm font-semibold inline-flex items-center gap-1.5"
                        style={{
                          backgroundColor: active ? 'var(--theme-primary)' : '#FBF6F1',
                          borderColor: active ? 'var(--theme-primary)' : 'var(--theme-border)',
                          color: active ? '#FBF6F1' : '#3A2A33',
                        }}
                      >
                        <Folder className="w-3.5 h-3.5" />
                        <span>{isSw ? f.sw : f.en}</span>
                      </button>
                    );
                  })}
                </div>

                {filteredJournal.length === 0 ? (
                  <div
                    className="rounded-3xl border p-8 text-center space-y-3"
                    style={{
                      backgroundColor: 'var(--theme-surface-elevated)',
                      borderColor: 'var(--theme-border)',
                    }}
                  >
                    <CalmEmptyIllustration />
                    <p className="text-base text-[#5C4752]">
                      {isSw
                        ? 'Hakuna maandishi katika folda hii bado.'
                        : 'No journal entries in this view yet.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredJournal.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-3xl border p-5 space-y-3"
                        style={{
                          backgroundColor: 'var(--theme-surface-elevated)',
                          borderColor: 'var(--theme-border)',
                          boxShadow: 'var(--theme-shadow)',
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 text-sm">
                            <span className="font-semibold text-[#3A2A33] tabular-nums">
                              {item.date} · {item.createdAt}
                            </span>
                            {item.folder && (
                              <span
                                className="px-3 py-0.5 rounded-full text-xs font-semibold"
                                style={{
                                  backgroundColor: 'var(--theme-secondary-tint)',
                                  color: '#3A2A33',
                                }}
                              >
                                {folderName(item.folder)}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteJournalEntry(item.id)}
                            aria-label={isSw ? 'Futa kumbukumbu' : 'Delete entry'}
                            className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#B3261E] hover:bg-[#F6E4E1]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-base text-[#3A2A33] whitespace-pre-wrap leading-relaxed">
                          {item.text}
                        </p>

                        <ReadAloudButton language={language} text={item.text} compact />
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      ) : !trackingEnabled ? (
        <section
          className="rounded-3xl border p-8 text-center space-y-4"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <CalmEmptyIllustration />
          <h2 className="text-xl font-semibold text-[#3A2A33]">
            {isSw ? 'Ufuatiliaji umezimwa' : 'Tracking is turned off'}
          </h2>
          <p className="text-base text-[#5C4752] leading-relaxed">
            {isSw
              ? 'Kumbukumbu zilizopo hazitaongezwa na vikumbusho vyote vimezimwa.'
              : 'No new logs or cycle estimates will appear until you turn tracking back on.'}
          </p>
        </section>
      ) : (
        <>
          {!lossState.recorded && (
            <section
              className="rounded-3xl border p-5 flex items-center justify-between gap-4"
              style={{
                backgroundColor: 'var(--theme-secondary-tint)',
                borderColor: 'var(--theme-secondary)',
              }}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className="w-11 h-11 rounded-full bg-[#FBF6F1] flex items-center justify-center shrink-0"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  <Calendar className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-base font-semibold text-[#3A2A33]">
                    {isSw
                      ? 'Mzunguko unaofuata unakadiriwa: Siku 14 zijazo'
                      : 'Next period window: ~14 days away'}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: 'var(--theme-primary)' }}>
                    {isSw ? 'Makadirio – si njia ya uzazi wa mpango' : 'Estimate – not contraception'}
                  </p>
                </div>
              </div>
              <BotanicalAccent className="w-10 h-10 shrink-0 hidden sm:block" />
            </section>
          )}

          {/* Circular Wellbeing Rings + 30-day SVG Chart */}
          <section
            className="rounded-3xl border p-6 space-y-5"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
              boxShadow: 'var(--theme-shadow)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-[#3A2A33]">
                {isSw ? 'Mwenendo wa hisia na maumivu (Siku 30)' : '30-day mood & pain trend'}
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="inline-flex rounded-full border p-1 bg-[#FBF6F1]"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setChartMode('3d')}
                    className="min-h-[38px] px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold"
                    style={{
                      backgroundColor: chartMode === '3d' ? 'var(--theme-primary)' : 'transparent',
                      color: chartMode === '3d' ? '#FBF6F1' : '#3A2A33',
                    }}
                  >
                    {isSw ? 'Mandhari ya 3D' : '3D Landscape'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartMode('2d')}
                    className="min-h-[38px] px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold"
                    style={{
                      backgroundColor: chartMode === '2d' ? 'var(--theme-primary)' : 'transparent',
                      color: chartMode === '2d' ? '#FBF6F1' : '#3A2A33',
                    }}
                  >
                    {isSw ? 'Chati ya 2D' : '2D Chart'}
                  </button>
                </div>

                <div className="flex items-center gap-4 text-sm text-[#5C4752]">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="w-3.5 h-1 rounded-full inline-block"
                      style={{ backgroundColor: 'var(--theme-accent)' }}
                    />
                    {isSw ? 'Maumivu (0–10)' : 'Pain (0–10)'}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="w-3.5 h-1 rounded-full inline-block"
                      style={{ backgroundColor: 'var(--theme-primary)' }}
                    />
                    {isSw ? 'Hisia (1–5)' : 'Mood (1–5)'}
                  </span>
                </div>
              </div>
            </div>

            {chartData.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  className="rounded-2xl border bg-[#FBF6F1] p-4 flex items-center gap-4"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <CircleProgressRing
                    progress={avgMood / 5}
                    size={54}
                    label={`${avgMood.toFixed(1)}`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#3A2A33]">
                      {isSw ? 'Wastani wa hisia' : 'Average mood'}
                    </p>
                    <p className="text-sm text-[#5C4752]">
                      {isSw ? `Siku ${chartData.length} zilizorekodiwa` : `${chartData.length} logged days (out of 5)`}
                    </p>
                  </div>
                </div>

                <div
                  className="rounded-2xl border bg-[#FBF6F1] p-4 flex items-center gap-4"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <CircleProgressRing
                    progress={avgEnergy / 5}
                    size={54}
                    label={`${avgEnergy.toFixed(1)}`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#3A2A33]">
                      {isSw ? 'Wastani wa nguvu' : 'Average energy'}
                    </p>
                    <p className="text-sm text-[#5C4752]">
                      {isSw ? 'Kiwango cha ustawi (1–5)' : 'Daily energy balance (out of 5)'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {chartData.length === 0 ? (
              <div className="py-6 text-center space-y-3">
                <CalmEmptyIllustration />
                <p className="text-base text-[#5C4752]">
                  {isSw ? 'Hakuna data iliyohifadhiwa bado.' : 'No entries logged yet.'}
                </p>
              </div>
            ) : chartMode === '3d' ? (
              <ThreeMoodLandscape language={language} theme={theme} entries={chartData} />
            ) : (
              <div
                className="overflow-x-auto rounded-2xl bg-[#FBF6F1] p-3 border"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-40 min-w-[320px]"
                  role="img"
                  aria-label="30-day pain and mood chart"
                >
                  <line x1={padX} y1={padY} x2={chartW - padX} y2={padY} stroke="var(--theme-border)" />
                  <line x1={padX} y1={chartH / 2} x2={chartW - padX} y2={chartH / 2} stroke="var(--theme-border)" />
                  <line x1={padX} y1={chartH - padY} x2={chartW - padX} y2={chartH - padY} stroke="var(--theme-border)" />
                  {chartData.length > 1 && (
                    <>
                      <polyline
                        fill="none"
                        stroke="var(--theme-accent)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={pointsPain}
                      />
                      <polyline
                        fill="none"
                        stroke="var(--theme-primary)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={pointsMood}
                      />
                    </>
                  )}
                </svg>
              </div>
            )}
          </section>

          <CurvedDivider />

          {/* Daily Logger Form */}
          <form
            onSubmit={handleSave}
            className="rounded-3xl border p-6 sm:p-7 space-y-5"
            style={{
              backgroundColor: 'var(--theme-surface-elevated)',
              borderColor: 'var(--theme-border)',
              boxShadow: 'var(--theme-shadow)',
            }}
          >
            <h2 className="text-xl font-semibold text-[#3A2A33]">
              {isSw ? 'Ongeza kumbukumbu ya siku' : 'Log a day'}
            </h2>

            {savedNotice && (
              <div
                className="p-3.5 rounded-2xl border text-sm font-semibold text-[#3A2A33]"
                style={{
                  backgroundColor: 'var(--theme-secondary-tint)',
                  borderColor: 'var(--theme-secondary)',
                }}
              >
                {isSw ? 'Kumbukumbu imehifadhiwa.' : 'Entry saved for this date.'}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="tr-date" className="block text-sm font-semibold text-[#3A2A33]">
                  {isSw ? 'Tarehe' : 'Date'}
                </label>
                <input
                  id="tr-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33] tabular-nums"
                  style={{ borderColor: 'var(--theme-border)' }}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="tr-bleed" className="block text-sm font-semibold text-[#3A2A33]">
                  {isSw ? 'Kiwango cha damu' : 'Bleeding'}
                </label>
                <select
                  id="tr-bleed"
                  value={bleeding}
                  onChange={(e) => setBleeding(e.target.value as TrackerEntry['bleeding'])}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <option value="none">{isSw ? 'Hakuna' : 'None'}</option>
                  <option value="spotting">{isSw ? 'Matone' : 'Spotting'}</option>
                  <option value="light">{isSw ? 'Kidogo' : 'Light'}</option>
                  <option value="moderate">{isSw ? 'Wastani' : 'Moderate'}</option>
                  <option value="heavy">{isSw ? 'Nyingi' : 'Heavy'}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1 text-[#3A2A33]">
                  <span>{isSw ? 'Hisia (1–5)' : 'Mood (1–5)'}</span>
                  <span className="tabular-nums" style={{ color: 'var(--theme-primary)' }}>{mood}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={mood}
                  onChange={(e) => setMood(Number(e.target.value))}
                  className="w-full accent-[#6B2D5C] h-9"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-1 text-[#3A2A33]">
                  <span>{isSw ? 'Maumivu (0–10)' : 'Pain (0–10)'}</span>
                  <span className="tabular-nums" style={{ color: 'var(--theme-accent)' }}>{pain}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={pain}
                  onChange={(e) => setPain(Number(e.target.value))}
                  className="w-full accent-[#A4513F] h-9"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-1 text-[#3A2A33]">
                  <span>{isSw ? 'Nguvu (1–5)' : 'Energy (1–5)'}</span>
                  <span className="tabular-nums" style={{ color: 'var(--theme-primary)' }}>{energy}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={energy}
                  onChange={(e) => setEnergy(Number(e.target.value))}
                  className="w-full accent-[#6B2D5C] h-9"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-2">
                <label htmlFor="tr-sleep" className="block text-sm font-semibold text-[#3A2A33]">
                  {isSw ? 'Saa za kulala' : 'Sleep (hours)'}
                </label>
                <input
                  id="tr-sleep"
                  type="number"
                  min={0}
                  max={16}
                  step={0.5}
                  value={sleepHours}
                  onChange={(e) => setSleepHours(Number(e.target.value))}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33] tabular-nums"
                  style={{ borderColor: 'var(--theme-border)' }}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="tr-cday" className="block text-sm font-semibold text-[#3A2A33]">
                  {isSw ? 'Siku ya mzunguko (hiari)' : 'Cycle day (optional)'}
                </label>
                <input
                  id="tr-cday"
                  type="number"
                  min={1}
                  max={90}
                  value={cycleDay}
                  onChange={(e) => setCycleDay(e.target.value)}
                  placeholder="e.g. 15"
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33] tabular-nums"
                  style={{ borderColor: 'var(--theme-border)' }}
                />
              </div>
            </div>

            <label className="flex items-center gap-3 min-h-[48px] cursor-pointer text-base text-[#3A2A33]">
              <input
                type="checkbox"
                checked={hotFlushes}
                onChange={(e) => setHotFlushes(e.target.checked)}
                className="w-5 h-5 accent-[#6B2D5C]"
              />
              <span>{isSw ? 'Nilipata joto la ghafla leo' : 'Experienced hot flushes today'}</span>
            </label>

            <button
              type="submit"
              className="min-h-[48px] px-7 py-3 rounded-full text-[#FBF6F1] text-base font-semibold"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              {isSw ? 'Hifadhi kumbukumbu ya leo' : 'Save entry'}
            </button>
          </form>

          {/* Export & Delete Controls */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportMockPdf}
              className="min-h-[44px] px-5 py-2.5 rounded-full border bg-[#FBF6F1] text-sm font-semibold flex items-center gap-2"
              style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
            >
              <Download className="w-4 h-4" />
              <span>{isSw ? 'Toa muhtasari (Siku 30)' : 'Export summary (30 days)'}</span>
            </button>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="min-h-[44px] px-5 py-2.5 rounded-full border text-sm font-semibold flex items-center gap-2"
                style={{
                  backgroundColor: URGENT_PALETTE.surface,
                  borderColor: URGENT_PALETTE.border,
                  color: URGENT_PALETTE.red,
                }}
              >
                <Trash2 className="w-4 h-4" />
                <span>{isSw ? 'Futa historia yote' : 'Delete history'}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onDeleteHistory();
                    setConfirmDelete(false);
                    setExportPreview(null);
                  }}
                  className="min-h-[44px] px-5 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold"
                  style={{ backgroundColor: URGENT_PALETTE.red }}
                >
                  {isSw ? 'Thibitisha kufuta' : 'Confirm delete all'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="min-h-[44px] px-4 py-2 rounded-full border text-sm font-semibold text-[#3A2A33] bg-[#FBF6F1]"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  {isSw ? 'Ghairi' : 'Cancel'}
                </button>
              </div>
            )}
          </div>

          {exportPreview && (
            <pre
              className="rounded-3xl border p-5 text-sm text-[#3A2A33] overflow-x-auto whitespace-pre-wrap leading-relaxed"
              style={{
                backgroundColor: 'var(--theme-surface-elevated)',
                borderColor: 'var(--theme-border)',
              }}
            >
              {exportPreview}
            </pre>
          )}
        </>
      )}
    </div>
  );
};
