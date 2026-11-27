# STONAVA Icon System v1.6

116 independent 24×24 SVG icon designs; 5 variants each (580 SVG files), plus a single SVG sprite. This is a separate asset package, not a website replacement. All individual SVGs were authored as vectors, not cropped from the generated concept image. No external runtime dependencies or fonts required.

## Review
Open `START-HERE.html` locally. The reference PNG is a moodboard only. Actual production icons are in `icons/`. The concept's embossed effect is intentionally reduced in the vectors to preserve legibility. Metal version is a bronze gradient, not a 3D render. Social symbols are independently drawn recognizable marks, not verified official brand assets; use official assets instead if required by the respective brand rules.

## Integration priorities
1. Inspect the existing React application and existing icon usage. Preserve approved MONOLITH HERO, logo, animation, photographs, navigation behavior, i18n and functionality.
2. Use `icons/current/` for inline SVG or the provided `icons/stonava-sprite.svg` + `<use>`. `currentColor` inherits only in inline/sprite usage, not from the surrounding page when embedded as an external `<img>`. For external `<img>`, use `bronze`, `ivory`, `ink`, or `metal`.
3. Keep navigation/actions simple at 16–24 px; use metal or bronze only for selected larger service illustrations, 36–56 px. Avoid excessive glow, gradients, icon cards or motion. No need to display all 116 icons.
4. Copy only used variants into the production public directory (or use the small sprite). `integration/Icon.tsx` and scoped CSS are optional helpers, not a replacement for existing components. Confirm Vite base path. Preserve old IDs where still referenced or map explicitly.
5. For social links, show Facebook, Instagram and other networks only if a real, owner-confirmed profile URL exists. Never invent social links, company facts or guarantees. Tool/service icons are visual options, not confirmation that the company provides each service.
6. Icon-only controls must have accessible names on their buttons or links and at least 44 px hit targets; decorative icons use empty alt or aria-hidden. Statuses use text as well as color. Use success/error/warning colors only for semantic feedback.
7. Check desktop/mobile, focus and hover states, browser console and production build. Compare with the approved HERO. Commit to development branch only; do not deploy.

## Palette
Uses the earlier MONOLITH palette: ink #101214, surface #191d20, ivory #f5f3ef, bronze #b08d57, bronze-light #d3b184, focus #e4c49c. CurrentColor icons can follow existing CSS tokens.

## Limitations
Reference moodboard is a generated visual concept and is not an asset atlas. Vector assets are clean line illustrations with a separate metallic gradient variant. React integration and live-site testing must be performed in the actual STONAVA repository. No production changes were made.
