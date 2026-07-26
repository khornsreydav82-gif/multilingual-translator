import React, { useState } from 'react';
import { Volume2, Loader2 } from 'lucide-react';
import { speak, isSpeechSupported } from '../utils/speech.js';

export default function SpeakButton({ text, speechLang, label = 'Listen' }) {
  const [speaking, setSpeaking] = useState(false);
  const supported = isSpeechSupported();

  function handleClick() {
    if (!text?.trim()) return;
    setSpeaking(true);
    try {
      speak(text, speechLang);
    } finally {
      // SpeechSynthesis has no reliable short-delay "started" event across browsers,
      // so we just reset the button state after a beat.
      setTimeout(() => setSpeaking(false), 800);
    }
  }

  if (!supported) return null;

  return (
    <button className="btn-secondary" onClick={handleClick} disabled={!text?.trim()}>
      {speaking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Volume2 className="w-4 h-4" />}
      {label}
    </button>
  );
}
