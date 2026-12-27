import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  BookOpen,
  Calendar,
  Check,
  CloudRain,
  Droplet,
  Droplets,
  Feather,
  Heart,
  HeartHandshake,
  Moon,
  RotateCcw,
  Shield,
  Sparkles,
  Stethoscope,
  Sun,
  Waves,
  Wind,
} from 'lucide-react';
import {
  FrequencyOption,
  Language,
  OnsetUnit,
  RedFlagRule,
  ScreenId,
  SymptomCategory,
  SymptomCheckRecord,
  SymptomCheckResult,
} from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { evaluateRedFlags } from '../config/redFlags';
import {
  SYMPTOM_CATEGORIES,
  SYMPTOM_OPTIONS,
  computeNonRedFlagGuidance,
} from '../data/symptoms';
import { LIBRARY_ARTICLES } from '../data/articles';
import { CurvedDivider } from '../components/Illustrations';
import { ReadAloudButton, VoiceInputButton } from '../components/AccessibilityControls';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface SymptomCheckScreenProps {
  language: Language;
  onTriggerRedFlag: (rules: RedFlagRule[]) => void;
  onSaveCheckRecord?: (record: SymptomCheckRecord) => void;
  onNavigate: (screen: ScreenId, articleId?: string) => void;
}

const CATEGORY_ICON_MAP: Record<SymptomCategory, React.ComponentType<{ className?: string }>> = {
  bleeding: Droplets,
  pain: Activity,
  mood_mental: CloudRain,
  pregnancy: Sparkles,
  discharge: Waves,
  other: Sun,
};

const SYMPTOM_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  calendar: Calendar,
  droplet: Droplet,
  feather: Feather,
  waves: Waves,
  alert: AlertTriangle,
  activity: Activity,
  circle: Heart,
  heart: Heart,
  shield: Shield,
  cloud: CloudRain,
  wind: Wind,
  moon: Moon,
  sparkles: Sparkles,
  sun: Sun,
};

