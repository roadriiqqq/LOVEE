# Project memory

## Product intent & audience

- Arabic-language personal/celebratory single-page app (Vite + React) dedicated to a close friend «ريام» («ريومة»); gift-style page with a song and timed lyrics. Platonic friendship, not romance.
- Full visual identity: dark Christmas scene — SVG Christmas tree is the dominant visual across intro, lyrics, and closing scenes.

## Brand personality & voice

- Warm, tender Gulf/Arabic dialect, intimate but platonic; playful nickname «ريومة».
- Avoid romantic phrasing («حبيبتي», «يا روحي»); prefer friendship phrasing («شفتج», «أجمل تفاصيل أيامي»).
- Poetic, sentimental tone acceptable between friends.

## Visual design & UX direction

- Dark Christmas palette via CSS variables/design tokens: deep blacks (#05070D, #090C14), navy/blues (#07152E, #0B2450, #1455A0, #287BDB), reds (#8B1428, #C51F36, #E53950), ice/snow accents (#A9D5FF, #F1F5FA). No cream/beige/ivory; white only for snow/star/ornaments.
- Cinematic background: black foundation, navy atmosphere, faint blue radial glow around tree, subtle red edge glows, drifting snow/star particles, star-filled sky behind all main scenes. Avoid flat black and excessive neon.
- Tree (SVG), refined toward a user-provided reference image of a densely lit tree: clear triangular silhouette with dense full pine layers (not detached branches), small square glowing "grid light" texture details, more ornaments, red gradient garland, golden star topper, gifts around the snowy base. Gifts secondary to tree.
- Restrained continuous animations: star shimmer, light pulses, ornament glow, snow particles, garland light travel. No tree shaking/spinning.
- Hierarchy: tree → star → garland/ornaments → atmosphere → particles → UI controls; negative space around tree.
- RTL Arabic layout; buttons: red primary, deep blue secondary, blue borders, red hover; high-contrast snow-white text.
- Responsive: tree scales on mobile without clipping topper/snow base or horizontal overflow.

## Decisions, constraints & rationale

- Romantic wording reframed as friendship; song lyrics and their timings kept verbatim/untouched.
- Color transformation done via existing token names so components shift without breaking classes; petal system retuned to winter colors (PetalBurst).
- Girl illustration deleted; tree rendered in all three scenes via a dedicated component. Fixed duplicate SVG gradient IDs when the tree appears in multiple scenes (unique IDs per instance).
- Reused existing architecture; no new dependencies, no backend. Player, lyric sync, scroll lock, modals preserved; TS/ESLint/build pass.
- No in-session browser preview: visual verification on device still pending user review.

## Open questions & assumptions

- Assumed lyrics stay verbatim; confirm if they need softening.
- Exact occasion (birthday? appreciation?) unconfirmed.
- Balance of the dark theme and the new dense-tree look awaits user visual review against the reference image.