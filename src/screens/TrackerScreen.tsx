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
          <h1 className="text-[30px] leading-[1.15] font-semibold text-[#2B211D] font-display">
            {isSw ? 'Kifuatiliaji na shajara ya siri' : 'My tracker & private journal'}
          </h1>
          <p className="text-[15.5px] text-[#6B5A52] mt-1 leading-[1.5]">
            {isSw
              ? 'Fuatilia hisia za siku 30, maumivu na mzunguko, au andika katika shajara yako ya siri.'
              : 'Track 30-day mood, pain, bleeding and sleep, or write in your PIN-protected private journal.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTracking}
          className={`min-h-[44px] px-5 py-2 rounded-full border text-[14px] font-bold flex items-center gap-2 self-start ${
            trackingEnabled
              ? 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] hover:bg-[#F1DFD5]'
              : 'bg-[#9A4A32] border-[#9A4A32] text-white hover:bg-[#7A3824]'
          }`}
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
          className={`min-h-[48px] px-5 py-2.5 rounded-full border text-[15px] font-bold ${
            activeTab === 'mood'
              ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
              : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] hover:bg-[#F1DFD5]'
          }`}
        >
          {isSw ? 'Kifuatiliaji cha hisia (Siku 30)' : 'Mood & cycle tracker'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'journal'}
          onClick={() => setActiveTab('journal')}
          className={`min-h-[48px] px-5 py-2.5 rounded-full border text-[15px] font-bold flex items-center justify-center gap-2 ${
            activeTab === 'journal'
              ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
              : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] hover:bg-[#F1DFD5]'
          }`}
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
              className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 sm:p-8 max-w-md mx-auto text-center space-y-5"
            >
              <div className="w-12 h-12 rounded-[14px] bg-[#F1DFD5] text-[#9A4A32] mx-auto flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-[20px] font-semibold text-[#2B211D] font-display">
                  {isSw ? 'Shajara imefungwa kwa PIN' : 'Private journal locked'}
                </h2>
                <p className="text-[14.5px] text-[#6B5A52]">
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
                className="w-44 mx-auto block sl-input text-center tracking-widest min-h-[50px] px-4 py-2 text-lg tabular-nums text-[#2B211D]"
              />
              {journalPinError && (
                <p className="text-[14px] font-bold text-[#7A3824]">
                  {isSw ? 'PIN si sahihi. Jaribu tena.' : 'Incorrect PIN. Please try again.'}
                </p>
              )}
              <button
                type="submit"
                disabled={journalPinInput.length !== 4}
                className="min-h-[48px] px-7 py-2.5 rounded-full disabled:opacity-45 bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[15.5px] font-bold"
              >
                {isSw ? 'Fungua shajara' : 'Unlock journal'}
              </button>
            </form>
          ) : (
            <>
              <div className="rounded-[18px] border border-[#E6D8CC] bg-[#F1DFD5] p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[14.5px] text-[#2B211D]">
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
                    className="min-h-[44px] px-4 py-1.5 rounded-full border border-[#E6D8CC] bg-[#FFFCF8] text-[14px] font-bold text-[#2B211D] flex items-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5 text-[#9A4A32]" />
                    <span>{isSw ? 'Funga shajara' : 'Lock journal'}</span>
                  </button>
                ) : (
                  onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('privacy')}
                      className="min-h-[44px] px-4 py-1.5 rounded-full border-[1.5px] border-[#9A4A32] bg-[#FFFCF8] text-[14px] font-bold text-[#7A3824]"
                    >
                      {isSw ? 'Weka PIN' : 'Set 4-digit PIN'}
                    </button>
                  )
                )}
              </div>

              {/* New Journal Entry Form */}
              <form
                onSubmit={handleSaveJournal}
                className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4"
              >
                <h2 className="text-[20px] font-semibold text-[#2B211D] font-display">
                  {isSw ? 'Andika kwenye shajara yako' : 'Write a private journal entry'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="jrn-date" className="block text-[14px] font-bold text-[#2B211D]">
                      {isSw ? 'Tarehe' : 'Date'}
                    </label>
                    <input
                      id="jrn-date"
                      type="date"
                      value={journalDate}
                      onChange={(e) => setJournalDate(e.target.value)}
                      className="w-full sl-input min-h-[50px] px-4 py-2 text-[15.5px] tabular-nums text-[#2B211D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="jrn-folder" className="block text-[14px] font-bold text-[#2B211D]">
                      {isSw ? 'Folda / Lebo (hiari)' : 'Folder / Tag (optional)'}
                    </label>
                    <select
                      id="jrn-folder"
                      value={journalFolder}
                      onChange={(e) => setJournalFolder(e.target.value as JournalFolder | '')}
                      className="w-full sl-input min-h-[50px] px-4 py-2 text-[15.5px] text-[#2B211D]"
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
                    <label htmlFor="jrn-text" className="block text-[14px] font-bold text-[#2B211D]">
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
                    className="w-full sl-input p-4 text-[15.5px] text-[#2B211D] leading-[1.5]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!journalText.trim()}
                  className="min-h-[50px] px-6 py-2.5 rounded-full disabled:opacity-45 bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[15.5px] font-bold inline-flex items-center gap-2"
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
                    className={`min-h-[42px] px-4 py-1.5 rounded-full border text-[14px] font-bold ${
                      folderFilter === 'all'
                        ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                        : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] hover:bg-[#F1DFD5]'
                    }`}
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
                        className={`min-h-[42px] px-4 py-1.5 rounded-full border text-[14px] font-bold inline-flex items-center gap-1.5 ${
                          active
                            ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                            : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D] hover:bg-[#F1DFD5]'
                        }`}
                      >
                        <Folder className="w-3.5 h-3.5" />
                        <span>{isSw ? f.sw : f.en}</span>
                      </button>
                    );
                  })}
                </div>

                {filteredJournal.length === 0 ? (
                  <div className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-8 text-center space-y-3">
                    <CalmEmptyIllustration />
                    <p className="text-[15.5px] text-[#6B5A52]">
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
                        className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-5 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 text-[14px]">
                            <span className="font-bold text-[#2B211D] tabular-nums">
                              {item.date} · {item.createdAt}
                            </span>
                            {item.folder && (
                              <span className="px-3 py-0.5 rounded-full text-[12.5px] font-bold bg-[#F1DFD5] text-[#7A3824]">
                                {folderName(item.folder)}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteJournalEntry(item.id)}
                            aria-label={isSw ? 'Futa kumbukumbu' : 'Delete entry'}
                            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#7A3824] hover:bg-[#F1DFD5]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-[15.5px] text-[#2B211D] whitespace-pre-wrap leading-[1.5]">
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
        <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-8 text-center space-y-4">
          <CalmEmptyIllustration />
          <h2 className="text-[20px] font-semibold text-[#2B211D] font-display">
            {isSw ? 'Ufuatiliaji umezimwa' : 'Tracking is turned off'}
          </h2>
          <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
            {isSw
              ? 'Kumbukumbu zilizopo hazitaongezwa na vikumbusho vyote vimezimwa.'
              : 'No new logs or cycle estimates will appear until you turn tracking back on.'}
          </p>
        </section>
      ) : (
        <>
          {!lossState.recorded && (
            <section className="rounded-[22px] border border-[#E6D8CC] bg-[#F1DFD5] p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-[12px] bg-[#FFFCF8] text-[#9A4A32] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[15.5px] font-bold text-[#2B211D]">
                    {isSw
                      ? 'Mzunguko unaofuata unakadiriwa: Siku 14 zijazo'
                      : 'Next period window: ~14 days away'}
                  </p>
                  <p className="text-[13.5px] font-bold text-[#9A4A32]">
                    {isSw ? 'Makadirio – si njia ya uzazi wa mpango' : 'Estimate – not contraception'}
                  </p>
                </div>
              </div>
              <BotanicalAccent className="w-10 h-10 shrink-0 hidden sm:block" />
            </section>
          )}

          {/* Circular Wellbeing Rings + 30-day SVG Chart */}
          <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[19px] font-semibold text-[#2B211D] font-display">
                {isSw ? 'Mwenendo wa hisia na maumivu (Siku 30)' : '30-day mood & pain trend'}
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-full border border-[#E6D8CC] p-1 bg-[#F7F1EA]">
                  <button
                    type="button"
                    onClick={() => setChartMode('3d')}
                    className={`min-h-[38px] px-3.5 py-1 rounded-full text-[13px] font-bold ${
                      chartMode === '3d'
                        ? 'bg-[#9A4A32] text-white'
                        : 'bg-transparent text-[#2B211D]'
                    }`}
                  >
                    {isSw ? 'Mandhari ya 3D' : '3D Landscape'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartMode('2d')}
                    className={`min-h-[38px] px-3.5 py-1 rounded-full text-[13px] font-bold ${
                      chartMode === '2d'
                        ? 'bg-[#9A4A32] text-white'
                        : 'bg-transparent text-[#2B211D]'
                    }`}
                  >
                    {isSw ? 'Chati ya 2D' : '2D Chart'}
                  </button>
                </div>

                <div className="flex items-center gap-4 text-[13.5px] text-[#6B5A52]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-1 rounded-full inline-block bg-[#7A3824]" />
                    {isSw ? 'Maumivu (0–10)' : 'Pain (0–10)'}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-1 rounded-full inline-block bg-[#9A4A32]" />
                    {isSw ? 'Hisia (1–5)' : 'Mood (1–5)'}
                  </span>
                </div>
              </div>
            </div>

            {chartData.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-[18px] border border-[#E6D8CC] bg-[#F7F1EA] p-4 flex items-center gap-4">
                  <CircleProgressRing
                    progress={avgMood / 5}
                    size={54}
                    label={`${avgMood.toFixed(1)}`}
                  />
                  <div>
                    <p className="text-[14.5px] font-bold text-[#2B211D]">
                      {isSw ? 'Wastani wa hisia' : 'Average mood'}
                    </p>
                    <p className="text-[14px] text-[#6B5A52]">
                      {isSw ? `Siku ${chartData.length} zilizorekodiwa` : `${chartData.length} logged days (out of 5)`}
                    </p>
                  </div>
                </div>

                <div className="rounded-[18px] border border-[#E6D8CC] bg-[#F7F1EA] p-4 flex items-center gap-4">
                  <CircleProgressRing
                    progress={avgEnergy / 5}
                    size={54}
                    label={`${avgEnergy.toFixed(1)}`}
                  />
                  <div>
                    <p className="text-[14.5px] font-bold text-[#2B211D]">
                      {isSw ? 'Wastani wa nguvu' : 'Average energy'}
                    </p>
                    <p className="text-[14px] text-[#6B5A52]">
                      {isSw ? 'Kiwango cha ustawi (1–5)' : 'Daily energy balance (out of 5)'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {chartData.length === 0 ? (
              <div className="py-6 text-center space-y-3">
                <CalmEmptyIllustration />
                <p className="text-[15.5px] text-[#6B5A52]">
                  {isSw ? 'Hakuna data iliyohifadhiwa bado.' : 'No entries logged yet.'}
                </p>
              </div>
            ) : chartMode === '3d' ? (
              <ThreeMoodLandscape language={language} theme={theme} entries={chartData} />
            ) : (
              <div className="overflow-x-auto rounded-[18px] bg-[#F7F1EA] p-3 border border-[#E6D8CC]">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-40 min-w-[320px]"
                  role="img"
                  aria-label="30-day pain and mood chart"
                >
                  <line x1={padX} y1={padY} x2={chartW - padX} y2={padY} stroke="#E6D8CC" />
                  <line x1={padX} y1={chartH / 2} x2={chartW - padX} y2={chartH / 2} stroke="#E6D8CC" />
                  <line x1={padX} y1={chartH - padY} x2={chartW - padX} y2={chartH - padY} stroke="#E6D8CC" />
                  {chartData.length > 1 && (
                    <>
                      <polyline
                        fill="none"
                        stroke="#7A3824"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={pointsPain}
                      />
                      <polyline
                        fill="none"
                        stroke="#9A4A32"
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
            className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 sm:p-7 space-y-5"
          >
            <h2 className="text-[20px] font-semibold text-[#2B211D] font-display">
              {isSw ? 'Ongeza kumbukumbu ya siku' : 'Log a day'}
            </h2>

            {savedNotice && (
              <div className="p-3.5 rounded-[16px] border border-[#9A4A32] bg-[#F1DFD5] text-[14.5px] font-bold text-[#2B211D]">
                {isSw ? 'Kumbukumbu imehifadhiwa.' : 'Entry saved for this date.'}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="tr-date" className="block text-[14px] font-bold text-[#2B211D]">
                  {isSw ? 'Tarehe' : 'Date'}
                </label>
                <input
                  id="tr-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full sl-input min-h-[50px] px-4 py-2.5 text-[15.5px] text-[#2B211D] tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="tr-bleed" className="block text-[14px] font-bold text-[#2B211D]">
                  {isSw ? 'Kiwango cha damu' : 'Bleeding'}
                </label>
                <select
                  id="tr-bleed"
                  value={bleeding}
                  onChange={(e) => setBleeding(e.target.value as TrackerEntry['bleeding'])}
                  className="w-full sl-input min-h-[50px] px-4 py-2.5 text-[15.5px] text-[#2B211D]"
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
                <div className="flex justify-between text-[14px] font-bold mb-1 text-[#2B211D]">
                  <span>{isSw ? 'Hisia (1–5)' : 'Mood (1–5)'}</span>
                  <span className="tabular-nums text-[#9A4A32]">{mood}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={mood}
                  onChange={(e) => setMood(Number(e.target.value))}
                  className="w-full accent-[#9A4A32] h-9"
                />
              </div>

              <div>
                <div className="flex justify-between text-[14px] font-bold mb-1 text-[#2B211D]">
                  <span>{isSw ? 'Maumivu (0–10)' : 'Pain (0–10)'}</span>
                  <span className="tabular-nums text-[#7A3824]">{pain}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={pain}
                  onChange={(e) => setPain(Number(e.target.value))}
                  className="w-full accent-[#7A3824] h-9"
                />
              </div>

              <div>
                <div className="flex justify-between text-[14px] font-bold mb-1 text-[#2B211D]">
                  <span>{isSw ? 'Nguvu (1–5)' : 'Energy (1–5)'}</span>
                  <span className="tabular-nums text-[#9A4A32]">{energy}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={energy}
                  onChange={(e) => setEnergy(Number(e.target.value))}
                  className="w-full accent-[#9A4A32] h-9"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-2">
                <label htmlFor="tr-sleep" className="block text-[14px] font-bold text-[#2B211D]">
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
                  className="w-full sl-input min-h-[50px] px-4 py-2.5 text-[15.5px] text-[#2B211D] tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="tr-cday" className="block text-[14px] font-bold text-[#2B211D]">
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
                  className="w-full sl-input min-h-[50px] px-4 py-2.5 text-[15.5px] text-[#2B211D] tabular-nums"
                />
              </div>
            </div>

            <label
              className={`flex items-center gap-3 min-h-[50px] px-4 rounded-[16px] border cursor-pointer text-[15.5px] text-[#2B211D] transition-colors ${
                hotFlushes ? 'bg-[#F1DFD5] border-[#9A4A32]' : 'bg-[#F7F1EA] border-[#E6D8CC]'
              }`}
            >
              <input
                type="checkbox"
                checked={hotFlushes}
                onChange={(e) => setHotFlushes(e.target.checked)}
                className="w-5 h-5 rounded-[7px] accent-[#9A4A32]"
              />
              <span>{isSw ? 'Nilipata joto la ghafla leo' : 'Experienced hot flushes today'}</span>
            </label>

            <button
              type="submit"
              className="min-h-[50px] px-7 py-3 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[15.5px] font-bold"
            >
              {isSw ? 'Hifadhi kumbukumbu ya leo' : 'Save entry'}
            </button>
          </form>

          {/* Export & Delete Controls */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportMockPdf}
              className="min-h-[46px] px-5 py-2.5 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent hover:bg-[#F1DFD5] text-[#7A3824] text-[14px] font-bold flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>{isSw ? 'Toa muhtasari (Siku 30)' : 'Export summary (30 days)'}</span>
            </button>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="min-h-[46px] px-5 py-2.5 rounded-full border border-[#2B211D] bg-[#FFFCF8] hover:bg-[#F1DFD5] text-[#2B211D] text-[14px] font-bold flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4 text-[#9A4A32]" />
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
                  className="min-h-[46px] px-5 py-2 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-[14px] font-bold"
                >
                  {isSw ? 'Thibitisha kufuta' : 'Confirm delete all'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="min-h-[46px] px-4 py-2 rounded-full border border-[#E6D8CC] text-[14px] font-bold text-[#2B211D] bg-[#FFFCF8] hover:bg-[#F1DFD5]"
                >
                  {isSw ? 'Ghairi' : 'Cancel'}
                </button>
              </div>
            )}
          </div>

          {exportPreview && (
            <pre className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-5 text-[14px] text-[#2B211D] overflow-x-auto whitespace-pre-wrap leading-[1.5]">
              {exportPreview}
            </pre>
          )}
        </>
      )}
    </div>
  );
};
