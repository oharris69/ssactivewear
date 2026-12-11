<!-- stardust:provenance
  writtenBy:        stardust:prototype/shape
  writtenAt:        2026-12-11T18:10:00Z
  page:             index
  pageUrl:          https://www.ssactivewear.com/
  againstDirection: stardust/direction.md (Active 2026-12-11T18:01:00Z)
  consumedBy:       impeccable:craft
  handsOff:         true (brief confirmation wait skipped; the brief is its own record)
  readArtifacts:
    - stardust/current/pages/index.json
    - stardust/current/pages/index.html
    - stardust/current/_brand-extraction.json
    - stardust/prototypes/index-improvements.md
    - DESIGN.md
    - DESIGN.json
    - stardust/direction.md
  stardustVersion:  0.37.2
  _provenance:
    capturedSourceLineage:
      - { section: header, source: "site-wide system-component — _brand-extraction.json#systemComponents[kind=header]; links from pages/index.html (Sign In /myaccount/login, Register /myaccount/register, Track Your Order /myaccount/trackyourorder, Help Center /helpcenter, Shop→/categories, Brands→/brands, Sale→/ps/sale, Explore→/ps/new, Resources→/marketing)" }
      - { section: hero, source: "captured .rm_hero (h1, lede, Get Started) + header Log in link; hero photo home-hero.57c31e6c.jpeg" }
      - { section: proof, source: "consolidates captured .rm_s1 (h2 + two paragraphs) and .rm_s2 stat grid (six figures) with its warehouse photo container-stats-block.67d77876.jpeg" }
      - { section: brands, source: "captured .rm_s4 (h2, paragraph, 12 brand SVG links /ps/<brand>) + nav link Shop All Brands → /brands" }
      - { section: compare, source: "captured .rm_s5 (h2, lede, The Alternative vs. S&S five rows)" }
      - { section: voices, source: "captured .rm_s3 testimonials (4 unique quotes, names, companies, Customer since, company logos)" }
      - { section: closing, source: "consolidates captured .rm_s2 GET STARTED band (label + line + Register Now/Login) and .rm_s6 (h2, paragraph, Register Today, s6.73841abc1.jpeg)" }
      - { section: footer, source: "site-wide system-component — _brand-extraction.json#systemComponents[kind=footer]; columns, newsletter, social, language, legal from pages/index.html" }
    antiTemplatePass:
      - { pattern: "hero composition", defaultReflex: "centered-stack hero with two-button CTA pair", alternatives: ["centered stack + solid/outline pair (captured-ish, SaaS silhouette)", "split 5/7 photo + copy", "full-bleed photo, left-anchored poster headline that overruns 8 columns, one button + text link, search kept in chrome"], picked: "full-bleed poster, left-anchored", rationale: "captured hero is already full-bleed photo + uppercase h1; scale-displacement of the captured headline is the brand move, the split layout would shrink the dugout photo (image-reuse contract: hero stays hero)" }
      - { pattern: "stat grid", defaultReflex: "3–4 number trust bar / 3×2 grid over dimmed photo (captured)", alternatives: ["horizontal trust bar", "count-up cards", "listing spec-sheet ledger: hairline-ruled rows, numeral at poster scale, full-sentence caption, photo as a separate column"], picked: "listing spec-sheet ledger (seed register: real-estate listing)", rationale: "'6M+ square feet of warehouse space' is literally a listing fact; the ledger makes the six figures the page spine instead of a decoration over a photo (improvements #4)" }
      - { pattern: "brand logo wall", defaultReflex: "static 6×2 tile grid (captured)", alternatives: ["static grid", "alphabetical text list", "continuous signage belt of the 12 captured logos, two rows in opposite directions, pause control, static grid under reduced motion"], picked: "signage belt", rationale: "carries the 'Nobody carries more' breadth claim as moving stock; register kinetic-display names marquees as a signature move; justified anti-toolbox hit in DESIGN.json" }
      - { pattern: "testimonials", defaultReflex: "slick arrow carousel (captured)", alternatives: ["carousel", "single large rotating quote", "static 2×2 quote grid, all four visible, logos as signatures"], picked: "static 2×2 grid", rationale: "improvements #3 — carousel hid 75% of proof behind clicks" }
      - { pattern: "comparison", defaultReflex: "two-column table with icons (captured)", alternatives: ["two-column table", "toggle between The Alternative and S&S", "row-paired ledger: problem in slate on paper, answer on a cobalt slab that slides in over it on scroll"], picked: "row-paired ledger with cobalt answer slabs", rationale: "keeps all ten statements visible (no toggle-hidden content) while making the S&S answer the dominant read" }
      - { pattern: "CTA bands", defaultReflex: "two separate cobalt/photo CTA bands (captured)", alternatives: ["keep both bands", "sticky CTA bar", "one closing band: GET STARTED display line + Discover What's Possible copy + screen-printer photo"], picked: "one closing band", rationale: "improvements #1/#2 — merge the two register asks, one canonical label" }
    substrateTransitions:
      default: "navy drench (#051c2c)"
      exceptions:
        - { section: proof, substrate: "cobalt (#003da5)", purpose: "the rising plate that carries the proof — the brand's second drench colour, captured on .rm_bg-cobalt" }
        - { section: "compare + voices (one contiguous run)", substrate: "paper (#ffffff)", purpose: "reading-heavy evidence (ten comparison statements, four quotes) on the captured light ground for legibility" }
    voiceClassification:
      - { section: header, classification: captured-verbatim, source: "pages/index.html nav + utility links + search placeholder" }
      - { section: hero, classification: captured-verbatim, copy: "TAKE YOUR VISION FURTHER / Welcome to S&S… / Get Started; 'Log in' is the captured header label 'Log in'" }
      - { section: proof, classification: captured-verbatim, copy: "S&S is leading the future of branded merchandise. / We challenge what's possible… / The result? … / six figures + captions verbatim" }
      - { section: brands, classification: captured-verbatim, copy: "Nobody carries more. Nobody curates better. / With 80+ brands… / 'Shop All Brands' (captured nav label)" }
      - { section: compare, classification: captured-verbatim, copy: "What Sets S&S Apart / The partner you need… / The Alternative / ten row statements" }
      - { section: voices, classification: captured-verbatim, copy: "What Our Customers Are Saying + 4 quotes" }
      - { section: closing, classification: "captured-verbatim + direction-authorized rewrite (CTA label only)", copy: "GET STARTED / Industry-leading brands, deep inventory, and the tools to grow your business. / Discover What's Possible / This is S&S… ; button label 'Get Started' replaces 'Register Now'/'Register Today' per improvements #2" }
      - { section: footer, classification: captured-verbatim, source: "pages/index.html footer" }
    signatureElements:
      - { kind: "hero photograph + uppercase display headline", capturedSource: "voice.heroImage (home-hero.57c31e6c.jpeg) + h1 TAKE YOUR VISION FURTHER 80px/700 uppercase", mechanism: "full-bleed photo with navy scrim; headline at poster scale, word wipe on load (cinematic)", fallback: "static full headline; reduced motion = no wipe" }
      - { kind: "site motif: navy brand-logo wall", capturedSource: "motifs.patterns 'navy brand-logo wall (12 white SVG tiles, 20px radius)'", mechanism: "signage belt (cinematic) / tile grid (static)", fallback: "static grid under reduced motion and no-JS" }
    surpriseTier_typeScaleYields: []
