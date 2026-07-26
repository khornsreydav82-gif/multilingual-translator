import React, { useRef, useState } from 'react';
import { createWorker } from 'tesseract.js';
import { ImageUp, ScanText, Sparkles, Loader2, X } from 'lucide-react';
import api from '../api/axios.js';

export default function ImagePanel({ ocrLangCode, onExtractedText }) {
  const fileInputRef = useRef(null);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [mode, setMode] = useState('ocr'); // 'ocr' | 'caption'
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  function handleFile(file) {
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    setError('');
  }

  function clearImage() {
    setImageFile(null);
    setPreview(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function runOcr() {
    setBusy(true);
    setError('');
    setProgress(0);
    try {
      const worker = await createWorker(ocrLangCode, 1, {
        logger: (m) => {
          if (m.status === 'recognizing text') setProgress(Math.round(m.progress * 100));
        },
      });
      const { data } = await worker.recognize(imageFile);
      await worker.terminate();

      const extracted = data.text.trim();
      if (!extracted) {
        setError('No readable text was found in this image.');
      } else {
        onExtractedText(extracted);
      }
    } catch (err) {
      setError('OCR failed - try a clearer image, or a different OCR language.');
      console.error(err);
    } finally {
      setBusy(false);
    }
  }

  async function runCaption() {
    setBusy(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      const res = await api.post('/caption', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onExtractedText(res.data.caption);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to describe image.');
    } finally {
      setBusy(false);
    }
  }

  function handleProcess() {
    if (!imageFile) return;
    if (mode === 'ocr') runOcr();
    else runCaption();
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button className={mode === 'ocr' ? 'tab-active' : 'tab-inactive'} onClick={() => setMode('ocr')}>
          <ScanText className="w-4 h-4 inline mr-1" /> Extract Text (OCR)
        </button>
        <button className={mode === 'caption' ? 'tab-active' : 'tab-inactive'} onClick={() => setMode('caption')}>
          <Sparkles className="w-4 h-4 inline mr-1" /> Describe Image (AI)
        </button>
      </div>

      {!preview ? (
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl py-10 cursor-pointer hover:border-brand-500 hover:bg-brand-50/30 transition-colors">
          <ImageUp className="w-8 h-8 text-slate-400 mb-2" />
          <span className="text-sm text-slate-500">Click to upload an image, or drag & drop</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </label>
      ) : (
        <div className="relative">
          <img src={preview} alt="preview" className="max-h-64 rounded-lg mx-auto border border-slate-200" />
          <button onClick={clearImage} className="absolute top-2 right-2 bg-white/90 rounded-full p-1 shadow hover:bg-white">
            <X className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      )}

      {error && <div className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</div>}

      <button className="btn-primary w-full" onClick={handleProcess} disabled={!imageFile || busy}>
        {busy ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            {mode === 'ocr' ? `Reading image... ${progress}%` : 'Analyzing image...'}
          </>
        ) : (
          <>{mode === 'ocr' ? 'Extract Text' : 'Describe Image'}</>
        )}
      </button>

      {mode === 'caption' && (
        <p className="text-xs text-slate-400">
          Requires a free Hugging Face API token configured on the backend (see README). OCR mode works without any setup.
        </p>
      )}
    </div>
  );
}
