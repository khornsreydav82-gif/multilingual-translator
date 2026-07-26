import React from 'react';

export default function TextPanel({ text, onChange, placeholder }) {
  return (
    <div>
      <label className="label">Text to translate</label>
      <textarea
        className="input"
        rows={6}
        maxLength={500}
        placeholder={placeholder || 'Type or paste text here...'}
        value={text}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="text-xs text-slate-400 mt-1 text-right">{text.length} / 500</p>
    </div>
  );
}
