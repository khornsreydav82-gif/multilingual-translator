// Supported languages: translation code (ISO 639-1), display name,
// BCP-47 code for Web Speech API, and Tesseract.js OCR language code.
// Note: not every language has a good OCR trained-data pack in Tesseract,
// and speech synthesis voice availability depends on the user's OS/browser -
// we degrade gracefully in the UI if a voice isn't found.
export const LANGUAGES = [
  { code: 'en', name: 'English', speech: 'en-US', ocr: 'eng' },
  { code: 'km', name: 'Khmer (\u1781\u17d2\u1798\u17c2\u179a)', speech: 'km-KH', ocr: 'khm' },
  { code: 'fr', name: 'French', speech: 'fr-FR', ocr: 'fra' },
  { code: 'es', name: 'Spanish', speech: 'es-ES', ocr: 'spa' },
  { code: 'de', name: 'German', speech: 'de-DE', ocr: 'deu' },
  { code: 'zh', name: 'Chinese (Simplified)', speech: 'zh-CN', ocr: 'chi_sim' },
  { code: 'ja', name: 'Japanese', speech: 'ja-JP', ocr: 'jpn' },
  { code: 'ko', name: 'Korean', speech: 'ko-KR', ocr: 'kor' },
  { code: 'th', name: 'Thai', speech: 'th-TH', ocr: 'tha' },
  { code: 'vi', name: 'Vietnamese', speech: 'vi-VN', ocr: 'vie' },
  { code: 'ru', name: 'Russian', speech: 'ru-RU', ocr: 'rus' },
  { code: 'ar', name: 'Arabic', speech: 'ar-SA', ocr: 'ara' },
  { code: 'hi', name: 'Hindi', speech: 'hi-IN', ocr: 'hin' },
  { code: 'pt', name: 'Portuguese', speech: 'pt-PT', ocr: 'por' },
  { code: 'it', name: 'Italian', speech: 'it-IT', ocr: 'ita' },
  { code: 'id', name: 'Indonesian', speech: 'id-ID', ocr: 'ind' },
  { code: 'tr', name: 'Turkish', speech: 'tr-TR', ocr: 'tur' },
  { code: 'nl', name: 'Dutch', speech: 'nl-NL', ocr: 'nld' },
];

export function getLang(code) {
  return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
}
