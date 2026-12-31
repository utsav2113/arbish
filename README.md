# Maryam — Some People Leave a Little Goodness Behind

A small illustrated digital book in eight chapters. React, TypeScript, GSAP and hand-built SVG; strictly 2D.

```bash
npm install
npm run dev      # local preview
npm run build    # production site in dist/
```

- `src/chapters` – one file per chapter, each with its own copy, layout and timeline
- `src/art` – the illustration system: botanicals, geometric patterns, Nastaliq outlines, signature
- `src/components` – cover, spine navigation, contents page
- `src/lib` – motion helpers, chapter list, the generative music (synthesised, no audio files)

`dist/` is a static site with relative paths, so it can be hosted from any folder.
Nastaliq lettering is outlined from Noto Nastaliq Urdu (SIL Open Font License).
