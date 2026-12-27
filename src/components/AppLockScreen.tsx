import React, { useState } from 'react';
import { Lock, StickyNote } from 'lucide-react';
import { Language } from '../types/app';
import { APP_CONFIG } from '../config/appConfig';
import { DISCREET_NOTES_PALETTE } from '../config/theme';

interface AppLockScreenProps {
  language: Language;
  expectedPin: string;
  discreetMode: boolean;
  onUnlock: () => void;
  onQuickExit: () => void;
}

export const AppLockScreen: React.FC<AppLockScreenProps> = ({
  language,
  expectedPin,
  discreetMode,
  onUnlock,
  onQuickExit,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const isSw = language === 'sw';

  const handleDigit = (d: string) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      if (next === expectedPin) {
        onUnlock();
      } else {
        setError(true);
        setTimeout(() => setPin(''), 400);
      }
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{
        backgroundColor: discreetMode ? DISCREET_NOTES_PALETTE.bg : 'var(--theme-bg)',
      }}
    >
      <div
        className="w-full max-w-sm rounded-3xl border p-6 space-y-6 text-center"
        style={{
          backgroundColor: discreetMode ? '#F7F7F7' : 'var(--theme-surface)',
          borderColor: discreetMode ? DISCREET_NOTES_PALETTE.border : 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onQuickExit}
            className="min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold border"
            style={{
              backgroundColor: discreetMode ? '#EFEFEF' : '#FFFCF8',
              borderColor: discreetMode ? '#CCCCCC' : '#E6D8CC',
              color: discreetMode ? '#333333' : '#2B211D',
            }}
          >
            {isSw ? 'Toka haraka' : 'Quick exit'}
          </button>
        </div>

        <div
          className="w-14 h-14 rounded-full mx-auto flex items-center justify-center"
          style={{
            backgroundColor: discreetMode ? '#E2E2E2' : '#F1DFD5',
            color: discreetMode ? '#333333' : '#9A4A32',
          }}
        >
          {discreetMode ? <StickyNote className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
        </div>

        <div>
          <h1
            className={`text-xl font-semibold ${discreetMode ? 'font-sans text-[#333333]' : 'font-display text-[#2B211D]'}`}
          >
            {discreetMode ? APP_CONFIG.discreetTitle : APP_CONFIG.workingTitle}
          </h1>
          <p className="text-base mt-1" style={{ color: discreetMode ? '#5E5E5E' : '#6B5A52' }}>
            {isSw ? 'Weka PIN yako ya tarakimu 4' : 'Enter your 4-digit PIN to open'}
          </p>
        </div>

        <div className="flex justify-center gap-3">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="w-4 h-4 rounded-full border-2 transition-colors"
              style={{
                backgroundColor:
                  pin.length > idx
                    ? discreetMode
                      ? '#333333'
                      : 'var(--theme-primary)'
                    : 'transparent',
                borderColor: error
                  ? '#7A3824'
                  : pin.length > idx
                  ? discreetMode
                    ? '#333333'
                    : 'var(--theme-primary)'
                  : discreetMode
                  ? '#999999'
                  : '#E6D8CC',
              }}
            />
          ))}
        </div>

        {error && (
          <p className="text-sm font-bold text-[#7A3824]">
            {isSw ? 'PIN si sahihi. Jaribu tena.' : 'Incorrect PIN. Please try again.'}
          </p>
        )}

        <div className="grid grid-cols-3 gap-3 max-w-[240px] mx-auto">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((key, i) => {
            if (!key) return <div key={i} />;
            if (key === 'del') {
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPin((p) => p.slice(0, -1))}
                  className="min-h-[52px] rounded-full text-sm font-semibold"
                  style={{ color: discreetMode ? '#5E5E5E' : '#6B5A52' }}
                >
                  {isSw ? 'Futa' : 'Del'}
                </button>
              );
            }
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleDigit(key)}
                className="min-h-[52px] rounded-full text-lg font-semibold tabular-nums border"
                style={{
                  backgroundColor: discreetMode ? '#EFEFEF' : '#F7F1EA',
                  borderColor: discreetMode ? '#CCCCCC' : '#E6D8CC',
                  color: discreetMode ? '#333333' : '#2B211D',
                }}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
