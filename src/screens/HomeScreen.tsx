import React, { useState } from 'react';
import {
  Activity,
  BookOpen,
  Box,
  Calendar,
  Compass,
  Eye,
  EyeOff,
  Heart,
  HeartHandshake,
  MessageCircle,
  MessageSquareHeart,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import {
  CareRequest,
  CircleId,
  HomeCardId,
  Language,
  LossPathwayState,
  ScreenId,
  UserProfile,
} from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { LIBRARY_ARTICLES } from '../data/articles';
import { SAUTILUME_PHOTOS } from '../config/photos';
import {
  BotanicalAccent,
  BreathingCircle,
  CurvedDivider,
} from '../components/Illustrations';
import { SafePhoto } from '../components/SautiLumeBrand';
import { ThreeCircleOfCareScene } from '../components/ThreeCircleOfCareScene';
import { ThreeBreathingOrb } from '../components/ThreeBreathingOrb';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface HomeScreenProps {
  language: Language;
  profile: UserProfile;
  lossState: LossPathwayState;
  hiddenCards: HomeCardId[];
  joinedCircles: CircleId[];
  careRequests: CareRequest[];
  onToggleHideCard: (cardId: HomeCardId) => void;
  onRestoreAllCards: () => void;
  onNavigate: (screen: ScreenId, articleId?: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  language,
  profile,
  lossState,
  hiddenCards,
  joinedCircles,
  careRequests,
  onToggleHideCard,
  onRestoreAllCards,
  onNavigate,
}) => {
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [view3D, setView3D] = useState(true);
  const t = TRANSLATIONS[language];
  const isSw = language === 'sw';

  const recommendedArticle = lossState.recorded
    ? LIBRARY_ARTICLES.find((a) => a.id === 'art-recovery-loss') ?? LIBRARY_ARTICLES[0]
    : LIBRARY_ARTICLES.find((a) => a.id === 'art-menstrual-pain') ?? LIBRARY_ARTICLES[0];

  const activeAppointment =
    careRequests.find((r) => r.status === 'accepted' || r.status === 'sent') ?? null;

  const isVisible = (id: HomeCardId) => !hiddenCards.includes(id);

  const cardClass = 'rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-4 sm:p-5';

  return (
    <div className="space-y-4">
      {/* Greeting Banner */}
      <section className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 sm:p-6 space-y-3">
        <p className="text-sm font-semibold text-[#6B5A52]">
          {profile.county}, {profile.country}
        </p>
        <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
          {t.home.greeting},{' '}
          <em className="italic text-[#9A4A32]">{profile.displayName}</em>
        </h1>
        <p className="text-[15.5px] text-[#6B5A52] max-w-xl leading-[1.5]">
          {t.home.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('symptoms')}
            className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[15px] font-bold flex items-center justify-center gap-2"
          >
            <Activity className="w-4 h-4 stroke-[2]" />
            <span>{t.nav.symptoms}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('companion')}
            className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-[15px] font-bold flex items-center justify-center gap-2"
          >
            <MessageSquareHeart className="w-4 h-4 stroke-[1.75]" />
            <span>{t.nav.companion}</span>
          </button>
          <button
            type="button"
            onClick={() => setView3D((v) => !v)}
            className="min-h-[44px] px-4 py-2 rounded-full border border-[#E6D8CC] bg-[#F7F1EA] text-[#2B211D] hover:border-[#9A4A32] text-sm font-bold flex items-center gap-2"
          >
            <Box className="w-4 h-4 text-[#9A4A32] stroke-[1.75]" />
            <span>
              {view3D
                ? isSw
                  ? 'Mandhari ya 3D'
                  : '3D Interactive'
                : isSw
                ? 'Mwonekano rahisi'
                : 'Simple 2D'}
            </span>
          </button>
        </div>
      </section>

      {/* Interactive 3D Circle of Care Sanctuary */}
      {view3D && (
        <ThreeCircleOfCareScene
          language={language}
          theme={profile.theme}
          lossRecorded={lossState.recorded}
          displayName={profile.displayName}
          onNavigate={onNavigate}
        />
      )}

      {/* Circle of Care Breathing Exercise (3D Orb when 3D view enabled, 2D fallback option) */}
      {view3D ? (
        <ThreeBreathingOrb language={language} muted={lossState.recorded} />
      ) : (
        <BreathingCircle language={language} muted={lossState.recorded} />
      )}

      <CurvedDivider />

      {/* Card Customizer Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-[15px] text-[#6B5A52]">
          {hiddenCards.length > 0 && (
            <span>
              {hiddenCards.length} {t.home.hiddenCardsCount}
            </span>
          )}
          {hiddenCards.length > 0 && (
            <button
              type="button"
              onClick={onRestoreAllCards}
              className="min-h-[44px] px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 border border-[#E6D8CC] bg-[#F1DFD5] text-[#2B211D]"
            >
              <Eye className="w-4 h-4 text-[#9A4A32]" />
              <span>{t.home.showAllCards}</span>
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setCustomizeOpen((v) => !v)}
          className="min-h-[44px] px-5 py-2 rounded-full border border-[#E6D8CC] bg-[#FFFCF8] text-[#2B211D] hover:border-[#9A4A32] text-sm font-bold flex items-center gap-1.5"
        >
          {customizeOpen ? (
            <Eye className="w-4 h-4 text-[#9A4A32]" />
          ) : (
            <EyeOff className="w-4 h-4 text-[#9A4A32]" />
          )}
          <span>{t.home.customizeCards}</span>
        </button>
      </div>

      {customizeOpen && (
        <div className="rounded-[22px] border border-[#E6D8CC] bg-[#F1DFD5] p-5 space-y-3">
          <p className="text-[15.5px] font-bold text-[#2B211D]">
            {isSw
              ? 'Chagua kadi unazotaka kuona kwenye ukurasa wako wa nyumbani'
              : 'Choose which cards stay visible on your dashboard'}
          </p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(t.home.cards) as HomeCardId[]).map((cid) => {
              const visible = isVisible(cid);
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => onToggleHideCard(cid)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold border ${
                    visible
                      ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                      : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D]'
                  }`}
                >
                  {visible ? '✓ ' : '+ '}
                  {t.home.cards[cid]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 7 Dashboard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isVisible('my_journey') && (
          <Tilt3DCard className={cardClass} maxTiltDeg={2}>
            <article className="h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                      <Compass className="w-[18px] h-[18px] stroke-[1.75]" />
                    </span>
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                      {t.home.cards.my_journey}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleHideCard('my_journey')}
                    className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-2"
                  >
                    {t.common.hide}
                  </button>
                </div>

                {lossState.recorded ? (
                  <div className="space-y-1.5">
                    <p className="text-[15.5px] text-[#2B211D] font-bold">
                      {isSw
                        ? 'Katika nafasi tulivu ya kupona baada ya kupoteza'
                        : 'Quiet recovery and remembrance space active'}
                    </p>
                    <p className="text-[15px] text-[#6B5A52] leading-[1.5]">
                      {isSw
                        ? 'Maudhui yote ya ufuatiliaji wa ujauzito yameondolewa. Hatua yako inaheshimiwa.'
                        : 'All pregnancy-progress content and reminders have been removed across the app.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-[15.5px] text-[#2B211D] font-bold">
                      {isSw
                        ? 'Kufuatilia mzunguko, dalili, na ustawi wako'
                        : 'Tracking cycles, symptoms, and daily wellbeing'}
                    </p>
                    <p className="text-[15px] text-[#6B5A52] leading-[1.5]">
                      {isSw
                        ? 'Nafasi yako inabaki kwa faragha kwenye kifaa hiki.'
                        : 'Your space stays private on this device. Visit the loss support pathway anytime if needed.'}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(lossState.recorded ? 'loss' : 'tracker')}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-sm font-bold text-white"
                >
                  {lossState.recorded
                    ? isSw
                      ? 'Fungua nafasi ya kupona'
                      : 'Open loss support'
                    : t.nav.tracker}
                </button>
                {!lossState.recorded && (
                  <button
                    type="button"
                    onClick={() => onNavigate('loss')}
                    className="min-h-[44px] px-4 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold"
                  >
                    {t.nav.lossPathway}
                  </button>
                )}
              </div>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('upcoming_appointment') && (
          <Tilt3DCard className={cardClass} maxTiltDeg={2}>
            <article className="h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                      <Calendar className="w-[18px] h-[18px] stroke-[1.75]" />
                    </span>
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                      {t.home.cards.upcoming_appointment}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleHideCard('upcoming_appointment')}
                    className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-2"
                  >
                    {t.common.hide}
                  </button>
                </div>
                {activeAppointment ? (
                  <div className="space-y-1">
                    <p className="text-[15.5px] font-bold text-[#2B211D]">
                      {activeAppointment.providerName}
                    </p>
                    <p className="text-[15px] text-[#6B5A52]">
                      {activeAppointment.preferredTime} ·{' '}
                      {activeAppointment.status === 'accepted'
                        ? isSw
                          ? 'Imekubaliwa'
                          : 'Accepted'
                        : isSw
                        ? 'Imetumwa'
                        : 'Request sent'}
                    </p>
                  </div>
                ) : (
                  <p className="text-[15px] text-[#6B5A52] leading-[1.5]">
                    {isSw
                      ? 'Huna miadi iliyopangwa bado. Tafuta kliniki au mshauri katika kaunti yako.'
                      : 'No appointments booked yet. Browse verified clinics, midwives, and counsellors.'}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('care')}
                className="w-fit min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold inline-flex items-center gap-2"
              >
                <Stethoscope className="w-4 h-4 stroke-[1.75]" />
                <span>{t.nav.findCare}</span>
              </button>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('recommended_reading') && (
          <Tilt3DCard className={cardClass} maxTiltDeg={2}>
            <article className="h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <SafePhoto
                  src={SAUTILUME_PHOTOS.relax}
                  alt={isSw ? 'Sehemu ya kusoma makala za afya' : 'Health reading corner panel'}
                  className="w-full h-24"
                  roundedClass="rounded-[16px]"
                />
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                      <BookOpen className="w-[18px] h-[18px] stroke-[1.75]" />
                    </span>
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                      {t.home.cards.recommended_reading}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleHideCard('recommended_reading')}
                    className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-2"
                  >
                    {t.common.hide}
                  </button>
                </div>
                <p className="text-[15.5px] font-bold text-[#2B211D]">
                  {isSw ? recommendedArticle.titleSw : recommendedArticle.titleEn}
                </p>
                <p className="text-sm text-[#6B5A52]">
                  {recommendedArticle.clinicalReviewer} · {recommendedArticle.readMinutes} min
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('library', recommendedArticle.id)}
                className="w-fit min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold"
              >
                {isSw ? 'Soma makala' : 'Read article'}
              </button>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('my_circles') && (
          <Tilt3DCard className={cardClass} maxTiltDeg={2}>
            <article className="h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <SafePhoto
                  src={SAUTILUME_PHOTOS.friends}
                  alt={
                    isSw
                      ? 'Wanawake wa Kenya wakizungumza kwa utulivu katika duara la msaada'
                      : 'Kenyan women speaking warmly together in a support circle'
                  }
                  className="w-full h-32"
                  roundedClass="rounded-[16px]"
                  imgClassName="object-cover object-top"
                />
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                      <Users className="w-[18px] h-[18px] stroke-[1.75]" />
                    </span>
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                      {t.home.cards.my_circles}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleHideCard('my_circles')}
                    className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-2"
                  >
                    {t.common.hide}
                  </button>
                </div>
                <p className="text-[15px] text-[#6B5A52] leading-[1.5]">
                  {joinedCircles.length > 0
                    ? isSw
                      ? `Umejiunga na miduara ${joinedCircles.length}. Nafasi salama zilizosimamiwa.`
                      : `Joined ${joinedCircles.length} moderated peer circle(s). No screenshots or forwarding.`
                    : isSw
                    ? 'Miduara minne ya rika yenye wawezeshaji: kupoteza mimba, PCOS, menopause, na baada ya kujifungua.'
                    : 'Four facilitated peer circles: Miscarriage and loss, PCOS, Menopause, and Postpartum.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('circles')}
                className="w-fit min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold"
              >
                {t.nav.circles}
              </button>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('new_messages') && (
          <Tilt3DCard className={cardClass} maxTiltDeg={2}>
            <article className="h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-[18px] h-[18px] stroke-[1.75]" />
                    </span>
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                      {t.home.cards.new_messages}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleHideCard('new_messages')}
                    className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-2"
                  >
                    {t.common.hide}
                  </button>
                </div>
                <p className="text-[15px] text-[#2B211D] leading-[1.5]">
                  {profile.discreetMode
                    ? isSw
                      ? 'Kikumbusho kipya cha maandishi'
                      : 'One new note reminder'
                    : isSw
                    ? 'Ujumbe wa heshima kutoka kwa rika (unahitaji idhini ya pande zote)'
                    : 'One peer invite waiting (direct messages require both people to opt in)'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('circles')}
                className="w-fit min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold"
              >
                {isSw ? 'Fungua miduara' : 'Open circles'}
              </button>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('available_support') && (
          <Tilt3DCard className={cardClass} maxTiltDeg={2}>
            <article className="h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <SafePhoto
                  src={SAUTILUME_PHOTOS.phone}
                  alt={isSw ? 'Sehemu ya kuomba simu ya msaada' : 'Talk to a person support panel'}
                  className="w-full h-24"
                  roundedClass="rounded-[16px]"
                />
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] text-[#9A4A32] flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-[18px] h-[18px] stroke-[1.75]" />
                    </span>
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                      {t.home.cards.available_support}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleHideCard('available_support')}
                    className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-2"
                  >
                    {t.common.hide}
                  </button>
                </div>
                <p className="text-[15px] text-[#6B5A52] leading-[1.5]">
                  {isSw
                    ? 'Washauri wanapatikana sasa · Muda wa kusubiri ~dakika 6. Omba kupigiwa simu wakati salama.'
                    : 'Counsellors available now · ~6 min wait. Request a callback at a safe time with discreet caller ID.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('hotline')}
                className="w-fit min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-sm font-bold"
              >
                {t.nav.hotline}
              </button>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('next_steps') && (
          <Tilt3DCard
            className="rounded-[22px] border border-[#E6D8CC] bg-[#F1DFD5] p-5 md:col-span-2 lg:col-span-3"
            maxTiltDeg={1.5}
          >
            <article className="h-full flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <BotanicalAccent className="w-10 h-10 shrink-0" />
                  <div>
                    <h2 className="font-display text-[19px] font-semibold text-[#2B211D] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#9A4A32]" />
                      <span>{t.home.cards.next_steps}</span>
                    </h2>
                    <p className="text-sm text-[#6B5A52]">
                      {isSw ? 'Chagua hatua inayokufaa leo' : 'Choose what feels helpful today'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleHideCard('next_steps')}
                  className="text-sm font-semibold text-[#6B5A52] hover:text-[#2B211D] min-h-[44px] px-2"
                >
                  {t.common.hide}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('tracker')}
                  className="min-h-[60px] p-4 rounded-[18px] border border-[#E6D8CC] bg-[#FFFCF8] hover:border-[#9A4A32] text-left"
                >
                  <p className="text-[15.5px] font-bold text-[#2B211D]">
                    {isSw ? 'Andika hali ya leo' : 'Log today in tracker'}
                  </p>
                  <p className="text-sm text-[#6B5A52] mt-0.5">
                    {isSw ? 'Hisia, maumivu, usingizi' : 'Mood, pain, bleeding, sleep'}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('loss')}
                  className="min-h-[60px] p-4 rounded-[18px] border border-[#E6D8CC] bg-[#FFFCF8] hover:border-[#9A4A32] text-left space-y-2"
                >
                  <SafePhoto
                    src={SAUTILUME_PHOTOS.nature}
                    alt={isSw ? 'Nafasi ya utulivu baada ya kupoteza' : 'Calm loss support panel'}
                    className="w-full h-14"
                    roundedClass="rounded-[12px]"
                  />
                  <div>
                    <p className="text-[15.5px] font-bold text-[#2B211D] flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-[#9A4A32] stroke-[1.75]" />
                      <span>{t.nav.lossPathway}</span>
                    </p>
                    <p className="text-sm text-[#6B5A52] mt-0.5">
                      {isSw ? 'Msaada wa siri baada ya kupoteza' : 'Skippable care and private notes'}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="min-h-[60px] p-4 rounded-[18px] border border-[#E6D8CC] bg-[#FFFCF8] hover:border-[#9A4A32] text-left"
                >
                  <p className="text-[15.5px] font-bold text-[#2B211D]">{t.nav.privacy}</p>
                  <p className="text-sm text-[#6B5A52] mt-0.5">
                    {isSw ? 'PIN, hali ya siri, mandhari' : '4-digit PIN, discreet mode, themes'}
                  </p>
                </button>
              </div>
            </article>
          </Tilt3DCard>
        )}
      </div>
    </div>
  );
};
