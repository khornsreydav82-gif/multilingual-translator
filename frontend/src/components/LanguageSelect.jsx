import React from 'react';
import { LANGUAGES } from '../utils/languages.js';

export default function LanguageSelect({ label, value, onChange }) {
  return (
    <div>
      {label && <label className="label">{label}</label>}
      <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>{l.name}</option>
        ))}
      </select>
    </div>
  );
}
