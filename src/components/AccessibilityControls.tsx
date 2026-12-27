import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Square, Volume2 } from 'lucide-react';
import { Language } from '../types/app';
import { TRANSLATIONS } from '../config/translations';

interface ReadAloudButtonProps {
  language: Language;
  text: string;
  compact?: boolean;
  className?: string;
}

export const ReadAloudButton: React.FC<ReadAloudButtonProps> = ({
  language,
  text,
  compact = false,
  className = '',
}) => {
  const [speaking, setSpeaking] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const isSw = language === 'sw';
  const t = TRANSLATIONS[language];

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggle = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatusNote(
        isSw
          ? 'Kisomaji cha sauti hakitumiki kwenye kivinjari hiki.'
          : 'Read aloud is not supported in this browser.'
      );
      return;
    }

    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    const cleanText = text.replace(/\s+/g, ' ').trim();
    if (!cleanText) return;

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = isSw ? 'sw-KE' : 'en-KE';
    utterance.rate = 0.95;

    const voices = synth.getVoices();
    const matchedVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(isSw ? 'sw' : 'en')
    );
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setStatusNote(null);
    setSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <div className={`inline-flex flex-col items-start gap-1 ${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        className={`rounded-full border inline-flex items-center gap-1.5 font-semibold transition-colors ${
          compact ? 'min-h-[40px] px-3.5 py-1.5 text-xs' : 'min-h-[44px] px-4 py-2 text-sm'
        }`}
        style={{
          backgroundColor: speaking ? '#9A4A32' : '#FFFCF8',
          borderColor: speaking ? '#9A4A32' : '#E6D8CC',
          color: speaking ? '#FFFFFF' : '#2B211D',
        }}
        aria-label={speaking ? t.common.stopReading : t.common.readAloud}
      >
        {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-4 h-4" />}
        <span>{speaking ? t.common.stopReading : t.common.readAloud}</span>
      </button>
      {statusNote && <span className="text-xs text-[#6B5A52]">{statusNote}</span>}
    </div>
  );
};

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface VoiceInputButtonProps {
  language: Language;
  onTranscript: (spokenText: string) => void;
  compact?: boolean;
  className?: string;
}

export const VoiceInputButton: React.FC<VoiceInputButtonProps> = ({
  language,
  onTranscript,
  compact = false,
  className = '',
}) => {
  const [listening, setListening] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const isSw = language === 'sw';
  const t = TRANSLATIONS[language];

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handleToggleMic = () => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setNote(
        isSw
          ? 'Kuweka maandishi kwa sauti hakitumiki kwenye kivinjari hiki. Tafadhali andika.'
          : 'Voice-to-text is not supported in this browser. You can type instead.'
      );
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = isSw ? 'sw-KE' : 'en-KE';
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onresult = (event) => {
        const chunks: string[] = [];
        for (let i = 0; i < event.results.length; i++) {
          const item = event.results[i]?.[0]?.transcript;
          if (item) chunks.push(item.trim());
        }
        const spoken = chunks.join(' ').trim();
        if (spoken) {
          onTranscript(spoken);
        }
      };

      recognition.onerror = () => {
        setListening(false);
        setNote(
          isSw
            ? 'Sauti haikurekodiwa. Hakikisha kipaza sauti kimeruhusiwa.'
            : 'Could not capture audio. Please check microphone permission.'
        );
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
      setNote(null);
      setListening(true);
      recognition.start();
    } catch {
      setListening(false);
      setNote(
        isSw
          ? 'Kipaza sauti hakikuweza kuanza.'
          : 'Could not start microphone.'
      );
    }
  };

  return (
    <div className={`inline-flex flex-col items-start gap-1 ${className}`}>
      <button
        type="button"
        onClick={handleToggleMic}
        aria-label={listening ? t.common.stopVoiceInput : t.common.voiceInput}
        title={listening ? t.common.stopVoiceInput : t.common.voiceInput}
        className={`rounded-full border inline-flex items-center justify-center gap-1.5 font-semibold transition-colors ${
          compact ? 'min-h-[44px] min-w-[44px] px-3 py-2 text-sm' : 'min-h-[44px] px-4 py-2 text-sm'
        }`}
        style={{
          backgroundColor: listening ? '#2B211D' : '#FFFCF8',
          borderColor: listening ? '#2B211D' : '#E6D8CC',
          color: listening ? '#FFFFFF' : '#2B211D',
        }}
      >
        {listening ? (
          <MicOff className="w-4 h-4 shrink-0 text-[#E2B04A]" />
        ) : (
          <Mic className="w-4 h-4 shrink-0 text-[#9A4A32]" />
        )}
        {!compact && (
          <span>{listening ? t.common.stopVoiceInput : t.common.voiceInput}</span>
        )}
      </button>
      {note && <span className="text-xs text-[#6B5A52]">{note}</span>}
    </div>
  );
};