export const SymptomCheckScreen: React.FC<SymptomCheckScreenProps> = ({
  language,
  onTriggerRedFlag,
  onSaveCheckRecord,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<SymptomCategory>('bleeding');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [freeText, setFreeText] = useState<string>('');
  const [onsetUnit, setOnsetUnit] = useState<OnsetUnit>('days');
  const [onsetValue, setOnsetValue] = useState<number>(2);
  const [frequency, setFrequency] = useState<FrequencyOption>('recurring');
  const [severity, setSeverity] = useState<number>(3);
  const [result, setResult] = useState<SymptomCheckResult | null>(null);

  const t = TRANSLATIONS[language];
  const isSw = language === 'sw';

  const handleToggleSymptom = (id: string) => {
    const nextSymptoms = selectedSymptoms.includes(id)
      ? selectedSymptoms.filter((s) => s !== id)
      : [...selectedSymptoms, id];

    const matched = evaluateRedFlags(nextSymptoms, freeText, onsetValue, onsetUnit);
    if (matched.length > 0) {
      onTriggerRedFlag(matched);
      return;
    }

    setSelectedSymptoms(nextSymptoms);
  };

  const handleOnsetChange = (nextVal: number, nextUnit: OnsetUnit) => {
    const min = nextUnit === 'days' ? 0 : 1;
    const max = nextUnit === 'days' ? 31 : 12;
    const clamped = Math.max(min, Math.min(max, Number.isNaN(nextVal) ? min : nextVal));
    setOnsetUnit(nextUnit);
    setOnsetValue(clamped);

    const matched = evaluateRedFlags(selectedSymptoms, freeText, clamped, nextUnit);
    if (matched.length > 0) {
      onTriggerRedFlag(matched);
    }
  };

  const tabSymptoms = SYMPTOM_OPTIONS.filter((opt) => opt.category === activeTab);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const matchedFlags = evaluateRedFlags(selectedSymptoms, freeText, onsetValue, onsetUnit);
    if (matchedFlags.length > 0) {
      onTriggerRedFlag(matchedFlags);
      return;
    }

    const inferredCats = Array.from(
      new Set(
        SYMPTOM_OPTIONS.filter((o) => selectedSymptoms.includes(o.id)).map((o) => o.category)
      )
    );
    const categoriesToUse: SymptomCategory[] =
      inferredCats.length > 0 ? inferredCats : [activeTab];

    const guidance = computeNonRedFlagGuidance(
      categoriesToUse,
      selectedSymptoms,
      severity,
      onsetValue,
      onsetUnit
    );
    setResult(guidance);

    if (onSaveCheckRecord) {
      onSaveCheckRecord({
        id: `chk-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        categories: categoriesToUse,
        symptoms: selectedSymptoms,
        onsetValue,
        onsetUnit,
        frequency,
        severity,
      });
    }
  };

  const handleReset = () => {
    setActiveTab('bleeding');
    setSelectedSymptoms([]);
    setFreeText('');
    setOnsetUnit('days');
    setOnsetValue(2);
    setFrequency('recurring');
    setSeverity(3);
    setResult(null);
  };

  const guidanceReadText = result
    ? `${t.common.notDiagnosis}. ${t.symptoms.urgencyLabel}: ${
        t.symptoms.urgencyValues[result.urgency]
      }. ${t.symptoms.seeProfessional}: ${
        isSw ? result.professionalType.sw : result.professionalType.en
      }. ${isSw ? result.explanation.sw : result.explanation.en}`
    : '';

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div className="space-y-2">
        <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
          {t.symptoms.title}
        </h1>
        <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">{t.symptoms.subtitle}</p>
        <p className="text-sm text-[#6B5A52]">{t.symptoms.privacyNote}</p>
      </div>

      {result ? (
        <Tilt3DCard
          maxTiltDeg={2}
          className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 sm:p-7"
        >
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="p-4 rounded-[18px] bg-[#F1DFD5] border border-[#E6D8CC] flex items-start gap-3 flex-1 min-w-[240px]">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#9A4A32]" />
                <p className="text-[15px] font-bold text-[#2B211D]">{t.common.notDiagnosis}</p>
              </div>
              <ReadAloudButton language={language} text={guidanceReadText} />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-bold text-[#6B5A52]">{t.symptoms.urgencyLabel}</p>
                <p className="text-[22px] font-semibold text-[#2B211D] mt-0.5 font-display">
                  {t.symptoms.urgencyValues[result.urgency]}
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-[#6B5A52]">{t.symptoms.seeProfessional}</p>
                <p className="text-lg font-bold mt-0.5 text-[#9A4A32]">
                  {isSw ? result.professionalType.sw : result.professionalType.en}
                </p>
              </div>

              <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">
                {isSw ? result.explanation.sw : result.explanation.en}
              </p>
            </div>

            <CurvedDivider />

            <div className="space-y-3">
              <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
                {t.symptoms.matchedReading}
              </h2>
              <div className="space-y-2.5">
                {result.matchedArticleIds.map((artId) => {
                  const art = LIBRARY_ARTICLES.find((a) => a.id === artId);
                  if (!art) return null;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onNavigate('library', art.id)}
                      className="w-full min-h-[52px] px-5 py-3 rounded-[18px] border border-[#E6D8CC] bg-[#F7F1EA] hover:border-[#9A4A32] text-left flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <BookOpen className="w-4 h-4 shrink-0 text-[#9A4A32]" />
                        <span className="text-[15.5px] font-bold text-[#2B211D] truncate">
                          {isSw ? art.titleSw : art.titleEn}
                        </span>
                      </div>
                      <span className="text-sm font-bold shrink-0 text-[#9A4A32]">
                        {isSw ? 'Soma' : 'Read'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('care')}
                className="flex-1 min-h-[48px] px-5 py-3 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[15px] font-bold flex items-center justify-center gap-2"
              >
                <Stethoscope className="w-4 h-4" />
                <span>{t.symptoms.findProviderCta}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('hotline')}
                className="flex-1 min-h-[48px] px-5 py-3 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent text-[#7A3824] hover:bg-[#F1DFD5] text-[15px] font-bold flex items-center justify-center gap-2"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>{t.symptoms.talkCta}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[48px] px-5 py-3 rounded-full border border-[#E6D8CC] bg-[#FFFCF8] text-[15px] font-bold text-[#2B211D] flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.symptoms.resetButton}</span>
              </button>
            </div>
          </section>
        </Tilt3DCard>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Category Icon Tabs */}
          <section className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
              {t.symptoms.stepCategories}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5" role="tablist">
              {SYMPTOM_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICON_MAP[cat.id];
                const isActive = activeTab === cat.id;
                const countInCat = SYMPTOM_OPTIONS.filter(
                  (o) => o.category === cat.id && selectedSymptoms.includes(o.id)
                ).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(cat.id)}
                    className={`min-h-[68px] p-3.5 rounded-[18px] border text-left flex flex-col justify-between gap-2 ${
                      isActive
                        ? 'bg-[#9A4A32] border-[#9A4A32] text-white'
                        : 'bg-[#F7F1EA] border-[#E6D8CC] text-[#2B211D] hover:border-[#9A4A32]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Icon className="w-5 h-5 shrink-0 stroke-[1.75]" />
                      {countInCat > 0 && (
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full tabular-nums ${
                            isActive ? 'bg-white text-[#9A4A32]' : 'bg-[#9A4A32] text-white'
                          }`}
                        >
                          {countInCat}
                        </span>
                      )}
                    </div>
                    <span className="text-sm font-bold leading-tight">
                      {isSw ? cat.labelSw : cat.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tappable Symptom Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {tabSymptoms.map((sym) => {
                const active = selectedSymptoms.includes(sym.id);
                const SymIcon = SYMPTOM_ICON_MAP[sym.iconKey] || Activity;
                return (
                  <button
                    key={sym.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleToggleSymptom(sym.id)}
                    className={`min-h-[56px] px-4 py-3 rounded-[18px] border flex items-center justify-between gap-3 text-left ${
                      active
                        ? 'bg-[#F1DFD5] border-[#9A4A32] border-[1.5px]'
                        : sym.isRedFlag
                        ? 'bg-[#FFFCF8] border-[#9A4A32]/50'
                        : 'bg-[#FFFCF8] border-[#E6D8CC] hover:border-[#9A4A32]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#9A4A32] text-white'
                            : sym.isRedFlag
                            ? 'bg-[#2B211D] text-[#E2B04A]'
                            : 'bg-[#F1DFD5] text-[#9A4A32]'
                        }`}
                      >
                        <SymIcon className="w-[18px] h-[18px] stroke-[1.75]" />
                      </span>
                      <span className="text-[15px] text-[#2B211D] leading-snug">
                        {isSw ? sym.labelSw : sym.labelEn}
                      </span>
                    </div>
                    {active && <Check className="w-4 h-4 shrink-0 text-[#9A4A32] stroke-[2.5]" />}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="sym-free-text" className="block text-[15px] font-bold text-[#2B211D]">
                  {t.symptoms.freeTextLabel}
                </label>
                <VoiceInputButton
                  language={language}
                  onTranscript={(spoken) =>
                    setFreeText((prev) => (prev.trim() ? `${prev.trim()} ${spoken}` : spoken))
                  }
                />
              </div>
              <textarea
                id="sym-free-text"
                rows={3}
                value={freeText}
                onChange={(e) => setFreeText(e.target.value)}
                placeholder={t.symptoms.freeTextPlaceholder}
                className="w-full p-4 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
              />
            </div>
          </section>

          <section className="rounded-[22px] bg-[#FFFCF8] border border-[#E6D8CC] p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-[19px] font-semibold text-[#2B211D]">
              {t.symptoms.stepDetails}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[15px] font-bold text-[#2B211D]">
                  {t.symptoms.onsetLabel}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    id="sym-onset-num"
                    aria-label={t.symptoms.onsetNumberLabel}
                    type="number"
                    min={onsetUnit === 'days' ? 0 : 1}
                    max={onsetUnit === 'days' ? 31 : 12}
                    value={onsetValue}
                    onChange={(e) => handleOnsetChange(Number(e.target.value), onsetUnit)}
                    className="w-full min-h-[50px] px-4 py-2.5 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D] tabular-nums"
                  />
                  <select
                    id="sym-onset-unit"
                    aria-label={t.symptoms.onsetUnitLabel}
                    value={onsetUnit}
                    onChange={(e) => {
                      const nextU = e.target.value as OnsetUnit;
                      const adjusted = nextU === 'months' && onsetValue < 1 ? 1 : onsetValue;
                      handleOnsetChange(adjusted, nextU);
                    }}
                    className="w-full min-h-[50px] px-3 py-2.5 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
                  >
                    <option value="days">{t.symptoms.daysUnit}</option>
                    <option value="months">{t.symptoms.monthsUnit}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sym-freq" className="block text-[15px] font-bold text-[#2B211D]">
                  {t.symptoms.frequencyLabel}
                </label>
                <select
                  id="sym-freq"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as FrequencyOption)}
                  className="w-full min-h-[50px] px-4 py-2.5 rounded-[14px] border border-[#E6D8CC] bg-[#FFFCF8] text-[15.5px] text-[#2B211D]"
                >
                  <option value="one_off">{isSw ? 'Mara moja' : 'One-off'}</option>
                  <option value="recurring">{isSw ? 'Inajirudia' : 'Comes and goes'}</option>
                  <option value="constant">{isSw ? 'Inaendelea bila kukoma' : 'Constant'}</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="sym-sev" className="text-[15px] font-bold text-[#2B211D]">
                  {t.symptoms.severityLabel}
                </label>
                <span className="text-lg font-bold tabular-nums text-[#9A4A32]">
                  {severity} / 10
                </span>
              </div>
              <input
                id="sym-sev"
                type="range"
                min={0}
                max={10}
                value={severity}
                onChange={(e) => setSeverity(Number(e.target.value))}
                className="w-full accent-[#9A4A32] h-10 cursor-pointer"
              />
            </div>

            <button
              type="submit"
              disabled={selectedSymptoms.length === 0 && freeText.trim().length === 0}
              className="w-full min-h-[50px] px-6 py-3 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] disabled:opacity-45 text-white text-[15.5px] font-bold"
            >
              {t.symptoms.checkButton}
            </button>
          </section>
        </form>
      )}
    </div>
  );
};