-->
---
slug: index
url: https://www.ssactivewear.com/
register: brand
surprise: medium
dominantDimension: composition/listing-ledger
---

# Page shape: index (home)

Surprise budget **medium**: one captured cliché (proof figures as a stat grid over a dimmed photo) is replaced by one move from the bank — **document-shape: listing spec-sheet ledger** (seed register "Real-estate listing"). Everything else is brand-faithful + the five improvements + signature preservation.

## Sections (in render order)

1. **header** (system role `header`, not sticky) — navy. Utility row right-aligned: Track Your Order, Help Center, Log in, Register. Main row: S&S logo (white fill) left, search pill "Style # or Keyword" (orange round submit), five catalogue links Shop / Brands / Sale / Explore / Resources. Search + nav are first-viewport IA priorities.
2. **hero** — full-bleed dugout photo (`home-hero.57c31e6c.jpeg`, eager + fetchpriority high) under a directional navy scrim. H1 `TAKE YOUR VISION FURTHER` at poster scale (display token), left-anchored, breaking over two to three lines; lede "Welcome to S&S…" at lead size, max 52ch; primary button **Get Started** → /myaccount/register; text link **Log in** → /myaccount/login. Height ~min(92vh, 860px).
3. **proof** (rising cobalt plate, `.post-hero`) — h2 "S&S is leading the future of branded merchandise." left at 7 columns; paragraph "We challenge…" right. Then the **listing ledger**: label row "The result?" + lead "The industry's best inventory. Supply chain excellence. Responsive customer service. And business tools that give them a nonstop advantage." Six ledger cells in a 3×2 grid separated by 1px steel rules: numeral at numeral scale (80+, 6M+, 99%, 46, 99.9%, 12.3M) + the captured caption sentence. The warehouse photo (`container-stats-block`) runs as a full-width letterbox strip (21:6) under the ledger, inside the plate.
4. **brands** — navy. h2 "Nobody carries more. Nobody curates better." (two lines, verbatim line break), paragraph "With 80+ brands…". Two-row belt of the 12 captured logos (tiles: navy-raised, 20px radius, slate border; each links to `/ps/<brand>` with the brand name as accessible label). Row 2 runs the other way. Pause/play button. Text link "Shop All Brands" → /brands.
5. **compare** — paper. h2 "What Sets S&S Apart" + lede. Header row: "The Alternative" vs the S&S logo. Five paired rows: left (slate on paper, with a small × glyph) problem title + line; right a cobalt slab with white title + mist line and a ✓ glyph.
6. **voices** — paper (continues). h2 "What Our Customers Are Saying". 2×2 grid of the four unique quotes, quote at title-ish size in navy, company logo, name + company, "Customer since YYYY" label. No carousel.
7. **closing** — navy with the screen-printer photo (`s6.73841abc1.jpeg`) as a right-hand full-height panel (left on mobile: stacked above). Label "GET STARTED" in display scale, line "Industry-leading brands, deep inventory, and the tools to grow your business." h2 "Discover What's Possible" + "This is S&S. Built around your success. Invested in your growth. Ready to help you take your vision further." Primary **Get Started**, text link **Log in**.
8. **footer** (system role `footer`) — navy. Three link columns (Resources, Support, This is S&S) with captured links; newsletter "We make your inbox look good." + line + email input + Subscribe; social (LinkedIn, Facebook, Instagram, YouTube); language (English / Spanish → es-us.ssactivewear.com / Learn More); legal row ©2026 S&S Activewear, LLC + Home, Privacy, Terms of Use, California Supply Chains Act, Canada Forced Labor Law, Site Map, Your Privacy Choices. Oversized S&S wordmark (logo SVG) at the very bottom (`.site-footer__wordmark`, wipe-up in cinematic).

