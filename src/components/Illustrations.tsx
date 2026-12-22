import React, { useEffect, useState } from 'react';
import { Language } from '../types/app';

export const KangaBorder: React.FC<{ muted?: boolean }> = ({ muted = false }) => {
  const c1 = muted ? '#8FA89A' : 'var(--theme-primary)';
  const c2 = muted ? '#B8AFC4' : 'var(--theme-accent)';
  const c3 = muted ? '#D6CFE0' : 'var(--theme-secondary)';

  return (
    <div className="w-full overflow-hidden h-2.5 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 400 10"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <pattern id={muted ? 'kanga-muted' : 'kanga-main'} width="40" height="10" patternUnits="userSpaceOnUse">
            <rect width="40" height="10" fill="transparent" />
            <path d="M0 5 L10 1 L20 5 L10 9 Z" fill="none" stroke={c1} strokeWidth="1.2" opacity="0.55" />
            <circle cx="10" cy="5" r="1.4" fill={c2} opacity="0.7" />
            <path d="M20 5 L30 1 L40 5 L30 9 Z" fill="none" stroke={c3} strokeWidth="1.2" opacity="0.75" />
            <circle cx="30" cy="5" r="1.4" fill={c1} opacity="0.55" />
          </pattern>
        </defs>
        <rect width="400" height="10" fill={`url(#${muted ? 'kanga-muted' : 'kanga-main'})`} />
      </svg>
    </div>
  );
};

export const CurvedDivider: React.FC<{ muted?: boolean }> = ({ muted = false }) => (
  <div className="w-full overflow-hidden my-2" aria-hidden="true">
    <svg viewBox="0 0 600 24" preserveAspectRatio="none" className="w-full h-4">
      <path
        d="M0 12 Q 150 2 300 12 T 600 12"
        fill="none"
        stroke={muted ? '#D6CFE0' : 'var(--theme-border)'}
        strokeWidth="1.5"
      />
      <circle
        cx="300"
        cy="12"
        r="3"
        fill={muted ? '#8FA89A' : 'var(--theme-secondary)'}
      />
    </svg>
  </div>
);

export const BotanicalAccent: React.FC<{ className?: string; muted?: boolean }> = ({
  className = 'w-16 h-16',
  muted = false,
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 56 C32 38 30 24 34 10"
      stroke={muted ? '#8FA89A' : 'var(--theme-secondary)'}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M32 40 C22 38 16 31 16 24 C23 24 30 30 32 40 Z"
      fill={muted ? '#B8AFC4' : 'var(--theme-secondary)'}
      fillOpacity="0.28"
      stroke={muted ? '#534766' : 'var(--theme-primary)'}
      strokeWidth="1.4"
    />
    <path
      d="M32 30 C42 28 48 21 48 14 C41 14 34 20 32 30 Z"
      fill={muted ? '#8FA89A' : 'var(--theme-accent)'}
      fillOpacity="0.2"
      stroke={muted ? '#534766' : 'var(--theme-accent)'}
      strokeWidth="1.4"
    />
    <circle
      cx="34"
      cy="10"
      r="3.2"
      fill={muted ? '#B8AFC4' : 'var(--theme-accent)'}
      fillOpacity="0.65"
    />
  </svg>
);

export const CircleProgressRing: React.FC<{
  progress: number; // 0 to 1
  size?: number;
  label?: string;
}> = ({ progress, size = 48, label }) => {
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, progress));
  const offset = circumference * (1 - clamped);

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--theme-border)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--theme-primary)"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 280ms ease' }}
        />
      </svg>
      {label && (
        <span className="absolute text-xs font-semibold text-[#3A2A33] tabular-nums">
          {label}
        </span>
      )}
    </div>
  );
};

