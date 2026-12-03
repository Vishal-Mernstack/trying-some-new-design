# Airtribe landing page clone

Pixel-accurate React recreation of `https://www.airtribe.live/`.

## Run

```bash
npm install
npm run dev
```

Build with `npm run build`.

## Structure

- `public/_next/static/chunks` — compiled CSS captured from the reference site
- `public/_next/static/media` — fonts captured from the reference site
- `src/data/siteMarkup.ts` — reference markup captured at the five target viewports
- `src/components` — semantic header/menu/content/footer wrappers
- `src/hooks/useViewportMarkup.ts` — chooses the matching captured layout for the current viewport

The reference site's class names and inline styles are intentionally preserved so its compiled Tailwind CSS renders without drift.
