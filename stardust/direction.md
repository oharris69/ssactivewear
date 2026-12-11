<!-- stardust:provenance
  writtenBy: stardust:direct
  writtenAt: 2026-12-11T18:01:00Z
  readArtifacts:
    - stardust/state.json
    - stardust/current/_brand-extraction.json
    - stardust/current/PRODUCT.md
    - stardust/current/brand-review.html
    - stardust/current/pages/index.json
  synthesizedInputs: [named assumptions listed under Movements and Named assumptions]
  stardustVersion: 0.37.2
-->
---
title: "aggressive revamp — bold with motion, brand-faithful, distinctive"
resolvedAt: 2026-12-11T18:01:00Z
toolkitVersion: "v1.0 (stardust v2)"
schemaVersion: 1
---

**Hands-off activation (2026-12-11T17:46Z).** The run was started hands-off by the coordinator on the user's behalf (user unreachable). `state.json.handsOff: true`. Every interactive gate resolves per `skills/stardust/SKILL.md` § Hands-off mode; quality gates are unchanged. One canonical direction, one prototype, no variant fan-out (user decision).

# Active direction (2026-12-11T18:01:00Z)

## Phrase

> Aggressive revamp of the S&S home page — bold with motion (scroll-driven), distinctive, confident and trade-serious; keep the S&S logo, the navy / cobalt / lime palette family and the real home-page content; a11y-first, perf-first, English only. (User decisions relayed verbatim by the coordinator brief.)

## Restatement

Keep the brand register and every captured asset, but push the expressive axis from committed to drenched: S&S navy and cobalt flood whole bands, the uppercase hero voice goes poster-scale, and the six published numbers become the page's spine. Tone stays confident and trade-serious; distinctiveness moves from familiar to distinctive without AI-default reflexes. Density relaxes from packed to balanced by merging eight bands into six stronger ones, reordered freely (reimagined IA). Motion is bold and scroll-driven, fully reduced-motion safe, and cheap to load.

## Movements

- **register** — `brand` (user-decided; matches `current/PRODUCT.md`)
- **expressive axis** — `committed` → `drenched` (user-decided: "aggressive revamp")
- **distinctiveness** — `familiar` → `distinctive` (user-decided; no cyan/purple SaaS gradients, no dark-mode-by-reflex, no glassmorphism)
- **tone** — confident, trade-serious (user-decided; captured `bold-direct` retained)
- **density** — `packed` → `balanced` (user-decided: "fewer, stronger sections") → section padding 64 / 48 / 32px
- **audience** — trade buyers: screen printers, decorators, promotional-product distributors, mostly desktop at work (user-decided)
- **ia-fidelity** — `reimagined` (user-decided: sections may be reordered and merged)
- **motion** — yes, scroll-driven, bold (user-decided: "Bold with motion"); register selected in DESIGN.json → `kinetic-display`
- **constraints** — `brand-faithful`, `a11y-first`, `perf-first`, `english-only` (user-decided)

## Gaps and questions

None asked — the user decided every axis; the run is hands-off. One conflict in the user's own constraints was resolved by named assumption (below).

## Named assumptions (hands-off)

1. **Palette conflict — "lime".** The user named the palette family "navy / cobalt / lime". The captured surface has **no lime**: a hue scan (55–130°, saturation > 40%) over the rendered home page, `main.min.css`, `HomePage.min.css` and all 13 Bright Data snapshots under `tools/importer/bd-snapshots/` returns zero values; the only "lime" strings are product colour names (`/ps/lime`). The captured bright accent is **signal orange #dc3205** (primary CTA, hover #841e03). Because the user also made brand-faithfulness binding, the direction keeps navy / cobalt with orange as the single action colour and introduces no lime. This is one token (`signal-orange`) to swap if the user confirms lime is a 2026 brand colour not yet on the live site. Recorded as the direct § Failure mode (c) conflict, resolved hands-off as option (a): keep the captured palette, refresh execution.
2. **Canonical CTA label** — "Get Started" (hero verb) for every registration button, per improvements #2; "Log in" as the text-link secondary.
3. **Signal classification** — `signal-strong` (8 palette roles, named family Poppins) → Mode A (brand-faithful) by default; no `--rebrand` trigger in the phrase.