// Line-art SVG of two African women of different ages and hairstyles with botanical leaves
export const OnboardingWomenIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[260px] h-auto',
}) => (
  <svg viewBox="0 0 260 150" fill="none" className={className} aria-hidden="true">
    {/* Soft circular backdrop motif */}
    <circle cx="130" cy="76" r="64" fill="var(--theme-surface)" />
    <circle cx="130" cy="76" r="64" stroke="var(--theme-border)" strokeWidth="1.2" />

    {/* Botanical stem left */}
    <path d="M44 128 C44 98 52 72 60 50" stroke="var(--theme-secondary)" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M48 98 C38 92 36 82 42 75 C49 80 51 90 48 98 Z" fill="var(--theme-secondary)" fillOpacity="0.35" stroke="var(--theme-secondary)" strokeWidth="1.2" />
    <path d="M54 78 C64 74 68 64 62 56 C55 61 52 70 54 78 Z" fill="var(--theme-secondary)" fillOpacity="0.3" stroke="var(--theme-secondary)" strokeWidth="1.2" />

    {/* Woman 1 (Mature woman with sculptural headwrap, rich brown skin tone) */}
    <circle cx="102" cy="68" r="17" fill="#7D4E38" fillOpacity="0.24" />
    {/* Headwrap */}
    <path
      d="M84 64 C83 45 96 34 110 38 C122 41 124 56 118 65 C109 60 95 60 84 64 Z"
      fill="var(--theme-accent)"
      fillOpacity="0.28"
      stroke="var(--theme-primary)"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M90 47 C99 44 110 47 117 54" stroke="var(--theme-accent)" strokeWidth="1.4" strokeLinecap="round" />
    {/* Face & shoulders */}
    <path d="M87 64 C86 78 93 87 102 87 C111 87 118 78 117 65" stroke="#3A2A33" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M95 69 C96 68 98 68 99 69 M106 69 C107 68 109 68 110 69" stroke="#3A2A33" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M99 77 C101 79 104 79 106 77" stroke="#3A2A33" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M76 124 C78 102 88 94 102 94 C116 94 126 102 128 124" stroke="var(--theme-primary)" strokeWidth="1.8" strokeLinecap="round" />

    {/* Woman 2 (Younger woman with natural coils, warm medium-deep skin tone) */}
    <circle cx="160" cy="72" r="16" fill="#A66D4F" fillOpacity="0.22" />
    {/* Natural coils */}
    <path
      d="M140 72 C136 56 146 42 161 42 C176 42 185 56 180 72 C178 60 170 53 160 53 C150 53 142 60 140 72 Z"
      fill="#3A2A33"
      fillOpacity="0.14"
      stroke="#3A2A33"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M145 68 C145 81 151 89 160 89 C169 89 175 81 175 68" stroke="#3A2A33" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M153 72 C154 71 156 71 157 72 M164 72 C165 71 167 71 168 72" stroke="#3A2A33" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M157 80 C159 82 162 82 164 80" stroke="#3A2A33" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M134 124 C136 104 146 96 160 96 C174 96 184 104 186 124" stroke="var(--theme-accent)" strokeWidth="1.8" strokeLinecap="round" />

    {/* Botanical flower right */}
    <path d="M214 128 C212 104 206 86 198 70" stroke="var(--theme-secondary)" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="198" cy="68" r="4" fill="var(--theme-accent)" fillOpacity="0.45" stroke="var(--theme-accent)" strokeWidth="1.2" />
  </svg>
);

// Home Circle of Care portrait: three women of varied ages, skin tones, and hairstyles
export const HomeCircleIllustration: React.FC<{ className?: string }> = ({
  className = 'w-44 h-28 shrink-0',
}) => (
  <svg viewBox="0 0 210 120" fill="none" className={className} aria-hidden="true">
    <circle cx="105" cy="60" r="54" stroke="var(--theme-border)" strokeWidth="1.2" strokeDasharray="3 3" />

    {/* Left: Elder woman with braided silver-streaked crown */}
    <circle cx="52" cy="64" r="24" fill="var(--theme-secondary-tint)" stroke="var(--theme-secondary)" strokeWidth="1.4" />
    <circle cx="52" cy="56" r="11" fill="#68402E" fillOpacity="0.24" stroke="#3A2A33" strokeWidth="1.5" />
    <path d="M40 52 C42 42 62 42 64 52" stroke="#6E656B" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M37 80 C40 71 45 68 52 68 C59 68 64 71 67 80" stroke="var(--theme-primary)" strokeWidth="1.5" strokeLinecap="round" />

    {/* Center: Woman in patterned headwrap */}
    <circle cx="105" cy="56" r="29" fill="var(--theme-surface)" stroke="var(--theme-primary)" strokeWidth="1.5" />
    <circle cx="105" cy="52" r="12" fill="#8C583E" fillOpacity="0.24" stroke="#3A2A33" strokeWidth="1.6" />
    <path
      d="M91 47 C92 33 103 28 113 31 C120 34 121 43 117 49 C108 45 99 45 91 47 Z"
      fill="var(--theme-accent)"
      fillOpacity="0.32"
      stroke="var(--theme-primary)"
      strokeWidth="1.6"
    />
    <path d="M86 78 C90 67 97 64 105 64 C113 64 120 67 124 78" stroke="var(--theme-primary)" strokeWidth="1.6" strokeLinecap="round" />

    {/* Right: Young woman with locs / braids */}
    <circle cx="158" cy="64" r="24" fill="var(--theme-surface-elevated)" stroke="var(--theme-accent)" strokeWidth="1.4" />
    <circle cx="158" cy="56" r="11" fill="#B57B5A" fillOpacity="0.24" stroke="#3A2A33" strokeWidth="1.5" />
    <path d="M146 53 C145 62 145 68 147 72 M170 53 C171 62 171 68 169 72 M148 45 C154 41 162 41 168 45" stroke="#3A2A33" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M143 80 C146 71 151 68 158 68 C165 68 170 71 173 80" stroke="var(--theme-accent)" strokeWidth="1.5" strokeLinecap="round" />

    {/* Small botanical leaf bottom */}
    <path d="M98 104 C104 98 110 98 114 104 C109 109 102 109 98 104 Z" fill="var(--theme-secondary)" fillOpacity="0.45" />
  </svg>
);

