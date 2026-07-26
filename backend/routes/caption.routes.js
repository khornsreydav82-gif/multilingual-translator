const express = require('express');
const multer = require('multer');
const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 6 * 1024 * 1024 }, // 6MB
});

// Describes the contents of an uploaded image in English, using a free
// Hugging Face Inference API model. Requires HUGGINGFACE_API_TOKEN in .env
// (free to create at https://huggingface.co/settings/tokens).
const HF_MODEL = 'nlpconnect/vit-gpt2-image-captioning';

router.post('/', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'An image file is required (field name: "image")' });
  }

  const token = process.env.HUGGINGFACE_API_TOKEN;
  if (!token) {
    return res.status(503).json({
      message: 'Image description is not configured. Add HUGGINGFACE_API_TOKEN to backend/.env to enable this feature. (OCR and text translation work without it.)',
    });
  }

  try {
    const response = await fetch(`https://api-inference.huggingface.co/models/${HF_MODEL}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': req.file.mimetype || 'application/octet-stream',
      },
      body: req.file.buffer,
    });

    if (response.status === 503) {
      // Model is "cold" and loading on Hugging Face's side - ask the user to retry shortly.
      return res.status(503).json({ message: 'The AI model is warming up on the server. Please try again in about 20 seconds.' });
    }
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Hugging Face API error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const caption = Array.isArray(data) ? data[0]?.generated_text : data?.generated_text;
    if (!caption) throw new Error('No caption returned from model');

    res.json({ caption });
  } catch (err) {
    console.error('Caption error:', err.message);
    res.status(502).json({ message: 'Image description service is currently unavailable. Please try again shortly.' });
  }
});

module.exports = router;