## Anchor references

- (none) — reference research unavailable this session (no refero MCP, no web-search tool; tier 3 per `reference-research.md` § 1). Fell back to the deterministic seed.

## Anti-references

- The Generic-2026-SaaS silhouette (oversized sans hero + solid/outline CTA pair + sticky nav + serial footer): guardrailed — the hero keeps its oversized display line (inherited), so the other three pieces are refused.
- Cyan/purple SaaS gradients, glassmorphism, dark-mode-by-reflex (navy is the captured brand colour applied as drench bands; the page keeps paper bands).
- Editorial-register vocabulary on a B2B distributor; invented stats, customers, logos or awards.

## Divergence inputs

- **mode** — A (brand-faithful), signal-strong; expressive axis drenched.
- **seed** — `S&S Activewear|2026-12-11` MD5 `0bcc1cf6…` → `1930s × Ceramic transfer × Real-estate listing × cream`; picked_by `deterministic (research unavailable)`.
  - decade 1930s → freight/railway-poster attitude: geometric sans at poster scale, flat planes, left-anchored headlines.
  - craft ceramic transfer → flat solid planes, crisp edges, no gradients or shadows (matches the flat captured brand).
  - register real-estate listing → the proof figures as a spec-sheet ledger (figure / caption / hairline).
  - ground-family cream → **overridden (brand-faithful, Mode C)**: captured ground is #ffffff; alt surface stays captured #f2f2f2.
- **font deck** — `brand-inherited` (Poppins 400/500/600/700, self-hosted), picked_by user-constraint.
- **palette** — inherited from `_brand-extraction.json` (navy, cobalt, cobalt-bright, signal orange + deep, slate, mist, steel, paper, surface, rule); two contrast-derived siblings: navy-raised #0a2a42, signal-orange-on-navy #ff5a2a (brand-adjacent refinements, DESIGN.json).
- **anti-toolbox audit** — 4 hits, each justified in `DESIGN.json.extensions.divergence.anti_toolbox_hits` (inherited uppercase display; one brand-logo belt with pause; stats as listing ledger not a trust bar; triplet cadence only where captured copy has it). Rejected: sticky nav, outline CTA pair, numbered eyebrows, serial footer, grain.
- **brand-faithful inversions** — pure-white retention; hex format retention; uppercase display retention (28% of captured headings); saturated colour retention; photo-scrim retention re-tinted navy.
- **motion register** — `kinetic-display` (see DESIGN.json `extensions.motion.registerRationale`).

## Named deviations

1. **Capture source (extract).** `crawl.mjs` against `https://www.ssactivewear.com/` was walled (HTTP 403, `cf-mitigated: challenge`; real-Chrome escalation unavailable on this image). Replacement: a fresh Bright Data Browser API render of the live page (`live-fetch.js --via bright-data`, HTTP 200, 2026-12-11) at `stardust/.work/extract/bd/index.html`, served at `http://127.0.0.1:4873/` by `stardust/.work/extract/proxy.mjs` (asset paths pass through to the live origin, which answers 200). The shipped `crawl.mjs`, `style-census.mjs` and `cap-probe.mjs` ran unmodified against it. Why: the shipped bot-management fallback could not clear the Cloudflare challenge. Effect: census selectors cite `127.0.0.1:4873`; content and styles are the live page's.
2. **Brand-logo SVG extraction.** `stardust/.work/extract/brands.mjs` lifted the 12 brand logos from the rendered DOM's sprite `<symbol>`s into standalone SVGs — extract has no instrument for `<use>`-sprite logos.

