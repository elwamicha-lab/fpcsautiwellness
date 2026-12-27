import React, { useState } from 'react';
import {
  AlertTriangle,
  BookHeart,
  Heart,
  HeartHandshake,
  Lock,
  Plus,
  Share2,
  Users,
} from 'lucide-react';
import {
  DueDateChoice,
  Language,
  LossPathwayState,
  LossStage,
  LossType,
  RemembranceNote,
  ScreenId,
} from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { LOSS_MOOD_PALETTE } from '../config/theme';
import {
  BotanicalAccent,
  CalmEmptyIllustration,
  CurvedDivider,
} from '../components/Illustrations';
import { ThreeBreathingOrb } from '../components/ThreeBreathingOrb';
import { ReadAloudButton, VoiceInputButton } from '../components/AccessibilityControls';

interface LossPathwayScreenProps {
  language: Language;
  lossState: LossPathwayState;
  onUpdateLossState: (next: LossPathwayState) => void;
  onNavigate: (screen: ScreenId, articleId?: string) => void;
  onGetHelpNow: () => void;
}

const LOSS_TYPES: { id: LossType; en: string; sw: string }[] = [
  { id: 'early_miscarriage', en: 'Early miscarriage', sw: 'Kuharibika kwa mimba mapema' },
  { id: 'late_miscarriage', en: 'Late miscarriage', sw: 'Kuharibika kwa mimba baadaye' },
  { id: 'recurrent_miscarriage', en: 'Recurrent miscarriage', sw: 'Kuharibika kwa mimba mara kwa mara' },
  { id: 'chemical', en: 'Chemical pregnancy', sw: 'Mimba ya mapema sana (chemical)' },
  { id: 'ectopic', en: 'Ectopic pregnancy', sw: 'Mimba nje ya kizazi (ectopic)' },
  { id: 'molar', en: 'Molar pregnancy', sw: 'Mimba ya molar' },
  { id: 'stillbirth', en: 'Stillbirth', sw: 'Kujifungua mtoto aliyefariki' },
  { id: 'medical_termination', en: 'Termination for medical reasons', sw: 'Kusitisha mimba kwa sababu za kiafya' },
  { id: 'neonatal_loss', en: 'Neonatal loss', sw: 'Kupoteza mtoto mchanga' },
  { id: 'not_sure', en: 'Not sure', sw: 'Sina uhakika' },
  { id: 'prefer_not_to_say', en: 'Prefer not to say', sw: 'Napendelea kutosema' },
];

const LOSS_STAGES: { id: LossStage; en: string; sw: string }[] = [
  { id: 'recovering', en: 'Recovering physically', sw: 'Kupona kimwili' },
  { id: 'grieving', en: 'Grieving', sw: 'Kuomboleza' },
  { id: 'seeking_counselling', en: 'Seeking counselling', sw: 'Kutafuta ushauri' },
  { id: 'trying_again', en: 'Thinking about trying again', sw: 'Kufikiria kujaribu tena' },
  { id: 'pregnant_again', en: 'Pregnant again after loss', sw: 'Mjamzito tena baada ya kupoteza' },
];

