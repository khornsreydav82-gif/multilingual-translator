// Thin wrapper around the browser's built-in Web Speech API (SpeechSynthesis).
// No API key, no network call needed - runs entirely in the browser, using
// whichever voices the user's OS/browser has installed for that language.
export function speak(text, speechLangCode) {
  if (!('speechSynthesis' in window)) {
    throw new Error('Speech synthesis is not supported in this browser.');
  }
  if (!text || !text.trim()) return;

  window.speechSynthesis.cancel(); // stop anything currently speaking
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = speechLangCode;

  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) => v.lang === speechLangCode) || voices.find((v) => v.lang?.startsWith(speechLangCode.split('-')[0]));
  if (match) utterance.voice = match;

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

export function isSpeechSupported() {
  return 'speechSynthesis' in window;
}