3. **Motion runtime fixes (prototype).** The canonical runtime in `prototype/reference/motion-runtime.md` was embedded verbatim with three fixes the motion gate required: `measure()` returns early under reduced motion (the load-time re-measure otherwise re-hid 48 elements that `tick()` never reveals), `tick()` does not loop under reduced motion, and split-flap digits cycle at the target's digit count. `animConfig` was tuned past the kinetic-display defaults (cards trigger .92 / range .22 / stagger .08; head words .95 / .24 / .08) so nothing in the reading window stays dim. Source: `stardust/.work/prototype/runtime.js`; the cinematic file is generated from the static one by `stardust/.work/prototype/cine-build.mjs`.
4. **Gate execution (prototype).** Critique and audit ran as impeccable `critique` / `audit` in two parallel subagents (critique from screenshots — no extra browser, memory constraint); the finish review ran through the shipped `impeccable-finish-reviewer` (two correction rounds). Impeccable new-work steps not run: the concept-seed roll and the decision page (direction user-pinned, user unreachable — waiver recorded in the prototype's FORM line), image generation / visualize (no image generation in this session), and the shipped documenter (stardust owns root DESIGN.md; it was reconciled to the build by hand). Motion validation used an agent-authored probe (`stardust/.work/prototype/motion-probe.mjs`) implementing `motion-validation.md` Passes 1–6 — prototype ships no probe script.

5. **Deploy to `/home-revamp` (stardust:deploy, 2026-12-11).** The approved home prototype ships as a NEW page `/home-revamp`; the live `/` is untouched. Deviations from the prototype, all by constraint:
   - **Chrome:** the page keeps the site's existing header and footer (same IA: Shop / Brands / Sale / Explore / Resources, search, the same footer columns) — no nav/footer documents may be created or edited. The prototype's navy header, utility row and navy footer are therefore not reproduced; the footer wordmark wipe-up IS reproduced as a decorative band appended under the site footer, only when page metadata sets `Template: revamp` (`body.revamp`).
   - **Fonts:** Poppins comes from the site's existing font load (`styles/fonts.css`, Google Fonts) and `poppins-fallback`; the prototype's self-hosted latin woff2 files are not added (same family and weights).
   - **Motion:** the prototype runtime is re-implemented in `scripts/revamp.js` (imported only by `revamp-*` blocks): Lenis 1.3.19 (`scripts/vendor/lenis.min.js`, the site header keeps native scrolling via `prevent`), hero word rise + entrance (CSS), hero parallax 30vh and rising proof plate 16vh (desktop), section-head word wipes, staggered entrances, split-flap numerals, two-row brand belt with Pause/Play, footer wordmark wipe. Positions are read live per dirty frame instead of a cached `measure()` (EDS sections load progressively). The "The result?" letter split (`data-split`) is rendered as a word wipe; the wordmark wipe completes once the whole mark is on screen (the prototype's formula never completed at 390px). Reduced motion: no Lenis, nothing hidden or moved, the belt rests as the static logo grid.
   - **Arrow glyph** on the primary CTA is a CSS mask (`::after`), not an inline SVG inside the authored link; the compare rows' sr-only "The Alternative:" / "S&S:" prefixes are not generated (no generated words); the phone label uses the authored column label via `attr()`.
   - **Brand logos:** the 12 sprite-extracted SVGs (deviation 2) are uploaded to DA `/home-revamp-assets/` and referenced relatively (`home-revamp-assets/<name>.svg`), the convention the site's `/nav` and `/footer` documents already use for DA-hosted images (davids-model-lint D4 flags relative srcs; kept for parity with the working nav/footer precedent and so the local preview renders them).

## Command sequence (proposed)

1. `$stardust direct` (this command — direction + tokens)
2. `$stardust prototype index --cinematic` — shape brief (impeccable `shape` format) → `craft` render against `PRODUCT.md` / `DESIGN.md`
3. `$impeccable animate` (via the kinetic-display register templates) — motion pass
4. `$impeccable critique` → `$impeccable audit` → `$impeccable adapt` — gate cascade (prototype Phases 2.5–2.8)
5. `$impeccable polish` — final pass before hands-off approval

## User confirmation

> Hands-off: the direction was decided by the user and relayed by the coordinator; no confirmation gate (state.json.handsOff = true).

## Pages in scope

- `index` (home page, https://www.ssactivewear.com/) — the only extracted page.
