# MBrowser 🌐📖

> A privacy-first web browser built for manga readers. Clean Zen-inspired UI, Brave-class ad blocking, and a powerful built-in manga reader mode with per-site adapters.

![MBrowser](https://img.shields.io/badge/status-alpha-orange) ![License](https://img.shields.io/badge/license-MIT-blue) ![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri-purple)

---

## ✨ Features

- 🛡️ **Privacy First** — Built-in ad blocking, tracker blocking, cosmetic filtering, and popup suppression tuned for manga sites
- 📖 **Manga Reader Mode** — One-click reader mode on any supported manga chapter page
- 📜 **Vertical / Paged Reading** — Smooth vertical scroll or click-to-advance with page counter (e.g., `1 / 68`)
- 🖥️ **Split View** — Browse in 75% while reading manga in 25% sidebar tile (or fullscreen portrait mode)
- ❤️ **Favorite Sites** — Pin sites like `asurascans.com` and set them to always open in reader mode
- 💾 **Reading Progress** — Auto-saves your last chapter, page, and scroll position per series
- 🎨 **Zen-Inspired UI** — Vertical sidebar tabs, workspaces, compact dark theme, optional light mode
- 🔌 **Per-Site Adapters** — JSON/TS config per manga site handles DOM differences, lazy loading, image extraction

---

## 🏗️ Architecture

```
MBrowser/
├── src/
│   ├── shell/          # Browser shell: sidebar, tabs, workspaces, themes
│   ├── reader/         # Manga reader engine: vertical feed, paged mode, controls
│   ├── adapters/       # Per-site adapters (AsuraScans, etc.)
│   ├── privacy/        # Ad/tracker/popup blocking layer
│   ├── state/          # Reading progress, favorites, settings persistence
│   └── utils/          # Shared helpers
├── public/
│   └── index.html
├── package.json
└── README.md
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

---

## 🔌 Adding a New Manga Site

Create a file in `src/adapters/sites/` following the adapter spec:

```ts
import { SiteAdapter } from '../types';

export const MySiteAdapter: SiteAdapter = {
  id: 'mysite',
  name: 'My Manga Site',
  baseUrl: 'https://mysite.com',
  isChapterPage: (url, doc) => { /* return true if this is a chapter */ },
  extractPages: async (doc, url) => { /* return ordered image URL array */ },
  extractChapterTitle: (doc) => { /* return string title */ },
  extractNextChapter: (doc) => { /* return URL or null */ },
  extractPrevChapter: (doc) => { /* return URL or null */ },
};
```

---

## 🗺️ Roadmap

- [x] Phase 0: Repo scaffold, adapter spec, reader engine prototype
- [ ] Phase 1: Shell UI — sidebar, tabs, favorites, dark theme
- [ ] Phase 2: Reader mode — vertical scroll, paged, controls, page counter
- [ ] Phase 3: Privacy layer — adblock, popup suppression, cosmetic filtering
- [ ] Phase 4: State — reading progress, favorites, settings
- [ ] Phase 5: Site adapters — AsuraScans, + more
- [ ] Phase 6: Split view & fullscreen portrait mode
- [ ] Phase 7: AI layer — translation, auto-chapter grouping (Gemma)

---

## 📄 License

MIT © likhith (Lolz365)
