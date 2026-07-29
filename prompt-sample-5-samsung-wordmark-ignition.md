# Motion Prompt — "Precision Ink Rise" Samsung Wordmark Build

> A motion-choreography brief for a **typography-only** logo — there is no icon to
> assemble, so the drama has to live entirely in how the *letterforms themselves*
> arrive. Read the beats as a dance, and animate the *transitions between* states
> with as much care as the states themselves.

---

## The one-line intent

A blueprint grid quietly wakes and marks out seven letter-slots, each letterform
**traces its own rounded contour** like a precise hand drawing it, ink **floods** the
traced outline into full bold weight, the loosely-spaced letters **snap** into their
final tight kerning as the guides dissolve into them, then the wordmark **ignites**
with a diagonal sheen and its signature blue before settling into a calm, confident hold.

**Everything is motion.** No letter simply "appears" — it is drawn, filled, tightened,
and lit, in that order, with real momentum carried between each state.

---

## Stage & feel

- **Canvas:** 16:9, ~1920×1080. 60fps. ~11s total. Wordmark occupies the center
  third at generous scale, with wide negative space either side (echoing the
  logo's own flat, wide proportions — never crop it tight).
- **Background:** clean off-white (`#f5f6f8`), with a faint **blueprint/graph grid**
  (`#d8dee8`, ~2px hairlines) visible only during the construction beats, then
  fading out — a subtle nod to precision engineering, never a literal drafting-table cliché.
- **Palette of ink:** graphite trace line (`#2b2f38`) → charcoal flood fill (`#1c1f26`)
  → Samsung signature blue gradient on ignition (`#1428A0` → `#0a1a5c`); sheen glint
  near-white (`#ffffff` at low opacity); ambient glow bloom soft blue (`#3b5bdb`, low opacity).
- **Overall energy curve:** quiet-technical → deliberate-drawing → weighted-arrival →
  mechanical-snap → crisp-ignite → calm-hold. The contrast between the slow, careful
  trace and the sudden kerning snap is the whole point.

---

## Cast of moving objects

| # | Object | Role in the motion |
|---|--------|--------------------|
| A | **Blueprint grid** | faint hairline guide lines marking the seven letter-slots |
| B | **Construction nodes** | small pulsing dots at each letterform's key contour vertices |
| C | **Letter contours** (S·A·M·S·U·N·G) | each letter's rounded outline, revealed by a traveling stroke |
| D | **Ink flood fill** | solid fill that floods each traced outline from baseline upward |
| E | **Kerning offset** | the loose, slightly wider letter spacing used during construction |
| F | **Sheen sweep** | a diagonal glint of light traveling once across the finished wordmark |
| G | **Glow bloom + contact shadow** | soft ambient light behind the mark and a grounding shadow beneath it |

---

## Motion choreography (beat by beat)

Timings are targets — prioritize the *feel* of each transition over exact seconds.

### Beat 1 · The blueprint wakes (0.0 – 1.2s)
- The **grid (A)** fades up softly across the canvas, and seven faint letter-slot
  guides mark out where S-A-M-S-U-N-G will sit — spaced slightly **wider** than the
  final logo's tight tracking.
- **Construction nodes (B)** bloom in at each letter's key vertices in a fast
  left-to-right stagger (~0.03s offset each), each with a quick pulse (`scale 0 → 1.2 → 1`).
- *Feeling:* quiet, technical anticipation — like watching a precision instrument power on.

### Beat 2 · Letters trace themselves (1.2 – 3.4s)
- Each letter's rounded **contour (C)** draws itself via a traveling stroke
  (`stroke-dasharray`/`dashoffset`, `easeInOut`), following the natural path a pen
  would take — entering and exiting through the letter's rounded terminals, never
  a hard corner-to-corner jump.
- Letters trace in sequence, **staggered ~0.25s** left to right (S, A, M, S, U, N, G),
  each taking ~0.5–0.6s to complete, with slight overlap so it reads as a continuous
  wave rather than seven separate events.
- The nodes from Beat 1 are **consumed** by the traveling stroke as it passes them
  (they flash and vanish) — momentum transfers from point to line.
- *Feeling:* deliberate craftsmanship. Slow enough to watch the rounded geometry
  of the typeface reveal itself letter by letter.

### Beat 3 · Ink floods to full weight (3.4 – 5.0s)
- As each contour completes, its **fill (D)** floods inward from the baseline
  upward (mask/clip-path grow, `easeOutQuad`, ~0.35s per letter), converting the
  thin traced outline into the logo's true **bold monolithic weight**.
- The flood **overshoots slightly** (fill briefly reads ~4% heavier/rounder than
  final, `scale 1.04 → 1.0`) before settling — a "stamped" impression, not a fade.
- Staggered per letter, following the same left-to-right wave as the tracing, so
  weight visibly *arrives* rather than switching on.
- *Feeling:* mass and confidence landing. The typeface's soft geometric bulk asserts itself.
- **Secondary shading note:** where two rounded strokes meet (e.g. the S's counters,
  the U's bowl, G's curl), let the flood pool a fraction slower in the tight curves —
  the ink should feel like it's actually filling a rounded vessel, not a flat wipe.

### Beat 4 · Kerning snap (5.0 – 6.2s)
- The seven now-solid letters, still sitting at their **loose Beat-1 spacing (E)**,
  **tighten horizontally** into the wordmark's true tracked kerning — a fast,
  slightly elastic ease (`easeOutBack`, ~0.4s), each letter's travel distance
  proportional to its distance from center (outer letters travel furthest).
- As they close ranks, the **blueprint grid and any residual guides dissolve**,
  their energy reading as absorbed into the now-tight letter spacing — guides
  *become* the kerning, nothing simply vanishes.
- Micro-overshoot on arrival: letters kern in slightly tighter than final
  (~2%) then ease back — a snap, not a slide-and-stop.
- *Feeling:* precision locking into place. The one truly mechanical, fast beat —
  contrast against the slow trace before it.

### Beat 5 · Ignition — sheen & color (6.2 – 7.6s)
- The wordmark's flat charcoal fill **shifts into the Samsung blue gradient**,
  sweeping diagonally bottom-left to top-right (~0.4s gradient-reveal), as if the
  ink itself is charging.
- On the same beat, a bright **sheen (F)** glints once across the full wordmark at
  a diagonal, a thin near-white highlight traveling left to right (~0.35s,
  `easeInOut`) — catching each letter's rounded terminal with a brief extra flash.
- A soft **glow bloom (G)** blooms behind the wordmark and gently contracts to a
  low, steady ambient level; the **contact shadow** settles into place beneath it.
- *Feeling:* the payoff. Crisp, confident — the wordmark's single heartbeat of arrival.

### Beat 6 · Resolve & hold (7.6 – 11s)
- Sheen fades, glow settles to a faint steady presence. The wordmark holds centered
  with a **very subtle idle breathing** (`scale 1.0 ↔ 1.008`, ~4s cycle) so the frame
  never feels frozen.
- Hold to the end. If looped, reset via a clean cross-fade — never a hard cut.
- *Feeling:* calm confidence. The brand, landed.

---

## Motion principles — the quality bar

Treat these as non-negotiable; they're what separate this from a slideshow.

- **Everything eases.** No linear tweens. Traces `easeInOut*`, floods `easeOut*`,
  the kerning snap `easeOutBack`. Nothing starts or stops at constant velocity.
- **Anticipation before every big move** — nodes pulse before the trace begins;
  letters hold their loose spacing a beat before the kerning snap fires.
- **Overshoot & settle, never dead stops** — the ink flood overshoots weight
  slightly, the kerning snap overshoots tightness slightly, both ease back.
- **Stagger relentlessly** — the seven letters trace, flood, and kern each on a
  left-to-right wave. No two letters complete a beat at the exact same frame.
- **Secondary motion** — construction nodes flashing as the trace consumes them,
  the sheen catching each rounded terminal individually, the contact shadow
  settling a beat behind the mark. At least one subordinate follow-through per beat.
- **Contrast in timing** — the slow, deliberate trace (Beat 2) against the sudden
  kerning snap (Beat 4) against the crisp ignition sheen (Beat 5). Pace is the drama.
- **Momentum is conserved** — the grid's precision *becomes* the trace, the trace
  *becomes* the fill, the loose spacing *becomes* the tight kern, the flat ink
  *becomes* the lit color. Nothing teleports or resets.

---

## Build notes (recommended, not prescriptive)

- **Engine:** GSAP timeline for choreography, driving SVG path
  `stroke-dasharray`/`dashoffset` for the trace and a growing clip-path/mask for
  the ink flood per letter. The kerning snap animates each letter group's
  `transform: translateX`. Master timeline scrubbable for tuning.
- **Per-letter rigging:** each of the 7 letterforms needs its own path (for the
  trace) and its own fill shape + mask (for the flood) — split `samsung.svg`'s
  single compound path into individual letter paths before animating.
- **Sheen:** a diagonal gradient (or blurred rect) masked to the wordmark's fill,
  animated across in one pass — cheaper and crisper than a real specular render.
- **Performance:** animate `transform`/`opacity`/mask position only; avoid
  layout-triggering properties. Target a smooth 60fps.
- **`prefers-reduced-motion`:** skip the trace/flood/kern sequence — cross-fade
  directly from blueprint grid to the final solid, colored wordmark.

## Acceptance — judge it by the motion
- [ ] Each letter visibly **draws itself** before it fills — trace never skips to solid
- [ ] Ink flood reads as **weight arriving** (with overshoot), not a flat fade-in
- [ ] Kerning snap is a genuine **snap** — fast, elastic, clearly contrasted against the slow trace
- [ ] Guides/grid dissolve **into** the tightened wordmark, not as an unrelated fade
- [ ] Ignition lands on one beat: color shift + sheen + glow feel like a single impact
- [ ] Pacing contrast is obvious — deliberate trace vs. snappy kern vs. crisp ignite
- [ ] Final hold breathes rather than freezes
- [ ] Loop/reset (if any) is a clean cross-fade with no visual pop