// Calm empty state / resting woman illustration (muted friendly option)
export const CalmEmptyIllustration: React.FC<{ muted?: boolean; className?: string }> = ({
  muted = false,
  className = 'w-40 h-28 mx-auto',
}) => {
  const strokeMain = muted ? '#534766' : 'var(--theme-primary)';
  const fillCircle = muted ? '#ECE8F1' : 'var(--theme-surface)';
  const leafColor = muted ? '#8FA89A' : 'var(--theme-secondary)';

  return (
    <svg viewBox="0 0 180 120" fill="none" className={className} aria-hidden="true">
      <circle cx="90" cy="60" r="46" fill={fillCircle} />
      <circle cx="90" cy="48" r="14" fill="#8C583E" fillOpacity="0.2" stroke="#3A2A33" strokeWidth="1.6" />
      <path d="M74 44 C76 32 88 28 98 32 C106 35 107 43 104 48" stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M84 48 C85 49 87 49 88 48 M93 48 C94 49 96 49 97 48" stroke="#3A2A33" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M68 88 C72 72 80 66 90 66 C100 66 108 72 112 88" stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" />
      {/* Botanical sprigs */}
      <path d="M40 92 C44 78 52 68 60 62" stroke={leafColor} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M140 92 C136 78 128 68 120 62" stroke={leafColor} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="60" cy="61" r="3" fill={leafColor} />
      <circle cx="120" cy="61" r="3" fill={leafColor} />
    </svg>
  );
};

// Circle of Care calm breathing exercise widget
export const BreathingCircle: React.FC<{ language: Language; muted?: boolean }> = ({
  language,
  muted = false,
}) => {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');
  const isSw = language === 'sw';

  useEffect(() => {
    if (!active) {
      setPhase('in');
      return;
    }
    const phases: ('in' | 'hold' | 'out')[] = ['in', 'hold', 'out'];
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % phases.length;
      setPhase(phases[idx]);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [active]);

  const phaseText = !active
    ? isSw
      ? 'Pumzi ya utulivu'
      : 'Calm breath'
    : phase === 'in'
    ? isSw
      ? 'Vuta pumzi polepole'
      : 'Breathe in gently'
    : phase === 'hold'
    ? isSw
      ? 'Tulia kidogo'
      : 'Hold softly'
    : isSw
    ? 'Toa pumzi polepole'
    : 'Breathe out slowly';

  const scaleClass = !active
    ? 'scale-100'
    : phase === 'in' || phase === 'hold'
    ? 'scale-110'
    : 'scale-95';

  const ringColor = muted ? '#8FA89A' : 'var(--theme-secondary)';
  const centerBg = muted ? '#ECE8F1' : 'var(--theme-surface)';

  return (
    <div
      className="rounded-3xl p-5 flex items-center justify-between gap-4 border"
      style={{
        backgroundColor: muted ? '#F5F2F8' : 'var(--theme-surface-elevated)',
        borderColor: muted ? '#D6CFE0' : 'var(--theme-border)',
      }}
    >
      <div className="space-y-1.5 min-w-0">
        <p className="text-base font-semibold text-[#3A2A33] font-display">
          {isSw ? 'Mduara wa Utulivu' : 'Circle of Care breathing'}
        </p>
        <p className="text-base text-[#5C4752] leading-relaxed">
          {phaseText}
        </p>
        <button
          type="button"
          onClick={() => setActive((v) => !v)}
          className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold border transition-colors"
          style={{
            backgroundColor: active ? (muted ? '#534766' : 'var(--theme-primary)') : 'transparent',
            borderColor: muted ? '#534766' : 'var(--theme-primary)',
            color: active ? '#FBF6F1' : (muted ? '#534766' : 'var(--theme-primary)'),
          }}
        >
          {active
            ? isSw
              ? 'Simamisha'
              : 'Pause'
            : isSw
            ? 'Anza kupumua'
            : 'Begin breathing'}
        </button>
      </div>

      <div className="relative w-24 h-24 flex items-center justify-center shrink-0" aria-hidden="true">
        <div
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-[2800ms] ease-in-out ${scaleClass}`}
          style={{
            backgroundColor: centerBg,
            border: `2px solid ${ringColor}`,
          }}
        >
          <div
            className="w-10 h-10 rounded-full"
            style={{ backgroundColor: ringColor, opacity: 0.45 }}
          />
        </div>
      </div>
    </div>
  );
};
