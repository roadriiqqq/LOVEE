# Project memory

## Product intent & audience

- Arabic-language personal/celebratory single-page app (Vite + React) dedicated to a close friend «ريام» («ريومة»); gift-style page with a song and timed lyrics. Relationship is platonic friendship, not romance.
- Latest direction: full visual transformation into a dark Christmas scene — girl illustration replaced by a detailed SVG Christmas tree as the dominant visual across intro, lyrics, and closing scenes.

## Brand personality & voice

- Warm, tender Gulf/Arabic dialect, intimate but platonic; playful nickname «ريومة».
- Avoid romantic phrasing («حبيبتي», «يا روحي»); prefer friendship phrasing («شفتج», «أجمل تفاصيل أيامي»).
- Poetic, sentimental tone acceptable between friends.

## Visual design & UX direction

- Dark Christmas palette (defined as CSS variables/design tokens): deep blacks (#05070D, #090C14), navy/blues (#07152E, #0B2450, #1455A0, #287BDB), reds (#8B1428, #C51F36, #E53950), ice/snow accents (#A9D5FF, #F1F5FA). No cream/beige/ivory may remain in the UI; intentional white only for snow/star/ornaments.
- Cinematic background: black foundation, navy atmosphere, faint blue radial light around tree, subtle red edge glows, drifting snow/star particles. Avoid flat black and avoid excessive neon.
- Christmas tree (SVG) composition: golden 5-point star topper with shimmer/sparkles, four pine foliage layers, red spiral garland with moving light pulse, ~19 glass ornaments (red/gold/blue/pink/sky/white), 4 wrapped gifts (purple/green/red/blue) with ribbons/bows, elliptical snow base with sparkles. Gifts secondary to tree.
- Restrained continuous animations: star shimmer, light pulses, ornament glow, snow particles, subtle foliage movement, garland light travel. No tree shaking/spinning; lightweight.
- Hierarchy: tree → star → garland/ornaments → atmosphere → particles → UI controls. Negative space around tree; snow particles/atmosphere must not obscure it.
- RTL Arabic layout; buttons: red for primary, deep blue for secondary, blue borders, red hover highlights; high-contrast snow-white text.
- Responsive: tree scales naturally on mobile (no clipping topper/snow base, no horizontal overflow, controls preserved); no cropping.

## Decisions, constraints & rationale

- Romantic wording reframed as friendship; song lyrics and their timings kept verbatim/untouched.
- Color transformation done via existing token names so all components shift without breaking classes; snow-white particle system replaced the old petals (PetalBurst retuned to winter colors).
- Reused existing architecture; girl illustration deleted; tree rendered in all three scenes via a dedicated component; no new dependencies, no backend.
- All existing functionality (player, lyric sync, scroll lock, modals) preserved; build passes.

## Open questions & assumptions

- Assumed song lyrics stay verbatim; confirm if they too need softening.
- Exact occasion (birthday? appreciation?) unconfirmed.
- Lighting balance of the new dark theme awaits user visual review (screenshot capture not possible in-session).