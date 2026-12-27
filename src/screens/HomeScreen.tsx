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
import {
  BotanicalAccent,
  BreathingCircle,
  CurvedDivider,
  HomeCircleIllustration,
} from '../components/Illustrations';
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

  const cardStyle: React.CSSProperties = {
    backgroundColor: 'var(--theme-surface)',
    borderColor: 'var(--theme-border)',
    boxShadow: 'var(--theme-shadow)',
  };

  return (
    <div className="space-y-6">
      {/* Warm Greeting Banner with African Women Circle of Care Illustration */}
      <section
        className="rounded-3xl border p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
        style={cardStyle}
      >
        <div className="space-y-3 min-w-0">
          <p className="text-sm font-semibold text-[#5C4752]">
            {profile.county}, {profile.country}
          </p>
          <h1
            className="text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--theme-primary)' }}
          >
            {t.home.greeting}, {profile.displayName}
          </h1>
          <p className="text-base text-[#3A2A33] max-w-xl leading-relaxed">{t.home.subtitle}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('symptoms')}
              className="min-h-[48px] px-6 py-2.5 rounded-full text-[#FBF6F1] text-base font-semibold flex items-center gap-2"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Activity className="w-4 h-4" />
              <span>{t.nav.symptoms}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('companion')}
              className="min-h-[48px] px-6 py-2.5 rounded-full text-[#FBF6F1] text-base font-semibold flex items-center gap-2"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              <MessageSquareHeart className="w-4 h-4" />
              <span>{t.nav.companion}</span>
            </button>
            <button
              type="button"
              onClick={() => setView3D((v) => !v)}
              className="min-h-[48px] px-5 py-2.5 rounded-full border bg-[#FBF6F1] text-sm font-semibold flex items-center gap-2"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-primary)' }}
            >
              <Box className="w-4 h-4" />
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
        </div>

        <div className="flex items-center justify-center shrink-0">
          <HomeCircleIllustration className="w-48 h-28" />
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
        <div className="flex items-center gap-3 text-base text-[#5C4752]">
          {hiddenCards.length > 0 && (
            <span>
              {hiddenCards.length} {t.home.hiddenCardsCount}
            </span>
          )}
          {hiddenCards.length > 0 && (
            <button
              type="button"
              onClick={onRestoreAllCards}
              className="min-h-[44px] px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5 border"
              style={{
                backgroundColor: 'var(--theme-secondary-tint)',
                borderColor: 'var(--theme-secondary)',
                color: '#3A2A33',
              }}
            >
              <Eye className="w-4 h-4" />
              <span>{t.home.showAllCards}</span>
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setCustomizeOpen((v) => !v)}
          className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold flex items-center gap-1.5"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
            color: '#3A2A33',
          }}
        >
          {customizeOpen ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span>{t.home.customizeCards}</span>
        </button>
      </div>

      {customizeOpen && (
        <div
          className="rounded-3xl border p-5 space-y-3"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <p className="text-base font-semibold text-[#3A2A33]">
            {isSw
              ? 'Chagua kadi unazotaka kuona kwenye ukurasa wako wa nyumbani'
              : 'Choose which cards stay visible on your dashboard'}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {(Object.keys(t.home.cards) as HomeCardId[]).map((cid) => {
              const visible = isVisible(cid);
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => onToggleHideCard(cid)}
                  className="min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold border"
                  style={{
                    backgroundColor: visible ? 'var(--theme-primary)' : '#FBF6F1',
                    borderColor: visible ? 'var(--theme-primary)' : 'var(--theme-border)',
                    color: visible ? '#FBF6F1' : '#3A2A33',
                  }}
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {isVisible('my_journey') && (
          <Tilt3DCard className="rounded-3xl border p-6" style={cardStyle}>
            <article className="h-full flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-primary)' }}
                  >
                    <Compass className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg font-semibold text-[#3A2A33]">
                    {t.home.cards.my_journey}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleHideCard('my_journey')}
                  className="text-sm text-[#5C4752] hover:text-[#3A2A33] min-h-[40px] px-2"
                >
                  {t.common.hide}
                </button>
              </div>

              {lossState.recorded ? (
                <div className="space-y-1.5">
                  <p className="text-base text-[#3A2A33] font-semibold">
                    {isSw
                      ? 'Katika nafasi ya upole ya kupona baada ya kupoteza'
                      : 'Gentle recovery and remembrance space active'}
                  </p>
                  <p className="text-base text-[#5C4752] leading-relaxed">
                    {isSw
                      ? 'Maudhui yote ya ufuatiliaji wa ujauzito yameondolewa. Hatua yako inaheshimiwa.'
                      : 'All pregnancy-progress content and reminders have been removed across the app.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <p className="text-base text-[#3A2A33] font-semibold">
                    {isSw
                      ? 'Kufuatilia mzunguko, dalili, na ustawi wako'
                      : 'Tracking cycles, symptoms, and daily wellbeing'}
                  </p>
                  <p className="text-base text-[#5C4752] leading-relaxed">
                    {isSw
                      ? 'Nafasi yako inabaki kwa faragha kwenye kifaa hiki.'
                      : 'Your space stays private on this device. Visit the loss support pathway anytime if needed.'}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-4">
              <button
                type="button"
                onClick={() => onNavigate(lossState.recorded ? 'loss' : 'tracker')}
                className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold text-[#FBF6F1]"
                style={{ backgroundColor: 'var(--theme-primary)' }}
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
                  className="min-h-[44px] px-4 py-2 rounded-full border text-sm font-semibold bg-[#FBF6F1]"
                  style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-primary)' }}
                >
                  {t.nav.lossPathway}
                </button>
              )}
            </div>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('upcoming_appointment') && (
          <Tilt3DCard className="rounded-3xl border p-6" style={cardStyle}>
            <article className="h-full flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-primary)' }}
                  >
                    <Calendar className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg font-semibold text-[#3A2A33]">
                    {t.home.cards.upcoming_appointment}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleHideCard('upcoming_appointment')}
                  className="text-sm text-[#5C4752] hover:text-[#3A2A33] min-h-[40px] px-2"
                >
                  {t.common.hide}
                </button>
              </div>
              {activeAppointment ? (
                <div className="space-y-1">
                  <p className="text-base font-semibold text-[#3A2A33]">
                    {activeAppointment.providerName}
                  </p>
                  <p className="text-base text-[#5C4752]">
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
                <p className="text-base text-[#5C4752] leading-relaxed">
                  {isSw
                    ? 'Huna miadi iliyopangwa bado. Tafuta kliniki au mshauri katika kaunti yako.'
                    : 'No appointments booked yet. Browse verified clinics, midwives, and counsellors.'}
                </p>
              )}
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('care')}
                className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold inline-flex items-center gap-2"
                style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
              >
                <Stethoscope className="w-4 h-4" />
                <span>{t.nav.findCare}</span>
              </button>
            </div>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('recommended_reading') && (
          <Tilt3DCard className="rounded-3xl border p-6" style={cardStyle}>
            <article className="h-full flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-accent)' }}
                  >
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg font-semibold text-[#3A2A33]">
                    {t.home.cards.recommended_reading}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleHideCard('recommended_reading')}
                  className="text-sm text-[#5C4752] hover:text-[#3A2A33] min-h-[40px] px-2"
                >
                  {t.common.hide}
                </button>
              </div>
              <p className="text-base font-semibold text-[#3A2A33]">
                {isSw ? recommendedArticle.titleSw : recommendedArticle.titleEn}
              </p>
              <p className="text-sm text-[#5C4752]">
                {recommendedArticle.clinicalReviewer} · {recommendedArticle.readMinutes} min
              </p>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('library', recommendedArticle.id)}
                className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold"
                style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
              >
                {isSw ? 'Soma makala' : 'Read article'}
              </button>
            </div>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('my_circles') && (
          <Tilt3DCard className="rounded-3xl border p-6" style={cardStyle}>
            <article className="h-full flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-primary)' }}
                  >
                    <Users className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg font-semibold text-[#3A2A33]">
                    {t.home.cards.my_circles}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleHideCard('my_circles')}
                  className="text-sm text-[#5C4752] hover:text-[#3A2A33] min-h-[40px] px-2"
                >
                  {t.common.hide}
                </button>
              </div>
              <p className="text-base text-[#5C4752] leading-relaxed">
                {joinedCircles.length > 0
                  ? isSw
                    ? `Umejiunga na miduara ${joinedCircles.length}. Nafasi salama zilizosimamiwa.`
                    : `Joined ${joinedCircles.length} moderated peer circle(s). No screenshots or forwarding.`
                  : isSw
                  ? 'Miduara minne ya rika yenye wawezeshaji: kupoteza mimba, PCOS, menopause, na baada ya kujifungua.'
                  : 'Four facilitated peer circles: Miscarriage and loss, PCOS, Menopause, and Postpartum.'}
              </p>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('circles')}
                className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold"
                style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
              >
                {t.nav.circles}
              </button>
            </div>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('new_messages') && (
          <Tilt3DCard className="rounded-3xl border p-6" style={cardStyle}>
            <article className="h-full flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-accent)' }}
                  >
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg font-semibold text-[#3A2A33]">
                    {t.home.cards.new_messages}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleHideCard('new_messages')}
                  className="text-sm text-[#5C4752] hover:text-[#3A2A33] min-h-[40px] px-2"
                >
                  {t.common.hide}
                </button>
              </div>
              <p className="text-base text-[#3A2A33] leading-relaxed">
                {profile.discreetMode
                  ? isSw
                    ? 'Kikumbusho kipya cha maandishi'
                    : 'One new note reminder'
                  : isSw
                  ? 'Ujumbe wa heshima kutoka kwa rika (unahitaji idhini ya pande zote)'
                  : 'One peer invite waiting (direct messages require both people to opt in)'}
              </p>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('circles')}
                className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold"
                style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
              >
                {isSw ? 'Fungua miduara' : 'Open circles'}
              </button>
            </div>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('available_support') && (
          <Tilt3DCard className="rounded-3xl border p-6" style={cardStyle}>
            <article className="h-full flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-primary)' }}
                  >
                    <HeartHandshake className="w-4 h-4" />
                  </span>
                  <h2 className="text-lg font-semibold text-[#3A2A33]">
                    {t.home.cards.available_support}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleHideCard('available_support')}
                  className="text-sm text-[#5C4752] hover:text-[#3A2A33] min-h-[40px] px-2"
                >
                  {t.common.hide}
                </button>
              </div>
              <p className="text-base text-[#5C4752] leading-relaxed">
                {isSw
                  ? 'Washauri wanapatikana sasa · Muda wa kusubiri ~dakika 6. Omba kupigiwa simu wakati salama.'
                  : 'Counsellors available now · ~6 min wait. Request a callback at a safe time with discreet caller ID.'}
              </p>
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('hotline')}
                className="min-h-[44px] px-5 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold"
                style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
              >
                {t.nav.hotline}
              </button>
            </div>
            </article>
          </Tilt3DCard>
        )}

        {isVisible('next_steps') && (
          <Tilt3DCard
            className="rounded-3xl border p-6 md:col-span-2 lg:col-span-3"
            maxTiltDeg={2.5}
            style={{
              backgroundColor: 'var(--theme-secondary-tint)',
              borderColor: 'var(--theme-secondary)',
              boxShadow: 'var(--theme-shadow)',
            }}
          >
            <article className="h-full flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2 mb-4">
              <div className="flex items-center gap-3">
                <BotanicalAccent className="w-10 h-10 shrink-0" />
                <div>
                  <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
                    <Sparkles className="w-4 h-4" style={{ color: 'var(--theme-primary)' }} />
                    <span>{t.home.cards.next_steps}</span>
                  </h2>
                  <p className="text-sm text-[#5C4752]">
                    {isSw ? 'Chagua hatua inayokufaa leo' : 'Choose what feels helpful today'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleHideCard('next_steps')}
                className="text-sm text-[#5C4752] hover:text-[#3A2A33] min-h-[40px] px-2"
              >
                {t.common.hide}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('tracker')}
                className="min-h-[56px] p-4 rounded-2xl border bg-[#FBF6F1] text-left"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <p className="text-base font-semibold text-[#3A2A33]">
                  {isSw ? 'Andika hali ya leo' : 'Log today in tracker'}
                </p>
                <p className="text-sm text-[#5C4752] mt-0.5">
                  {isSw ? 'Hisia, maumivu, usingizi' : 'Mood, pain, bleeding, sleep'}
                </p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('loss')}
                className="min-h-[56px] p-4 rounded-2xl border bg-[#FBF6F1] text-left"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <p className="text-base font-semibold text-[#3A2A33] flex items-center gap-1.5">
                  <Heart className="w-4 h-4" style={{ color: 'var(--theme-primary)' }} />
                  <span>{t.nav.lossPathway}</span>
                </p>
                <p className="text-sm text-[#5C4752] mt-0.5">
                  {isSw ? 'Msaada wa siri baada ya kupoteza' : 'Skippable care and private notes'}
                </p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="min-h-[56px] p-4 rounded-2xl border bg-[#FBF6F1] text-left"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <p className="text-base font-semibold text-[#3A2A33]">{t.nav.privacy}</p>
                <p className="text-sm text-[#5C4752] mt-0.5">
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
