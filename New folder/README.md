# ALNOOR — The Quran Experience

A responsive digital platform for exploring the Holy Quran and all 114 Surahs, featuring Uthmani Arabic script, multiple translations, verse-by-verse audio recitations, daily reflection, and local bookmarking.

## Features

- Complete traditional 114-Surah directory arranged in four chronological columns (`1–29`, `30–58`, `59–87`, `88–114`) on desktop, two on tablet, and one on mobile
- Instant Surah search by English name, Arabic script, or chapter number, plus alphabetical and bookmark filtering
- Dedicated Surah reading experience with RTL Arabic typography (`Amiri Quran`), translation selector, Arabic font sizing, verse-by-verse audio playback, copy-verse, and `localStorage` bookmarks
- Verified Quran text, translations, and recitations powered by the public [AlQuran Cloud API](https://alquran.cloud/api) with modular client code in `src/services/quranApi.ts` and graceful offline/error states
- Accessible keyboard navigation, `prefers-reduced-motion` support, SEO metadata, and static Netlify & Hostinger readiness

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The production bundle is generated in the `dist/` directory.

## Deploying to Netlify (Direct Upload)

1. Run `npm run build` to generate the `dist/` folder (all static images, `index.html`, and `_redirects` are bundled inside `dist/`).
2. Open [Netlify Drop](https://app.netlify.com/drop) (or your site's **Deploys** tab in Netlify) and drag and drop the `dist/` folder directly.
3. `dist/_redirects` (`/* /index.html 200`) ensures direct links like `/surah/36` resolve cleanly without 404 errors.
4. If deploying from a Git repository instead, `netlify.toml` is already configured with `command = "npm run build"` and `publish = "dist"`.

## Deploying to Hostinger

1. Run `npm run build` locally to generate the `dist/` folder.
2. Upload the **contents** of the `dist/` folder into your Hostinger domain's `public_html/` directory (via File Manager or FTP/SFTP).
3. Ensure the included `.htaccess` file (copied automatically from `public/.htaccess` into `dist/.htaccess`) is present inside `public_html/` so SPA routes resolve cleanly to `index.html`.
4. Confirm HTTPS is enabled in Hostinger hPanel so external API calls to `https://api.alquran.cloud` and recitation streams work cleanly.
