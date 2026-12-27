import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, Check, DownloadCloud, Stethoscope } from 'lucide-react';
import { Language, LibraryArticle, ScreenId } from '../types/app';
import { LIBRARY_ARTICLES } from '../data/articles';
import { TRANSLATIONS } from '../config/translations';
import { BotanicalAccent, CalmEmptyIllustration, CurvedDivider } from '../components/Illustrations';
import { ReadAloudButton } from '../components/AccessibilityControls';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface LibraryScreenProps {
  language: Language;
  initialArticleId?: string | null;
  bookmarkedIds: string[];
  offlineSavedIds: string[];
  onToggleBookmark: (id: string) => void;
  onToggleOffline: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const LibraryScreen: React.FC<LibraryScreenProps> = ({
  language,
  initialArticleId,
  bookmarkedIds,
  offlineSavedIds,
  onToggleBookmark,
  onToggleOffline,
  onNavigate,
}) => {
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(initialArticleId ?? null);

  useEffect(() => {
    setActiveArticleId(initialArticleId ?? null);
  }, [initialArticleId]);

  const isSw = language === 'sw';
  const t = TRANSLATIONS[language];

  const topics = [
    { id: 'all', en: 'All topics', sw: 'Mada zote' },
    { id: 'loss', en: 'Pregnancy loss and grief', sw: 'Kupoteza mimba na huzuni' },
    {
      id: 'family_planning_loss',
      en: 'Family planning after loss',
      sw: 'Uzazi wa mpango baada ya kupoteza',
    },
    { id: 'hiv', en: 'HIV information', sw: 'Taarifa za VVU (HIV)' },
    { id: 'gbv', en: 'Gender-based violence', sw: 'Ukatili wa kijinsia (GBV)' },
    { id: 'menstrual_hormonal', en: 'Menstrual and hormonal', sw: 'Hedhi na homoni' },
    { id: 'postpartum_mental', en: 'Postpartum and mental health', sw: 'Baada ya kujifungua na akili' },
    { id: 'menopause', en: 'Perimenopause', sw: 'Perimenopause' },
    { id: 'fertility', en: 'Fertility', sw: 'Uzazi' },
    { id: 'rights', en: 'Workplace rights', sw: 'Haki za kazini' },
  ];

  const stages = [
    { id: 'all', en: 'All life stages', sw: 'Hatua zote' },
    { id: 'reproductive', en: 'Reproductive years', sw: 'Umri wa uzazi' },
    { id: 'after_loss', en: 'After loss', sw: 'Baada ya kupoteza' },
    { id: 'postpartum', en: 'Postpartum', sw: 'Baada ya kujifungua' },
    { id: 'perimenopause', en: 'Midlife and menopause', sw: 'Menopause' },
  ];

  const filtered = LIBRARY_ARTICLES.filter((a) => {
    const matchTopic = topicFilter === 'all' || a.topic === topicFilter;
    const matchStage =
      stageFilter === 'all' || a.lifeStage === stageFilter || a.lifeStage === 'all';
    return matchTopic && matchStage;
  });

  const activeArticle: LibraryArticle | undefined = LIBRARY_ARTICLES.find(
    (a) => a.id === activeArticleId
  );

  if (activeArticle) {
    const isBookmarked = bookmarkedIds.includes(activeArticle.id);
    const isOffline = offlineSavedIds.includes(activeArticle.id);
    const fullReadText = `${
      isSw ? activeArticle.titleSw : activeArticle.titleEn
    }. ${isSw ? activeArticle.summarySw : activeArticle.summaryEn}. ${(isSw
      ? activeArticle.bodySw
      : activeArticle.bodyEn
    ).join(' ')}`;

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <button
          type="button"
          onClick={() => setActiveArticleId(null)}
          className="min-h-[44px] px-5 py-2 rounded-full border text-base font-semibold inline-flex items-center gap-2"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
            color: '#3A2A33',
          }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.common.back}</span>
        </button>

        <article
          className="rounded-3xl border p-6 sm:p-8 space-y-5"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-border)',
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <div className="space-y-2.5">
            <p className="text-sm text-[#5C4752]">
              {activeArticle.readMinutes} min · {isSw ? 'Imepitiwa' : 'Last reviewed'}:{' '}
              <span className="tabular-nums">{activeArticle.lastReviewed}</span>
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--theme-primary)' }}>
              {isSw ? activeArticle.titleSw : activeArticle.titleEn}
            </h1>
            <p className="text-base text-[#3A2A33] leading-relaxed">
              {isSw ? activeArticle.summarySw : activeArticle.summaryEn}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <ReadAloudButton language={language} text={fullReadText} />

            <button
              type="button"
              onClick={() => onToggleBookmark(activeArticle.id)}
              className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold flex items-center gap-2"
              style={{
                backgroundColor: isBookmarked ? 'var(--theme-primary)' : '#FBF6F1',
                borderColor: isBookmarked ? 'var(--theme-primary)' : 'var(--theme-border)',
                color: isBookmarked ? '#FBF6F1' : '#3A2A33',
              }}
            >
              <Bookmark className="w-4 h-4" />
              <span>
                {isBookmarked
                  ? isSw
                    ? 'Imehifadhiwa kwenye alamisho'
                    : 'Bookmarked'
                  : isSw
                  ? 'Weka alamisho'
                  : 'Bookmark'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleOffline(activeArticle.id)}
              className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold flex items-center gap-2"
              style={{
                backgroundColor: isOffline ? 'var(--theme-secondary-tint)' : '#FBF6F1',
                borderColor: isOffline ? 'var(--theme-secondary)' : 'var(--theme-border)',
                color: '#3A2A33',
              }}
            >
              {isOffline ? <Check className="w-4 h-4" /> : <DownloadCloud className="w-4 h-4" />}
              <span>
                {isOffline
                  ? isSw
                    ? 'Imehifadhiwa kusomwa bila mtandao'
                    : 'Saved offline'
                  : isSw
                  ? 'Hifadhi bila mtandao'
                  : 'Save offline'}
              </span>
            </button>
          </div>

          <CurvedDivider />

          <div className="space-y-4 text-base text-[#3A2A33] leading-relaxed">
            {(isSw ? activeArticle.bodySw : activeArticle.bodyEn).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div
            className="p-5 rounded-2xl border space-y-1.5 text-sm text-[#3A2A33]"
            style={{ backgroundColor: '#FBF6F1', borderColor: 'var(--theme-border)' }}
          >
            <p>
              <span className="font-semibold">{isSw ? 'Mwandishi' : 'Author'}:</span>{' '}
              {activeArticle.author}
            </p>
            <p>
              <span className="font-semibold">
                {isSw ? 'Mkaguzi wa kimatibabu' : 'Clinical reviewer'}:
              </span>{' '}
              {activeArticle.clinicalReviewer}
            </p>
            <p>
              <span className="font-semibold">{isSw ? 'Vyanzo' : 'Sources'}:</span>{' '}
              {activeArticle.sources.join(' · ')}
            </p>
            <p className="tabular-nums">
              <span className="font-semibold">
                {isSw ? 'Tarehe ya ukaguzi wa mwisho' : 'Last review date'}:
              </span>{' '}
              {activeArticle.lastReviewed}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('care')}
              className="min-h-[48px] px-6 py-2.5 rounded-full text-[#FBF6F1] text-base font-semibold flex items-center gap-2"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Stethoscope className="w-4 h-4" />
              <span>{t.nav.findCare}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hotline')}
              className="min-h-[48px] px-6 py-2.5 rounded-full text-[#FBF6F1] text-base font-semibold"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              {t.common.talkToPerson}
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--theme-primary)' }}>
            {t.nav.library}
          </h1>
          <p className="text-base text-[#3A2A33]">
            {isSw
              ? `Miongozo ${LIBRARY_ARTICLES.length} iliyoandikwa kwa lugha rahisi kwa wanawake nchini Kenya.`
              : `${LIBRARY_ARTICLES.length} guides written in plain language for adult women in Kenya.`}
          </p>
        </div>
        <BotanicalAccent className="w-14 h-14 hidden sm:block shrink-0" />
      </div>

      {/* Filters */}
      <div
        className="rounded-3xl border p-5 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="flex flex-wrap gap-2">
          {topics.map((tp) => {
            const active = topicFilter === tp.id;
            return (
              <button
                key={tp.id}
                type="button"
                onClick={() => setTopicFilter(tp.id)}
                className="min-h-[42px] px-4 py-1.5 rounded-full text-sm font-semibold border"
                style={{
                  backgroundColor: active ? 'var(--theme-primary)' : '#FBF6F1',
                  borderColor: active ? 'var(--theme-primary)' : 'var(--theme-border)',
                  color: active ? '#FBF6F1' : '#3A2A33',
                }}
              >
                {isSw ? tp.sw : tp.en}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 pt-1">
          <label htmlFor="lib-stage" className="text-base font-semibold text-[#3A2A33] shrink-0">
            {isSw ? 'Hatua ya maisha:' : 'Life stage:'}
          </label>
          <select
            id="lib-stage"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="min-h-[44px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {stages.map((st) => (
              <option key={st.id} value={st.id}>
                {isSw ? st.sw : st.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="rounded-3xl border p-8 text-center space-y-3"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <CalmEmptyIllustration />
          <p className="text-base text-[#3A2A33]">
            {isSw
              ? 'Hakuna makala zinazolingana na vichujio vyako.'
              : 'No articles match these filters right now.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((art) => {
            const isBookmarked = bookmarkedIds.includes(art.id);
            const isOffline = offlineSavedIds.includes(art.id);
            return (
              <Tilt3DCard
                key={art.id}
                className="rounded-3xl border p-6"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                  boxShadow: 'var(--theme-shadow)',
                }}
              >
                <article className="h-full flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <p className="text-sm text-[#5C4752] tabular-nums">
                    {art.readMinutes} min · {isSw ? 'Imepitiwa' : 'Reviewed'} {art.lastReviewed}
                  </p>
                  <h2 className="text-lg font-semibold text-[#3A2A33] leading-snug">
                    {isSw ? art.titleSw : art.titleEn}
                  </h2>
                  <p className="text-base text-[#3A2A33] leading-relaxed">
                    {isSw ? art.summarySw : art.summaryEn}
                  </p>
                  <p className="text-sm text-[#5C4752] pt-1">
                    {art.author} · {art.clinicalReviewer}
                  </p>
                </div>

                <div
                  className="flex items-center justify-between gap-2 pt-3 border-t"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveArticleId(art.id)}
                    className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold text-[#FBF6F1]"
                    style={{ backgroundColor: 'var(--theme-primary)' }}
                  >
                    {isSw ? 'Soma makala' : 'Read guide'}
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(art.id)}
                      aria-label="Bookmark"
                      className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center border"
                      style={{
                        backgroundColor: isBookmarked ? 'var(--theme-primary)' : '#FBF6F1',
                        borderColor: isBookmarked ? 'var(--theme-primary)' : 'var(--theme-border)',
                        color: isBookmarked ? '#FBF6F1' : '#3A2A33',
                      }}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleOffline(art.id)}
                      aria-label="Save offline"
                      className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center border"
                      style={{
                        backgroundColor: isOffline ? 'var(--theme-secondary-tint)' : '#FBF6F1',
                        borderColor: isOffline ? 'var(--theme-secondary)' : 'var(--theme-border)',
                        color: '#3A2A33',
                      }}
                    >
                      {isOffline ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <DownloadCloud className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
