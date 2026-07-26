import React, { useState } from 'react';
import { Languages, ArrowLeftRight, Type, Image as ImageIcon, Loader2 } from 'lucide-react';
import LanguageSelect from './components/LanguageSelect.jsx';
import TextPanel from './components/TextPanel.jsx';
import ImagePanel from './components/ImagePanel.jsx';
import SpeakButton from './components/SpeakButton.jsx';
import api from './api/axios.js';
import { getLang } from './utils/languages.js';

export default function App() {
  const [inputMode, setInputMode] = useState('text'); // 'text' | 'image'
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('km');
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sourceLangObj = getLang(sourceLang);
  const targetLangObj = getLang(targetLang);

  async function handleTranslate() {
    if (!inputText.trim()) return;
    setLoading(true);
    setError('');
    setTranslatedText('');
    try {
      const res = await api.post('/translate', { text: inputText, source: sourceLang, target: targetLang });
      setTranslatedText(res.data.translatedText);
    } catch (err) {
      setError(err.response?.data?.message || 'Translation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function swapLanguages() {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
  }

  function handleExtractedText(text) {
    setInputText(text);
    setInputMode('text'); // jump back to the text tab so the user can review/edit before translating
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-2">
          <div className="w-9 h-9 bg-brand-600 rounded-lg flex items-center justify-center">
            <Languages className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-slate-800">Lingo</h1>
            <p className="text-xs text-slate-500">Type, upload, translate & listen - in dozens of languages</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Language selectors */}
        <div className="card">
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
            <LanguageSelect label="From" value={sourceLang} onChange={setSourceLang} />
            <button
              onClick={swapLanguages}
              className="btn-secondary !px-3 mb-0.5"
              title="Swap languages"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
            <LanguageSelect label="To" value={targetLang} onChange={setTargetLang} />
          </div>
        </div>

        {/* Input mode tabs */}
        <div className="flex gap-2">
          <button className={inputMode === 'text' ? 'tab-active' : 'tab-inactive'} onClick={() => setInputMode('text')}>
            <Type className="w-4 h-4 inline mr-1" /> Type Text
          </button>
          <button className={inputMode === 'image' ? 'tab-active' : 'tab-inactive'} onClick={() => setInputMode('image')}>
            <ImageIcon className="w-4 h-4 inline mr-1" /> Upload Image
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Input side */}
          <div className="card space-y-4">
            {inputMode === 'text' ? (
              <TextPanel text={inputText} onChange={setInputText} />
            ) : (
              <ImagePanel ocrLangCode={sourceLangObj.ocr} onExtractedText={handleExtractedText} />
            )}

            {inputMode === 'text' && (
              <div className="flex items-center gap-2">
                <button className="btn-primary flex-1" onClick={handleTranslate} disabled={loading || !inputText.trim()}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Languages className="w-4 h-4" />}
                  Translate
                </button>
                <SpeakButton text={inputText} speechLang={sourceLangObj.speech} label="" />
              </div>
            )}
          </div>

          {/* Output side */}
          <div className="card space-y-4">
            <label className="label">Translation</label>
            <div className="min-h-[144px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 whitespace-pre-wrap">
              {translatedText || <span className="text-slate-400">Translation will appear here...</span>}
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</div>}
            <SpeakButton text={translatedText} speechLang={targetLangObj.speech} label="Listen to translation" />
          </div>
        </div>

        {inputMode === 'image' && inputText && (
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">Extracted text (edit if needed, then translate)</label>
            </div>
            <TextPanel text={inputText} onChange={setInputText} />
            <button className="btn-primary w-full mt-3" onClick={handleTranslate} disabled={loading || !inputText.trim()}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Languages className="w-4 h-4" />}
              Translate
            </button>
          </div>
        )}
      </main>

      <footer className="text-center text-xs text-slate-400 py-6">
        Built with React, Tesseract.js OCR, and the Web Speech API
      </footer>
    </div>
  );
}
