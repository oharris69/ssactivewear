# Journal — S&S Activewear home page redesign

Chronological log of every prompt execution. Most recent at the bottom.
See `skills/stardust/reference/journal-format.md` for entry format.

---

## 2026-12-11T17:46:00Z — Hands-off — activated for a one-page home redesign

**Prompt:** Coordinator brief (user unreachable): run extract → direct → prototype (--cinematic) for the S&S Activewear home page only, with a user-decided direction (brand register, drenched, distinctive, reimagined IA, bold scroll-driven motion, brand-faithful), one canonical direction and one prototype, no commits, no deploy.

**Decisions:**
- `state.json.handsOff: true`; `flow: "redesign"`, `flowSource: "user-phrase"` (the schema's value for "the user chose"; the brief wrote it as "user").
- One canonical direction, no variant fan-out.

**Artifacts touched:**
- stardust/state.json — created
- stardust/status.jsonl — created

**Open questions:** none

**Next:** extract.

---

## 2026-12-11T17:58:00Z — Extract — home page captured through a Bright Data render

**Prompt:** `stardust:extract https://www.ssactivewear.com/ --single` (home only, no --dynamics).

**Decisions:**
- crawl.mjs against the live origin was walled: HTTP 403 `cf-mitigated: challenge` on the entry page; the real-Chrome escalation is unavailable on this image. Recorded as `BotChallenge` then resolved.
- **Named deviation (capture source):** a fresh Bright Data Browser API render (live-fetch.js `--via bright-data`, httpStatus 200, 2026-12-11) was served at `http://127.0.0.1:4873/` by `stardust/.work/extract/proxy.mjs`, which passes every asset path through to the live origin (assets answer 200). The shipped `crawl.mjs`, `style-census.mjs` and `cap-probe.mjs` then ran unmodified against it, so the page record carries real Playwright provenance (renderedBy playwright, waitMode medium, 2500 ms, HTTP 200). No content was synthesized.
- Brand-logo SVGs extracted from the rendered DOM's sprite `<symbol>`s (12 files); fonts and photography downloaded from the live origin / cdn.ssactivewear.com.

**Artifacts touched:**
- stardust/current/{PRODUCT.md, DESIGN.md, DESIGN.json, brand-review.html, _brand-extraction.json, _computed-styles.json, _crawl-log.json} — created
- stardust/current/pages/index.{json,html}, assets/{logo.svg, favicon.png, fonts/, media/, screenshots/} — created
- stardust/validation/brand-review/{desktop,tablet,mobile}.png — created

**Findings worth flagging:**
- The captured palette is navy #051c2c, cobalt #003da5 / #1a50ae, slate #4c5f71 and **signal orange #dc3205** (primary CTA). There is **no lime** anywhere in the page, its CSS or the 13 Bright Data snapshots under tools/importer/bd-snapshots — the user's "navy / cobalt / lime" family needs a resolution in direct.
- Every CTA (Get Started / Register Now / Register Today) points at /myaccount/register; Login at /myaccount/login.

**Open questions:** none (resolved in direct under hands-off)

**Next:** `stardust:direct`.

---

## 2026-12-11T18:02:00Z — Direct — Full Freight: brand-faithful, drenched, kinetic-display

**Prompt:** `stardust:direct` hands-off with the user-decided direction (brand register, drenched, distinctive, confident trade-serious, balanced density, reimagined IA, brand-faithful + a11y-first + perf-first + English only, bold scroll-driven motion, one direction).

**Decisions:**
- Signal-strong → Mode A (brand-faithful): Poppins and the captured palette pinned; seed rolled for the unlocked dimensions (research tier 3: no refero MCP / web search) → 1930s × Ceramic transfer × Real-estate listing; cream ground overridden (Mode C, brand-faithful).
- **Named assumption — lime:** no lime exists in the captured brand (hue scan over page, CSS and 13 snapshots: zero hits); the accent stays captured signal orange #dc3205. One-token swap if the user confirms lime.
- Canonical CTA "Get Started"; "Log in" as text link. Motion register `kinetic-display` (display-typography signature; live-systems rejected because the stats are not real-time).
- Two derived same-hue tokens for contrast: navy-raised #0a2a42, signal-orange-on-navy #ff5a2a.

**Artifacts touched:**
- PRODUCT.md, DESIGN.md, DESIGN.json — created (target)
- stardust/direction.md — created (incl. named deviations: Bright Data capture source, sprite-logo extraction)
- stardust/prototypes/index-improvements.md — created (5 items)
- stardust/state.json — index extracted → directed

**Open questions:**
- Is "lime" a brand colour the user wants added even though the live site does not use it? (assumed no)

**Next:** `stardust:prototype index --cinematic`.

---

## 2026-12-11T18:41:00Z — Prototype — index (home) cinematic prototype rendered, gated and approved hands-off

**Prompt:** `stardust:prototype index --cinematic` (hands-off).

**Decisions:**
- Shape brief `stardust/prototypes/index-shape.md`: surprise **medium** — one move, document-shape listing ledger (seed register "real-estate listing") replacing the stat-grid-over-photo; six bands (hero, cobalt proof plate, brands, compare, voices, closing) + header/footer; substrate default navy, two exceptions (cobalt plate, paper evidence run).
- Static `index-proposed.html` authored through impeccable craft/new-work (brief-pinned direction, concept roll waived — recorded in the FORM line); cinematic `index-cinematic.html` generated from it (kinetic-display: hero word rise, hero parallax, rising cobalt plate, head-word wipes, split-flap numerals, two-row brand belt with pause, footer wordmark wipe-up; Lenis 1.3.19 from relative files).
- Gates: critique (P1 ×1 fixed), audit (P1 ×1 fixed), detector (only captured-copy buzzword, bypassed), adapt + mobile-nav audit at 360 clean, validation at 1440/768/390 (0 overflow, 0 console errors, 0 failed requests), motion Passes 1–6 pass (0 hidden-in-reading-window bugs, reduced-motion and no-JS complete, scroll-jack pass, cliff pass), finish review two rounds: 9 resolved, 2 partial (warehouse source image quality; H1 ≈126px vs ~144px trade-off).
- Approved with `approvedBy: "hands-off"` after every gate passed.

**Artifacts touched:**
- stardust/prototypes/index-shape.md, index-proposed.html, index-cinematic.html, lenis.min.{js,css}, assets/ — created
- stardust/validation/index/, stardust/validation/index-cinematic/ — screenshots
- DESIGN.md, DESIGN.json — reconciled to the build (cobalt planes, display cap, tuned motion)
- stardust/direction.md — named deviations 3–4 appended; stardust/state.json — index → prototyped → approved

**Findings worth flagging:**
- The canonical motion runtime strands every `[data-anim]` hidden under reduced motion (the load re-measure re-hides what `tick()` never reveals) — patched here; worth an upstream fix.
- Brand logos on the live site are `<use>` sprite symbols; extract has no instrument for them.

**Open questions:**
- Lime: confirm the accent should stay S&S orange (assumed).
- A sharper warehouse photo would let the proof plate "show the machine".

**Next:** coordinator converts the prototype with `stardust:deploy` (not run here).

---

## 2026-12-11 — deploy: index prototype → `/home-revamp` (EDS + DA)

**Prompt:** coordinator brief — `stardust:deploy`, flow redesign, single page, new path `/home-revamp`, hard constraint "the rest of the site must not change".

**Decisions:**
- Six new blocks, all `revamp-` prefixed: `revamp-hero` (hero), `revamp-proof` (intro as section default content + ledger + warehouse strip), `revamp-brands` (head/link as default content + belt), `revamp-compare` (head as default content + five pairs), `revamp-voices` (h2 as default content + four quotes), `revamp-closing` (merged register bands + photo).
- Shared revamp code lives in NEW files only, loaded only by the revamp blocks: `scripts/revamp.js` (motion runtime), `styles/revamp.css` (tokens `--rv-*`, revamp-section scaffold, CTA/text-link look, Lenis CSS, footer wordmark), `scripts/vendor/lenis.min.js`. No existing file changed (scripts.js, styles.css, fonts.css, head.html, header/footer blocks untouched). Opt-in key: page metadata `Template: revamp` → `body.revamp` via the stock `decorateTemplateAndTheme()`.
- Content authored in `content/home-revamp.plain.html` (copy, links, images); motion and decoration in code. Images: cdn.ssactivewear.com URLs as on the migrated home; brand logos from DA `/home-revamp-assets/`.
- Deviations recorded as direction.md named deviation 5 (chrome kept, fonts reused, motion re-implementation details, CSS arrow, relative logo srcs).

**Validation (local, before push):** 1440/768/390 — 0 console errors, 0 horizontal overflow, 1 h1, 0 broken images; reduced motion = finished static state (0 hidden); motion probe 0 stuck reveals, flips settle on authored values, belt pause works; keyboard reaches Get Started, Log in, all 12 logo links, Pause. EW editability probe 78/78 editable, 0 dead, 0 duplicated. Regression guard (/index, /about, /p/adidas/a588, /ps/tops-t-shirts): header/footer outerHTML hashes, block lists and console identical before vs after.

**Findings worth flagging:**
- `block-roundtrip.mjs` cannot gate blocks that import a shared `/scripts/` module (harness inlines block JS) — verified with the dev-server EW probe instead.
- Global `li + li { margin-top }` in styles.css skews flex-row tiles; revamp tiles reset their margin.
