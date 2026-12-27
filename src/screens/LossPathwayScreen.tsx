import React, { useState } from 'react';
import {
  AlertTriangle,
  BookHeart,
  Heart,
  HeartHandshake,
  Lock,
  Phone,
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
import { SAUTILUME_PHOTOS } from '../config/photos';
import {
  BotanicalAccent,
  CalmEmptyIllustration,
  CurvedDivider,
} from '../components/Illustrations';
import { SafePhoto } from '../components/SautiLumeBrand';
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

  const mutedCardStyle: React.CSSProperties = {
    backgroundColor: '#FFFCF8',
    borderColor: LOSS_MOOD_PALETTE.border,
  };

  const WarningSignsBanner = (
    <div className="rounded-[22px] border-[1.5px] border-[#2B211D] bg-[#F1DFD5] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#2B211D] shrink-0 mt-0.5" />
        <div className="text-[15px] text-[#2B211D] leading-[1.5]">
          <span className="font-bold">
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
        className="min-h-[44px] px-5 py-2 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-sm font-bold shrink-0 inline-flex items-center justify-center gap-1.5"
      >
        <Phone className="w-4 h-4 text-[#E2B04A]" />
        <span>{t.common.getHelpNow}</span>
      </button>
    </div>
  );

  if (!lossState.recorded && !entryDeclined) {
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        {WarningSignsBanner}
        <div className="rounded-[22px] border p-5 sm:p-8 space-y-5" style={mutedCardStyle}>
          <SafePhoto
            src={SAUTILUME_PHOTOS.healing}
            alt={
              isSw
                ? 'Mwanamke wa Kenya akiwa na kikombe cha chai karibu na mwanga tulivu'
                : 'A Kenyan woman resting calmly with warm tea in soft light'
            }
            className="w-full h-56 sm:h-64"
            roundedClass="rounded-[22px]"
            imgClassName="object-cover object-center"
          />

          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-[12px] bg-[#F1EDE8] text-[#534766] flex items-center justify-center">
              <Heart className="w-5 h-5 stroke-[1.75]" />
            </div>
            <BotanicalAccent muted className="w-12 h-12" />
          </div>

          <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
            {isSw ? (
              <>
                Msaada baada ya <em className="italic text-[#534766]">kupoteza mimba</em>
              </>
            ) : (
              <>
                Support after a <em className="italic text-[#534766]">loss</em>
              </>
            )}
          </h1>
          <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">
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
              className="flex-1 min-h-[48px] px-6 py-3 rounded-full bg-[#534766] hover:bg-[#413752] text-white text-[15.5px] font-bold"
            >
              {isSw ? 'Ndiyo, nionyeshe msaada wa kupoteza mimba' : 'Yes, enter loss support space'}
            </button>
            <button
              type="button"
              onClick={() => setEntryDeclined(true)}
              className="min-h-[48px] px-6 py-3 rounded-full border-[1.5px] border-[#534766] bg-transparent text-[#534766] hover:bg-[#F1EDE8] text-[15.5px] font-bold"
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
      <div className="max-w-2xl mx-auto space-y-5">
        {WarningSignsBanner}
        <div className="rounded-[22px] border p-7 space-y-5" style={mutedCardStyle}>
          <CalmEmptyIllustration muted />
          <p className="text-[15.5px] text-[#2B211D] leading-[1.5] text-center">
            {isSw
              ? 'Nafasi hii iko hapa wakati wowote utakapohitaji.'
              : 'This space is always here whenever you want it.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#534766] text-white text-[15px] font-bold"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => setEntryDeclined(false)}
              className="min-h-[48px] px-6 py-2.5 rounded-full border-[1.5px] border-[#534766] bg-transparent text-[#534766] text-[15px] font-bold"
            >
              {isSw ? 'Fungua nafasi ya kupoteza' : 'Open loss support'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {WarningSignsBanner}

      <div className="rounded-[22px] border p-5 sm:p-7 space-y-4" style={mutedCardStyle}>
        <SafePhoto
          src={SAUTILUME_PHOTOS.healing}
          alt={
            isSw
              ? 'Mwanamke wa Kenya akiwa na kikombe cha chai karibu na mwanga tulivu'
              : 'A Kenyan woman resting calmly with warm tea in soft light'
          }
          className="w-full h-52 sm:h-60"
          roundedClass="rounded-[20px]"
          imgClassName="object-cover object-center"
        />
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
              {t.nav.lossPathway}
            </h1>
            <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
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
      <section className="rounded-[22px] border p-5 sm:p-7 space-y-5" style={mutedCardStyle}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
              {isSw ? 'Aina ya kupoteza (hiari)' : 'Type of loss (optional — skip anytime)'}
            </h2>
            {lossState.lossType && (
              <button
                type="button"
                onClick={() => handleRecordLoss({ lossType: undefined })}
                className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-3"
              >
                {t.common.skip}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {LOSS_TYPES.map((lt) => {
              const active = lossState.lossType === lt.id;
              return (
                <button
                  key={lt.id}
                  type="button"
                  onClick={() => handleRecordLoss({ lossType: lt.id })}
                  className={`min-h-[44px] px-4 py-1.5 rounded-full text-sm font-bold border ${
                    active
                      ? 'bg-[#534766] border-[#534766] text-white'
                      : 'bg-[#FFFCF8] border-[#E0D8D2] text-[#2B211D]'
                  }`}
                >
                  {isSw ? lt.sw : lt.en}
                </button>
              );
            })}
          </div>
        </div>

        <CurvedDivider muted />

        <div className="space-y-3">
          <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
            {isSw ? 'Hatua uliyopo sasa (hiari)' : 'Where you are right now (optional)'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {LOSS_STAGES.map((st) => {
              const active = lossState.stage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleRecordLoss({ stage: st.id })}
                  className={`min-h-[44px] px-4 py-1.5 rounded-full text-sm font-bold border ${
                    active
                      ? 'bg-[#EAF0EC] border-[#8FA89A] text-[#2B211D]'
                      : 'bg-[#FFFCF8] border-[#E0D8D2] text-[#2B211D]'
                  }`}
                >
                  {isSw ? st.sw : st.en}
                </button>
              );
            })}
          </div>
        </div>

        <CurvedDivider muted />

        <div className="space-y-3">
          <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
            {isSw
              ? 'Ungependa tufanye nini na tarehe ya kujifungua iliyotarajiwa'
              : 'What would you like to do with the due date'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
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
                  className={`min-h-[48px] px-4 py-2.5 rounded-full border text-sm font-bold text-center ${
                    active
                      ? 'bg-[#534766] border-[#534766] text-white'
                      : 'bg-[#FFFCF8] border-[#E0D8D2] text-[#2B211D]'
                  }`}
                >
                  {isSw ? opt.sw : opt.en}
                </button>
              );
            })}
          </div>

          {(lossState.dueDateChoice === 'keep_private' ||
            lossState.dueDateChoice === 'gentle_reminder') && (
            <div className="max-w-xs space-y-1.5 pt-1">
              <label htmlFor="loss-due-date" className="block text-sm font-bold text-[#6B5A52]">
                {isSw ? 'Tarehe (kwa faragha yako)' : 'Date (kept private for you)'}
              </label>
              <input
                id="loss-due-date"
                type="date"
                value={lossState.dueDateValue ?? ''}
                onChange={(e) => handleRecordLoss({ dueDateValue: e.target.value })}
                className="w-full min-h-[50px] px-4 py-2 rounded-[14px] border border-[#E0D8D2] bg-[#FFFCF8] text-[15.5px] tabular-nums text-[#2B211D]"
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
          className="min-h-[68px] p-5 rounded-[22px] border border-[#8FA89A] bg-[#EAF0EC] text-left space-y-1"
        >
          <p className="text-[15.5px] font-bold text-[#2B211D]">
            {isSw ? 'Mwongozo wa kupona' : 'Recovery guidance'}
          </p>
          <p className="text-sm text-[#6B5A52]">
            {isSw ? 'Kupona kimwili na kihisia' : 'Physical and emotional care'}
          </p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('care')}
          className="min-h-[68px] p-5 rounded-[22px] border text-left space-y-1"
          style={mutedCardStyle}
        >
          <p className="text-[15.5px] font-bold text-[#2B211D] flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-[#534766]" />
            <span>{isSw ? 'Pata mshauri' : 'Bereavement counselling'}</span>
          </p>
          <p className="text-sm text-[#6B5A52]">
            {isSw ? 'Washauri walioidhinishwa' : 'Accredited counsellors'}
          </p>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('circles')}
          className="min-h-[68px] p-5 rounded-[22px] border border-[#8FA89A] bg-[#EAF0EC] text-left space-y-1"
        >
          <p className="text-[15.5px] font-bold text-[#2B211D] flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#534766]" />
            <span>{isSw ? 'Mduara wa kupoteza mimba' : 'Loss support circle'}</span>
          </p>
          <p className="text-sm text-[#6B5A52]">
            {isSw ? 'Hakuna picha za watoto' : 'Protected peer group'}
          </p>
        </button>
      </div>

      {/* Private remembrance space */}
      <section className="rounded-[22px] border p-5 sm:p-7 space-y-5" style={mutedCardStyle}>
        <div className="flex items-center gap-2.5">
          <BookHeart className="w-5 h-5 text-[#534766]" />
          <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
            {isSw ? 'Nafasi ya siri ya kumbukumbu' : 'Private remembrance space'}
          </h2>
        </div>

        <form
          onSubmit={handleAddNote}
          className="space-y-4 rounded-[18px] p-4 sm:p-5 border border-[#E0D8D2] bg-[#F7F1EA]"
        >
          <input
            type="text"
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
            placeholder={
              isSw ? 'Kichwa cha barua au kumbukumbu (hiari)' : 'Title of note or letter (optional)'
            }
            className="w-full min-h-[50px] px-4 py-2 rounded-[14px] border border-[#E0D8D2] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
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
              className="w-full p-4 rounded-[14px] border border-[#E0D8D2] bg-[#FFFCF8] text-[15.5px] text-[#2B211D] leading-[1.5]"
            />
            <VoiceInputButton
              language={language}
              onTranscript={(spoken) =>
                setNoteBody((prev) => (prev ? `${prev} ${spoken}` : spoken))
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setNoteVis('private')}
              className={`min-h-[44px] px-4 py-1.5 rounded-full border text-sm font-bold flex items-center gap-1.5 ${
                noteVis === 'private'
                  ? 'bg-[#534766] border-[#534766] text-white'
                  : 'bg-[#FFFCF8] border-[#E0D8D2] text-[#2B211D]'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isSw ? 'Siri (mimi pekee)' : 'Private (only me)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setNoteVis('shared')}
              className={`min-h-[44px] px-4 py-1.5 rounded-full border text-sm font-bold flex items-center gap-1.5 ${
                noteVis === 'shared'
                  ? 'bg-[#EAF0EC] border-[#8FA89A] text-[#2B211D]'
                  : 'bg-[#FFFCF8] border-[#E0D8D2] text-[#2B211D]'
              }`}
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
              className="w-full min-h-[50px] px-4 py-2 rounded-[14px] border border-[#E0D8D2] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
            />
          )}

          <button
            type="submit"
            disabled={!noteBody.trim()}
            className="min-h-[48px] px-6 py-2.5 rounded-full bg-[#534766] hover:bg-[#413752] disabled:opacity-45 text-white text-[15.5px] font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{isSw ? 'Hifadhi kumbukumbu' : 'Save note'}</span>
          </button>
        </form>

        <div className="space-y-3">
          {lossState.remembranceNotes.map((note) => (
            <div
              key={note.id}
              className="p-4 sm:p-5 rounded-[18px] border border-[#E0D8D2] bg-[#F7F1EA] space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[15.5px] font-bold text-[#2B211D]">{note.title}</p>
                <span className="text-sm text-[#6B5A52] tabular-nums">
                  {note.visibility === 'private'
                    ? isSw
                      ? 'Siri'
                      : 'Private'
                    : `${isSw ? 'Imeshirikiwa na' : 'Shared with'} ${note.sharedWithName}`}{' '}
                  · {note.createdAt}
                </span>
              </div>
              <p className="text-[15.5px] text-[#2B211D] whitespace-pre-wrap leading-[1.5]">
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
