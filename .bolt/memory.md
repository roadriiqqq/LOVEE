# Project memory

## Product intent & audience

- Arabic-language personal/celebratory single-page app (Vite + React) dedicated to a close friend «ريام» («ريومة»); gift-style page with a song and timed lyrics. Platonic friendship, not romance.
- Christmas-themed scene with a decorated tree as the dominant visual across intro, lyrics, and closing scenes.

## Brand personality & voice

- Warm, tender Gulf/Arabic dialect, intimate but platonic; playful nickname «ريومة».
- Avoid romantic phrasing («حبيبتي», «يا روحي»); prefer friendship phrasing («شفتج», «أجمل تفاصيل أيامي»).
- Poetic, sentimental tone acceptable between friends.

## Visual design & UX direction

- Dark Christmas palette via CSS variables/design tokens: deep blacks (#05070D, #090C14), navy/blues (#07152E, #0B2450, #1455A0, #287BDB), reds (#8B1428, #C51F36, #E53950), ice/snow accents (#A9D5FF, #F1F5FA). No cream/beige/ivory; white only for snow/star/ornaments.
- Cinematic background: black foundation, navy atmosphere, faint blue radial glow around tree, subtle red edge glows, snow/star particles, star-filled sky behind main scenes. Avoid flat black and excessive neon.
- Tree rendering: Three.js version was rejected by the user as ugly/crowded; replaced with a hand-crafted dense SVG illustration inspired by the user's reference image — filled triangular silhouette, layered dense green tiers, glowing grid texture, large readable ornaments, red garland, golden star, gifts, snowy base. Prefer clear intentional SVG art over heavy 3D for this project.
- Aesthetic priorities: legible silhouette, readable ornament sizes, restrained continuous animations only (no shaking/spinning); negative space around tree.
- Hierarchy: tree → star → garland/ornaments → atmosphere → particles → UI controls.
- RTL Arabic layout; buttons: red primary, deep blue secondary, blue borders, red hover; high-contrast snow-white text.
- Responsive: tree scales on mobile without clipping topper/snow base or horizontal overflow.

## Decisions, constraints & rationale

- Romantic wording reframed as friendship; song lyrics and their timings kept verbatim/untouched.
- Color transformation done via existing token names so components shift without breaking classes; petal system retuned to winter colors (PetalBurst).
- Girl illustration deleted; all three scenes use the shared tree via a dedicated component. SVG-era duplicate gradient IDs fixed via unique IDs per instance.
- Three.js removed entirely (code + dependencies) after user disliked the visual result; SVG approach is lighter and faster. TS/ESLint/production build pass.
- Reused existing architecture; Player, lyric sync, scroll lock, modals preserved; no backend.
- No in-session browser preview available; visual verification on device still pending user review.

## Open questions & assumptions

- Assumed lyrics stay verbatim; confirm if they need softening.
- Exact occasion (birthday? appreciation?) unconfirmed.
- New SVG tree awaits user visual review; further shape/ornament tweaks may follow.