export const LossPathwayScreen: React.FC<LossPathwayScreenProps> = ({
  language,
  lossState,
  onUpdateLossState,
  onNavigate,
  onGetHelpNow,
}) => {
  const [entryDeclined, setEntryDeclined] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [noteVis, setNoteVis] = useState<'private' | 'shared'>('private');
  const [sharedPerson, setSharedPerson] = useState('');

  const isSw = language === 'sw';
  const t = TRANSLATIONS[language];

  const handleRecordLoss = (updates: Partial<LossPathwayState>) => {
    onUpdateLossState({
      ...lossState,
      recorded: true,
      ...updates,
    });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;
    const newNote: RemembranceNote = {
      id: `rem-${Date.now()}`,
      title: noteTitle.trim() || (isSw ? 'Barua ya kumbukumbu' : 'Remembrance note'),
      content: noteBody.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      visibility: noteVis,
      sharedWithName: noteVis === 'shared' ? sharedPerson.trim() || 'Invited person' : undefined,
    };
    handleRecordLoss({
      remembranceNotes: [newNote, ...lossState.remembranceNotes],
    });
    setNoteTitle('');
    setNoteBody('');
    setSharedPerson('');
  };

  // Muted palette strictly for Pregnancy Loss Pathway (lavender-grey #B8AFC4, sage #8FA89A, cream #FBF6F1 — no terracotta)
  const mutedCardStyle: React.CSSProperties = {
    backgroundColor: LOSS_MOOD_PALETTE.surface,
    borderColor: LOSS_MOOD_PALETTE.border,
    boxShadow: '0 2px 12px rgba(58, 42, 51, 0.04)',
  };

  // High-contrast warning signs kept clearly visible on every view of the loss pathway
  const WarningSignsBanner = (
    <div
      className="rounded-3xl border-2 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      style={{ backgroundColor: '#FBF6F1', borderColor: '#B3261E' }}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#B3261E] shrink-0 mt-0.5" />
        <div className="text-base text-[#3A2A33] leading-relaxed">
          <span className="font-semibold text-[#B3261E]">
            {isSw ? 'Dalili za hatari baada ya kupoteza mimba:' : 'Recovery warning signs:'}
          </span>{' '}
          {isSw
            ? 'Homa, uchafu wenye harufu mbaya, maumivu makali ya tumbo au bega, au damu nyingi yenye kizunguzungu. Tafuta huduma mara moja.'
            : 'Fever, foul-smelling discharge, severe belly or shoulder pain, or heavy bleeding with dizziness. Seek urgent care immediately.'}
        </div>
      </div>
      <button
        type="button"
        onClick={onGetHelpNow}
        className="min-h-[44px] px-5 py-2 rounded-full bg-[#B3261E] text-[#FBF6F1] text-sm font-semibold shrink-0"
      >
        {t.common.getHelpNow}
      </button>
    </div>
  );

  if (!lossState.recorded && !entryDeclined) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        {WarningSignsBanner}
        <div className="rounded-3xl border p-7 sm:p-9 space-y-6" style={mutedCardStyle}>
          <div className="flex items-center justify-between">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#FBF6F1', color: LOSS_MOOD_PALETTE.primary }}
            >
              <Heart className="w-6 h-6" />
            </div>
            <BotanicalAccent muted className="w-14 h-14" />
          </div>

          <CalmEmptyIllustration muted className="w-40 h-28 mx-auto" />

          <h1
            className="text-2xl sm:text-3xl font-semibold"
            style={{ color: LOSS_MOOD_PALETTE.primary }}
          >
            {isSw
              ? 'Je, ungependa msaada baada ya kupoteza mimba?'
              : 'Would you like support after a loss?'}
          </h1>
          <p className="text-base text-[#3A2A33] leading-relaxed">
            {isSw
              ? 'Kila swali hapa linaweza kurukwa. Kupoteza mimba hakujawahi kuwa kosa lako. Ukirekodi hapa, tutaondoa mara moja maudhui yote ya ufuatiliaji wa ujauzito kwenye programu nzima.'
              : 'Every question here can be skipped. A pregnancy loss is never your fault. If you choose support here, all pregnancy-progress content and reminders are quietly removed across the entire app.'}
          </p>
          <ReadAloudButton
            language={language}
            text={
              isSw
                ? 'Kila swali hapa linaweza kurukwa. Kupoteza mimba hakujawahi kuwa kosa lako. Ukirekodi hapa, tutaondoa mara moja maudhui yote ya ufuatiliaji wa ujauzito kwenye programu nzima.'
                : 'Every question here can be skipped. A pregnancy loss is never your fault. If you choose support here, all pregnancy-progress content and reminders are quietly removed across the entire app.'
            }
          />

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleRecordLoss({})}
              className="flex-1 min-h-[50px] px-6 py-3 rounded-full text-[#FBF6F1] text-base font-semibold"
              style={{ backgroundColor: LOSS_MOOD_PALETTE.primary }}
            >
              {isSw ? 'Ndiyo, nionyeshe msaada wa kupoteza mimba' : 'Yes, enter loss support space'}
            </button>
            <button
              type="button"
              onClick={() => setEntryDeclined(true)}
              className="min-h-[50px] px-6 py-3 rounded-full border bg-[#FBF6F1] text-base font-semibold text-[#3A2A33]"
              style={{ borderColor: LOSS_MOOD_PALETTE.border }}
            >
              {isSw ? 'Si kwa sasa' : 'Not right now'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (entryDeclined && !lossState.recorded) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        {WarningSignsBanner}
        <div className="rounded-3xl border p-7 space-y-5" style={mutedCardStyle}>
          <CalmEmptyIllustration muted />
          <p className="text-base text-[#3A2A33] leading-relaxed text-center">
            {isSw
              ? 'Nafasi hii iko hapa wakati wowote utakapohitaji.'
              : 'This space is always here whenever you want it.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[46px] px-6 py-2.5 rounded-full text-[#FBF6F1] text-base font-semibold"
              style={{ backgroundColor: LOSS_MOOD_PALETTE.primary }}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => setEntryDeclined(false)}
              className="min-h-[46px] px-6 py-2.5 rounded-full border bg-[#FBF6F1] text-base font-semibold text-[#3A2A33]"
              style={{ borderColor: LOSS_MOOD_PALETTE.border }}
            >
              {isSw ? 'Fungua nafasi ya kupoteza' : 'Open loss support'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {WarningSignsBanner}

      <div className="rounded-3xl border p-6 sm:p-8 space-y-3" style={mutedCardStyle}>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h1
              className="text-2xl sm:text-3xl font-semibold"
              style={{ color: LOSS_MOOD_PALETTE.primary }}
            >
              {t.nav.lossPathway}
            </h1>
            <p className="text-base text-[#3A2A33] leading-relaxed">
              {isSw
                ? 'Maudhui yote ya ufuatiliaji wa ujauzito yameondolewa. Kila sehemu hapa ni ya hiari.'
                : 'All pregnancy-progress content and reminders have been removed across the app. Every field below is optional.'}
            </p>
            <div className="pt-1">
              <ReadAloudButton
                language={language}
                text={
                  isSw
                    ? 'Maudhui yote ya ufuatiliaji wa ujauzito yameondolewa. Kila sehemu hapa ni ya hiari. Dalili za hatari baada ya kupoteza mimba ni homa, uchafu wenye harufu mbaya, maumivu makali ya tumbo au bega, au damu nyingi yenye kizunguzungu.'
                    : 'All pregnancy-progress content and reminders have been removed across the app. Every field below is optional. Recovery warning signs include fever, foul-smelling discharge, severe belly or shoulder pain, or heavy bleeding with dizziness.'
                }
              />
            </div>
          </div>
          <BotanicalAccent muted className="w-12 h-12 shrink-0 hidden sm:block" />
        </div>
      </div>

      <ThreeBreathingOrb language={language} muted />

      {/* Type of loss & Stage (skippable) */}
      <section className="rounded-3xl border p-6 sm:p-8 space-y-6" style={mutedCardStyle}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#3A2A33]">
              {isSw ? 'Aina ya kupoteza (hiari)' : 'Type of loss (optional — skip anytime)'}
            </h2>
            {lossState.lossType && (
              <button
                type="button"
                onClick={() => handleRecordLoss({ lossType: undefined })}
                className="text-sm text-[#5B5263] hover:text-[#3A2A33] min-h-[40px] px-3"
              >
                {t.common.skip}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {LOSS_TYPES.map((lt) => {
              const active = lossState.lossType === lt.id;
              return (
                <button
                  key={lt.id}
                  type="button"
                  onClick={() => handleRecordLoss({ lossType: lt.id })}
                  className="min-h-[42px] px-4 py-1.5 rounded-full text-sm font-semibold border"
                  style={{
                    backgroundColor: active ? LOSS_MOOD_PALETTE.primary : '#FBF6F1',
                    borderColor: active ? LOSS_MOOD_PALETTE.primary : LOSS_MOOD_PALETTE.border,
                    color: active ? '#FBF6F1' : '#3A2A33',
                  }}
                >
                  {isSw ? lt.sw : lt.en}
                </button>
              );
            })}
          </div>
        </div>

        <CurvedDivider muted />

        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-[#3A2A33]">
            {isSw ? 'Hatua uliyopo sasa (hiari)' : 'Where you are right now (optional)'}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {LOSS_STAGES.map((st) => {
              const active = lossState.stage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleRecordLoss({ stage: st.id })}
                  className="min-h-[42px] px-4 py-1.5 rounded-full text-sm font-semibold border"
                  style={{
                    backgroundColor: active ? LOSS_MOOD_PALETTE.sage : '#FBF6F1',
                    borderColor: active ? LOSS_MOOD_PALETTE.sage : LOSS_MOOD_PALETTE.border,
                    color: '#3A2A33',
                  }}
                >
                  {isSw ? st.sw : st.en}
                </button>
              );
            })}
          </div>
        </div>

        <CurvedDivider muted />

        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-[#3A2A33]">
            {isSw
              ? 'Ungependa tufanye nini na tarehe ya kujifungua iliyotarajiwa'
              : 'What would you like to do with the due date'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(
              [
                { id: 'keep_private', en: 'Keep it privately', sw: 'Hifadhi kwa siri' },
                { id: 'gentle_reminder', en: 'Set a quiet reminder', sw: 'Weka ukumbusho wa siri' },
                { id: 'delete', en: 'Delete it completely', sw: 'Futa kabisa' },
              ] as { id: Exclude<DueDateChoice, null>; en: string; sw: string }[]
            ).map((opt) => {
              const active = lossState.dueDateChoice === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    handleRecordLoss({
                      dueDateChoice: opt.id,
                      dueDateValue: opt.id === 'delete' ? undefined : lossState.dueDateValue,
                    })
                  }
                  className="min-h-[48px] px-4 py-2.5 rounded-full border text-sm font-semibold text-center"
                  style={{
                    backgroundColor: active ? LOSS_MOOD_PALETTE.primary : '#FBF6F1',
                    borderColor: active ? LOSS_MOOD_PALETTE.primary : LOSS_MOOD_PALETTE.border,
                    color: active ? '#FBF6F1' : '#3A2A33',
                  }}
                >
                  {isSw ? opt.sw : opt.en}
                </button>
              );
            })}
          </div>

          {(lossState.dueDateChoice === 'keep_private' ||
            lossState.dueDateChoice === 'gentle_reminder') && (
            <div className="max-w-xs space-y-1.5 pt-1">
              <label htmlFor="loss-due-date" className="block text-sm text-[#5B5263]">
                {isSw ? 'Tarehe (kwa faragha yako)' : 'Date (kept private for you)'}
              </label>
              <input
                id="loss-due-date"
                type="date"
                value={lossState.dueDateValue ?? ''}
                onChange={(e) => handleRecordLoss({ dueDateValue: e.target.value })}
                className="w-full min-h-[46px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base tabular-nums text-[#3A2A33]"
                style={{ borderColor: LOSS_MOOD_PALETTE.border }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Links to counselling, recovery guides, and loss support circle */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('library', 'art-recovery-loss')}
          className="min-h-[64px] p-5 rounded-3xl border text-left space-y-1"
          style={{ backgroundColor: LOSS_MOOD_PALETTE.sageTint, borderColor: LOSS_MOOD_PALETTE.sage }}
        >
          <p className="text-base font-semibold text-[#3A2A33]">
            {isSw ? 'Mwongozo wa kupona' : 'Recovery guidance'}
          </p>
          <p className="text-sm text-[#5B5263]">
            {isSw ? 'Kupona kimwili na kihisia' : 'Physical and emotional care'}
          </p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('care')}
          className="min-h-[64px] p-5 rounded-3xl border text-left space-y-1"
          style={mutedCardStyle}
        >
          <p className="text-base font-semibold text-[#3A2A33] flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4" style={{ color: LOSS_MOOD_PALETTE.primary }} />
            <span>{isSw ? 'Pata mshauri' : 'Bereavement counselling'}</span>
          </p>
          <p className="text-sm text-[#5B5263]">
            {isSw ? 'Washauri walioidhinishwa' : 'Accredited counsellors'}
          </p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('circles')}
          className="min-h-[64px] p-5 rounded-3xl border text-left space-y-1"
          style={{ backgroundColor: LOSS_MOOD_PALETTE.sageTint, borderColor: LOSS_MOOD_PALETTE.sage }}
        >
          <p className="text-base font-semibold text-[#3A2A33] flex items-center gap-1.5">
            <Users className="w-4 h-4" style={{ color: LOSS_MOOD_PALETTE.primary }} />
            <span>{isSw ? 'Mduara wa kupoteza mimba' : 'Loss support circle'}</span>
          </p>
          <p className="text-sm text-[#5B5263]">
            {isSw ? 'Hakuna picha za watoto' : 'Protected peer group'}
          </p>
        </button>
      </div>

      {/* Private remembrance space */}
      <section className="rounded-3xl border p-6 sm:p-8 space-y-6" style={mutedCardStyle}>
        <div className="flex items-center gap-2.5">
          <BookHeart className="w-5 h-5" style={{ color: LOSS_MOOD_PALETTE.primary }} />
          <h2 className="text-xl font-semibold text-[#3A2A33]">
            {isSw ? 'Nafasi ya siri ya kumbukumbu' : 'Private remembrance space'}
          </h2>
        </div>

        <form
          onSubmit={handleAddNote}
          className="space-y-4 rounded-2xl p-5 border"
          style={{ backgroundColor: '#FBF6F1', borderColor: LOSS_MOOD_PALETTE.border }}
        >
          <input
            type="text"
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
            placeholder={
              isSw ? 'Kichwa cha barua au kumbukumbu (hiari)' : 'Title of note or letter (optional)'
            }
            className="w-full min-h-[46px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
            style={{ borderColor: LOSS_MOOD_PALETTE.border }}
          />
          <div className="space-y-2">
            <textarea
              rows={4}
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              placeholder={
                isSw
                  ? 'Andika barua, kumbukumbu, au hisia zako kwa nafasi yako mwenyewe...'
                  : 'Write a private note, letter, or memory in your own words...'
              }
              className="w-full p-4 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33] leading-relaxed"
              style={{ borderColor: LOSS_MOOD_PALETTE.border }}
            />
            <VoiceInputButton
              language={language}
              onTranscript={(spoken) =>
                setNoteBody((prev) => (prev ? `${prev} ${spoken}` : spoken))
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setNoteVis('private')}
              className="min-h-[42px] px-4 py-1.5 rounded-full border text-sm font-semibold flex items-center gap-1.5"
              style={{
                backgroundColor: noteVis === 'private' ? LOSS_MOOD_PALETTE.primary : '#FBF6F1',
                borderColor: LOSS_MOOD_PALETTE.border,
                color: noteVis === 'private' ? '#FBF6F1' : '#3A2A33',
              }}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isSw ? 'Siri (mimi pekee)' : 'Private (only me)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setNoteVis('shared')}
              className="min-h-[42px] px-4 py-1.5 rounded-full border text-sm font-semibold flex items-center gap-1.5"
              style={{
                backgroundColor: noteVis === 'shared' ? LOSS_MOOD_PALETTE.sage : '#FBF6F1',
                borderColor: LOSS_MOOD_PALETTE.border,
                color: '#3A2A33',
              }}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isSw ? 'Shiriki na mtu aliyealikwa' : 'Share with an invited person'}</span>
            </button>
          </div>

          {noteVis === 'shared' && (
            <input
              type="text"
              value={sharedPerson}
              onChange={(e) => setSharedPerson(e.target.value)}
              placeholder={
                isSw ? 'Jina la mtu aliyealikwa (mf. Dada au Mwenzi)' : 'Invited person name (e.g. Partner or Sister)'
              }
              className="w-full min-h-[46px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: LOSS_MOOD_PALETTE.border }}
            />
          )}

          <button
            type="submit"
            disabled={!noteBody.trim()}
            className="min-h-[46px] px-6 py-2.5 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold inline-flex items-center gap-1.5"
            style={{ backgroundColor: LOSS_MOOD_PALETTE.primary }}
          >
            <Plus className="w-4 h-4" />
            <span>{isSw ? 'Hifadhi kumbukumbu' : 'Save note'}</span>
          </button>
        </form>

        <div className="space-y-4">
          {lossState.remembranceNotes.map((note) => (
            <div
              key={note.id}
              className="p-5 rounded-2xl border space-y-2"
              style={{ backgroundColor: '#FBF6F1', borderColor: LOSS_MOOD_PALETTE.border }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-base font-semibold text-[#3A2A33]">{note.title}</p>
                <span className="text-sm text-[#5B5263] tabular-nums">
                  {note.visibility === 'private'
                    ? isSw
                      ? 'Siri'
                      : 'Private'
                    : `${isSw ? 'Imeshirikiwa na' : 'Shared with'} ${note.sharedWithName}`}{' '}
                  · {note.createdAt}
                </span>
              </div>
              <p className="text-base text-[#3A2A33] whitespace-pre-wrap leading-relaxed">
                {note.content}
              </p>
              <ReadAloudButton language={language} text={`${note.title}. ${note.content}`} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
