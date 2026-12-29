# Tanishgol — Portfolio

A personal portfolio built with React, Vite, and Tailwind CSS. Content lives in `src/data`, and the UI is composed from reusable components in `src/Components`.

## Overview

- Single-page portfolio with hero, about, skills, education, experience, projects, testimonials, and contact
- Light and dark themes with persisted preference
- GitHub Pages deployment under `/Tanishgol-Portfolio/`

## Tech stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- React Icons
- React Hot Toast

## Project structure

- `index.html` — document metadata and SEO tags
- `vite.config.js` — Vite config, including the GitHub Pages base path
- `src/main.jsx` — app entry and theme initialization
- `src/App.jsx` — page composition
- `src/Components/` — section and UI components
- `src/data/` — portfolio content
- `src/Assets/` — images and logos
- `public/Tanish_CV.pdf` — CV download

## Setup

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Deploy

```bash
npm run deploy
```

The production build uses the `/Tanishgol-Portfolio/` base path so assets and the CV download work on GitHub Pages.

## Updating content

- Edit files in `src/data/`
- Replace images in `src/Assets/`
- Replace the CV at `public/Tanish_CV.pdf`
