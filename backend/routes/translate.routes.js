const express = require('express');
const router = express.Router();

// Free, keyless translation via the MyMemory Translation API.
// Docs: https://mymemory.translated.net/doc/spec.php
// Good for demos / light traffic. Has a daily quota per IP (~5000 words/day
// anonymously, more if you pass an email query param).
router.post('/', async (req, res) => {
  const { text, source = 'en', target = 'km' } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ message: 'text is required' });
  }
  if (text.length > 500) {
    return res.status(400).json({ message: 'Text is too long for a single request (max 500 chars). Try splitting it up.' });
  }

  try {
    const langpair = `${source}|${target}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langpair)}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Translation provider responded with ${response.status}`);
    }
    const data = await response.json();

    const translatedText = data?.responseData?.translatedText;
    if (!translatedText) {
      throw new Error('No translation returned');
    }

    res.json({
      translatedText,
      source,
      target,
      raw: { matchQuality: data.responseData.match },
    });
  } catch (err) {
    console.error('Translate error:', err.message);
    res.status(502).json({ message: 'Translation service is currently unavailable. Please try again shortly.' });
  }
});

module.exports = router;
