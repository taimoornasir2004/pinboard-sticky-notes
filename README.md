# Pinboard — Sticky Notes App

A Google Keep–style sticky notes app built with React + Vite + Tailwind CSS, styled as an actual corkboard with pinned paper notes.

## Features
- Add and delete notes (with a pin-in / pop-out animation)
- Notes persist in `localStorage` — refresh and they're still there
- Responsive masonry grid (1 → 4 columns depending on screen size)
- Voice-to-text note taking via the Web Speech API (mic button in the composer)
- 5 paper colors, each paired with a matching pin color, random slight rotation per note

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Vercel
```bash
npm i -g vercel
vercel
```
Or connect the GitHub repo directly in the Vercel dashboard — it auto-detects Vite.

## Notes on the voice-to-text challenge
Uses the browser's built-in `SpeechRecognition` / `webkitSpeechRecognition` API (Chrome/Edge support it well; Safari support is partial). If the browser doesn't support it, the mic button simply doesn't render — no crash, no dead button.
