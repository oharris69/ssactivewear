<!--
_provenance:
  writtenBy: stardust:direct
  writtenAt: 2026-12-11T18:01:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/brand-review.html
    - stardust/current/pages/index.json
    - stardust/current/_computed-styles.json
    - stardust/current/assets/screenshots/index.png
  stardustVersion: 0.37.2
-->

# Improvements — index (home)

1. **[ia-clutter]** Eight evenly weighted full-width bands over 5,313px (hero, intro, stat grid, cobalt band, testimonials, brand wall, comparison, closing) with the same 36px/600 h2 on every band (census `levels.h2` 36px ×3) — no band dominates, so the page reads as a template stack.
   *Fix:* Merge to six stronger bands (intro folds into the hero's supporting line; the cobalt GET STARTED band and the closing "Discover What's Possible" merge into one closing account ask) and give each band one dominant element at a distinct scale.

2. **[ia-clutter]** Three labels for one action: "Get Started" (hero), "Register Now" (cobalt band), "Register Today" (closing) all go to /myaccount/register (`T-cta-vocab`).
   *Fix:* One canonical primary label, **Get Started** (the hero verb, first seen), used on every register button; "Log in" as the secondary text link.

3. **[dated-pattern]** Testimonials sit in a slick.js arrow slider showing one quote at a time, with the first two quotes duplicated in the DOM for looping (pages/index.json section 3 shows 6 slides for 4 quotes) — a 2015 carousel pattern that hides 75% of the social proof behind clicks.
   *Fix:* Render all four quotes at once as a static editorial grid with company logo, name and "Customer since"; no carousel.

4. **[missed-opportunity]** The six proof figures (80+, 6M+, 99%, 46, 99.9%, 12.3M) are 26–36px numbers over a dimmed warehouse photo at roughly a third of the viewport width each; the strongest argument on the page is set smaller than the hero subcopy area and competes with the photo.
   *Fix:* Promote the figures to numeral scale (≥ 96px desktop) on a navy drench, laid out as a listing-sheet ledger with full-sentence captions; the warehouse photo moves to a full-bleed band beside them instead of under them.

5. **[contrast]** Hero copy sits on a black scrim at 62% (`#0000009e`) over the dugout photo, and the orange "Get Started" pill (#dc3205, white text 4.67:1) is the only warm element — but the black scrim greys the brand navy out of the first viewport; navy appears only in the logo.
   *Fix:* Re-tint the scrim to S&S navy (55–80%, directional) so the first viewport is unmistakably S&S, keep white text ≥ 7:1 over the scrim, and keep orange for the single primary action.
