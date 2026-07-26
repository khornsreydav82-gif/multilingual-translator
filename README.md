# Lingo - Multilingual Translator

A web app that translates text — typed or extracted from an uploaded image — into dozens of languages, and reads the result out loud.

## Features

- **Type & Translate** — type or paste text, pick source/target language, translate instantly
- **Image → Text (OCR)** — upload a photo of a sign, document, or menu; extracts the text automatically (runs fully in your browser, no API key needed)
- **Image → Description (AI)** — describes what's *in* a photo (for images with no text) using a free Hugging Face AI model, then translates the description
- **Text-to-Speech** — listen to either the original or the translated text, using your browser's built-in voices
- **18 languages** included by default (easy to extend — see `frontend/src/utils/languages.js`)

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | React + Vite + Tailwind | Fast dev experience, matches your other project |
| OCR | [Tesseract.js](https://tesseract.projectnaptha.com/) | Runs client-side in the browser — no server, no API key, works for text-in-images |
| Translation | [MyMemory API](https://mymemory.translated.net/doc/spec.php) | Free, no API key required, good for demos/light use |
| Image captioning | Hugging Face Inference API (`nlpconnect/vit-gpt2-image-captioning`) | Free tier, requires a free personal token |
| Text-to-Speech | Browser's built-in **Web Speech API** | Zero cost, zero setup, works offline |
| Backend | Node.js + Express | Small proxy server — keeps API calls off the client and avoids CORS issues |

## Project Structure

```
multilingual-translator/
├── backend/
│   ├── routes/translate.routes.js   # proxies to MyMemory translation API
│   ├── routes/caption.routes.js     # proxies to Hugging Face image captioning
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/               # LanguageSelect, TextPanel, ImagePanel, SpeakButton
    │   ├── utils/languages.js        # language list (translation code, speech code, OCR code)
    │   ├── utils/speech.js           # Web Speech API wrapper
    │   └── App.jsx
    └── .env.example
```

## Getting Started

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs on `http://localhost:5001`.

**Optional — enable "Describe Image":**
Get a free token at https://huggingface.co/settings/tokens (Read access is enough), then add it to `backend/.env`:
```
HUGGINGFACE_API_TOKEN=hf_xxxxxxxxxxxxxxxxxxxx
```
Without this, **everything else still works** (typing, translating, OCR, and speech) — only the "Describe Image" AI captioning feature needs it.

### 2. Frontend

In a new terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5174`.

## How to Use

1. **Choose your languages** at the top ("From" / "To"), or click the swap button to flip them
2. **Type Text tab** — type/paste text, click Translate, then click "Listen to translation" to hear it read aloud
3. **Upload Image tab**:
   - **Extract Text (OCR)** — for photos with text in them (signs, labels, documents). Extracted text drops into the text box for you to review before translating.
   - **Describe Image (AI)** — for photos *without* text, where you want a description (e.g. "a dog running on a beach") that then gets translated

## Notes on this environment

This was built in a sandboxed environment with no internet access, so `npm install` and live API calls could not be tested here. The code follows the official docs for each library/API used. Please run it locally and let me know if anything errors — happy to help debug.

## Limitations to know about

- **MyMemory translation API** has a daily quota per IP address (generous for personal/demo use, but not meant for high-traffic production use)
- **Tesseract.js OCR** downloads a small language-specific data file the first time you use each language — this needs internet access on first use, then it's cached
- **Text-to-Speech voice availability** depends on what's installed on your OS/browser — most languages have at least one voice on Windows/Mac/Chrome, but quality varies
- Text input is capped at 500 characters per translation request (keeps things fast and within the free API's limits)

## Possible Next Steps

- Add a translation history / saved phrases list
- Support longer text by automatically splitting into chunks
- Add a "camera capture" option (not just file upload) for mobile use
- Swap MyMemory for a paid API (e.g. DeepL, Google Cloud Translate) for higher quality/volume in production
