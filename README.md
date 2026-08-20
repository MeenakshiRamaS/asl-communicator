# ASL Communicator

A browser-only 2-way ASL communication prototype built with React + Vite, designed for GitHub Pages hosting.

## Implemented Architecture

### Mode 1: Hearing → Deaf
- Web Speech API hook (`src/hooks/useSpeechRecognition.js`) for live transcription.
- ASL gloss parser (`src/utils/aslGloss.js`) that strips filler words and reorders tokens.
- Three.js avatar player (`src/components/AvatarPlayer.jsx`) with queue-based token playback.

### Mode 2: Deaf → Hearing
- Webcam capture + MediaPipe Hand Landmarker (`src/hooks/useSignToSpeech.js`).
- Lightweight client-side classifier scaffold using TensorFlow.js (`src/utils/classifyGesture.js`).
- Speech output via `window.speechSynthesis` when confidence is above threshold.

## Project Setup

```bash
npm install
npm run dev
```

## Validation Commands

```bash
npm run test
npm run lint
npm run build
```

## GitHub Pages

- Vite base path is configured to `/asl-communicator/` in `vite.config.js`.
- Deployment workflow is in `.github/workflows/deploy.yml`.

## PWA Assets

- Manifest: `public/manifest.json`
- Service worker: `public/sw.js`