## Layout strategy

- 12-col grid, `--max-width: 1400px` (captured cap), gutters 24px / 16px. Section padding 64 / 48 / 32 (balanced).
- Breakpoints: ≤ 1100px (ledger 2×3, compare stays paired), ≤ 768px (single column; nav collapses to the stock hamburger; ledger 1-up with numerals at 56px; closing photo stacks above copy), ≤ 640px rules for header/search.
- Links are absolute `https://www.ssactivewear.com/...` so the prototype works from file://.

## Key states

- Default only (static marketing page). Marquee paused state (button pressed). Reduced motion: belt becomes a wrapped static grid, counters show final values, no wipes.

## Interaction model

- Header nav: plain links (mega-menus are out of scope for the prototype; links go to the captured landing targets). Mobile: hamburger toggles the nav + utility links.
- Search: `<form role="search">` with labelled input; submit is not wired (source uses an ASP.NET postback) — noted in unsourced content.
- Brand belt: pause/play `<button aria-pressed>`; pauses on hover and on keyboard focus within.
- Newsletter: email input + Subscribe button, not wired (source posts to its own handler).

## Data attributes

- `header[data-section="header"][data-intent="navigate and search"][data-layout="contained"]`
- `section[data-section="hero"][data-intent="emotional hook + primary action"][data-layout="full-bleed"][data-media="image"]`
- `section[data-section="proof"][data-intent="prove scale"][data-layout="grid"][data-items="6"][data-media="image"]`
- `section[data-section="brands"][data-intent="show assortment breadth"][data-layout="edge-to-edge"][data-items="12"][data-interactive="carousel"]`
- `section[data-section="compare"][data-intent="differentiate"][data-layout="grid"][data-items="5"]`
- `section[data-section="voices"][data-intent="build trust"][data-layout="grid"][data-items="4"]`
- `section[data-section="closing"][data-intent="drive action"][data-layout="split-media"][data-media="image"]`
- `footer[data-section="footer"][data-intent="navigate"][data-layout="contained"]`

## Unsourced content (placeholder list)

(none — every literal value is captured.) Two behavioural gaps, not content: the search form and the newsletter form are not wired to an endpoint (the source uses server postbacks); recorded in `_provenance.unsourcedContent[]` as `behaviour-gap` entries so deploy wires them.

## Open questions for craft

- Numeral suffixes ("+", "M", "%") at full numeral size or at 60%? Resolve at render: suffix at 0.6em, baseline-aligned, so the digits carry.

## Render amendments (2026-12-11, after critique / audit / finish review)

- Proof: warehouse letterbox cut to 21:3 (3:1 mobile) and brightened — the captured source is a dark, motion-blurred 1400px image; position kept per the image-reuse contract.
- Ledger: 3×2 → 2×3 (≤1100px and 481–768px) → 1-up (≤480px); numerals at the numeral token (48px floor on phones).
- Hero: display capped at 14vh (≈126px at 1440×900) so the cobalt plate edge (64px) and the CTA stay in the first viewport; CTA visible at 1366×768.
- Voices h2 one step down (title scale) so compare stays the dominant paper band.
- Closing: "GET STARTED" restored verbatim as a poster line (h3, numeral size) over a 2px paper rule — no card; button keeps the canonical "Get Started".
- Footer: the whole S&S mark at the full 1400px wrap width (cinematic: wipe-up).
- Cinematic belt: tiles focusable once (duplicates inert); keyboard focus on a tile reflows the belt into a still grid; Pause button with fixed accessible name + aria-pressed after the rows.
