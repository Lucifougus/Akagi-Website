# Project memory

## Product intent & audience

- Interactive personal portfolio themed around **Akagi / "Red Rose"** from *Silver Palace* — dancer/assassin tied to House Flora ("The Rose as an Engine of War").
- Owner identifies with the character; the British femboy theme is essential and must stay highly visible, never dropped or watered down.
- Sections: sticky nav, Hero (title **AKAGI**, styled silver→crimson), Dossier/About, filterable Portfolio grid + detail modal, Wardrobe lookbook, Tea Room mood switcher, Contact/Calling Card.
- Built in phases; current phase: layout/colors/typography, with wardrobe filters added. A dedicated animation pass is deferred. Must be publish-ready as a static site after each phase.

## Brand personality & voice

- British aristocratic gaslamp charm fused with *Silver Palace* canon: Midsummer Night's Ballroom, House Flora, Ignis, Saviour, black echelon.
- Soft femboy elegance is a hard requirement — expressed via ribbons, waistcoats, thigh-highs, softness, tea, and ballroom styling, not just copy.
- Crimson roses are the central symbol; copy is playful, refined, British-flavored.

## Visual design & UX direction

- Palette: midnight velvet `#0B0D14`, dark mahogany-slate backgrounds, brushed silver `#C8D0DF` borders, crimson rose `#B81D3A` accents, blush pink `#F2A6B8` highlights.
- Type: Playfair Display for headings, Inter for body.
- Ornaments: silver/red-rose filigree corners, lace dividers, clockwork gears, lantern-glow hovers; wax-seal badge via lucide `Flower` (no `Seal` icon exists).
- Hero title "AKAGI" as a display treatment with silver-to-crimson gradient styling.
- Imagery must use **real Red Rose game artwork** from wiki/character reference sources — NOT Pinterest ("AI modified") and NOT generic stock portraits. Hero image must be a clean splash-art crop with **no small embedded text** in the artwork.
- Portfolio: 3-column filterable grid (All / Featured / Creative / Personal), thin silver frames, rose hover accents, modal with tags + live link.
- Wardrobe lookbook has its own mood filter: **All / Soft / Ballroom / Black Echelon**.
- Tea switcher shifts ambient glow: crimson, blush, moonlight silver.
- Fully responsive; simple hover states only until the animation pass.

## Decisions, constraints & rationale

- Framework: Vite + React, Tailwind, lucide-react icons, `@/` path alias; no extra UI/icon packages (per `.bolt/prompt`).
- Earlier generic Victorian-detective direction was rejected — the correct reference is the Silver Palace character via her wiki.
- User asked for: cleaner hero image (no small text), AKAGI as title with cool font/color, stronger femboy theme, and more features — addressed via title restyle, splash-art swap, wardrobe filter.
- Data cards store tag lists; missing commas after tag arrays caused build errors once — validate array syntax in card data.
- Contact form is client-side only with a confirmation state; socials as Discord, X/Twitter, Instagram, TikTok buttons. No authentication or secrets involved.

## Open questions & assumptions

- Content (bio, project details, live links) is placeholder until the user supplies real copy.
- "Animation pass" is a confirmed future phase — scope/timing TBD.
- Exact canon details beyond wiki-summary facts may need verification if deeper references are added.