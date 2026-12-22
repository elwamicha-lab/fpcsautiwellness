import React from 'react';
import { StickyNote } from 'lucide-react';
import { Language } from '../types/app';
import { DISCREET_NOTES_PALETTE } from '../config/theme';

interface DiscreetSplashProps {
  language: Language;
  onContinue: () => void;
}

export const DiscreetSplash: React.FC<DiscreetSplashProps> = ({ language, onContinue }) => {
  const isSw = language === 'sw';

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: DISCREET_NOTES_PALETTE.bg, color: DISCREET_NOTES_PALETTE.text }}
    >
      <div className="w-full max-w-sm rounded-3xl bg-[#F7F7F7] border border-[#CCCCCC] p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#E2E2E2] text-[#333333] mx-auto flex items-center justify-center">
          <StickyNote className="w-8 h-8" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold text-[#333333] font-sans">Notes</h1>
          <p className="text-base text-[#5E5E5E]">
            {isSw
              ? 'Hali ya siri imewashwa. Kichwa na ikoni vimebadilishwa kuwa Notes.'
              : 'Discreet mode is active. App title, tab icon and splash screen appear as neutral Notes.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onContinue}
          className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#4A4A4A] hover:bg-[#333333] text-[#FBF6F1] text-base font-semibold"
        >
          {isSw ? 'Fungua Notes' : 'Open Notes'}
        </button>
      </div>
    </div>
  );
};
