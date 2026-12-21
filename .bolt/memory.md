# Project memory

## Product intent & audience

- Arabic-language personal/celebratory single-page app (Vite + React) dedicated to a close friend «ريام» («ريومة»); gift-style page with a song and timed lyrics. Platonic friendship, not romance.
- Christmas-themed scene with a 3D tree as the dominant visual across intro, lyrics, and closing scenes.

## Brand personality & voice

- Warm, tender Gulf/Arabic dialect, intimate but platonic; playful nickname «ريومة».
- Avoid romantic phrasing («حبيبتي», «يا روحي»); prefer friendship phrasing («شفتج», «أجمل تفاصيل أيامي»).
- Poetic, sentimental tone acceptable between friends.

## Visual design & UX direction

- Dark Christmas palette via CSS variables/design tokens: deep blacks (#05070D, #090C14), navy/blues (#07152E, #0B2450, #1455A0, #287BDB), reds (#8B1428, #C51F36, #E53950), ice/snow accents (#A9D5FF, #F1F5FA). No cream/beige/ivory; white only for snow/star/ornaments.
- Cinematic background: black foundation, navy atmosphere, faint blue radial glow around tree, subtle red edge glows, snow/star particles, star-filled sky behind main scenes. Avoid flat black and excessive neon.
- Tree evolved from SVG to a procedural Three.js scene (lazy-loaded): 9 nested tiers, curved branches, needles via `InstancedMesh`, custom shader for motion/color, internal/external particles, animated helix garland, glass ornaments, 3D golden star, gifts, snowy ground, blue/red/gold lighting, OrbitControls with slow auto-rotation.
- Restrained continuous animations only; no tree shaking/spinning.
- Hierarchy: tree → star → garland/ornaments → atmosphere → particles → UI controls; negative space around tree.
- RTL Arabic layout; buttons: red primary, deep blue secondary, blue borders, red hover; high-contrast snow-white text.
- Responsive: tree scales on mobile without clipping topper/snow base or horizontal overflow.

## Decisions, constraints & rationale

- Romantic wording reframed as friendship; song lyrics and their timings kept verbatim/untouched.
- Color transformation done via existing token names so components shift without breaking classes; petal system retuned to winter colors (PetalBurst).
- Girl illustration deleted; all three scenes use the shared tree via a dedicated component. SVG-era duplicate gradient IDs fixed via unique IDs per instance (now superseded by 3D scene).
- Three.js scene split into a lazy-loaded chunk to cut main-bundle size; only a chunk-size warning for Three.js remains. TS/ESLint/build pass.
- Reused existing architecture; Player, lyric sync, scroll lock, modals preserved; no backend.
- No in-session browser preview available; visual verification on device still pending user review.

## Open questions & assumptions

- Assumed lyrics stay verbatim; confirm if they need softening.
- Exact occasion (birthday? appreciation?) unconfirmed.
- Performance tradeoff of the Three.js bundle and the visual result of the 3D tree (vs. the user-provided reference image of a densely lit tree) await user review; potential fallback to lighter rendering if needed.