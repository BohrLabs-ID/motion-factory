# Motion Graphic Prompt: X Company → M Company — Spark Morph Logo Transition

> Recreated from analysis of `Motion graphic sample-2.mov` using
> [motion-graphic-prompt-template.md](./motion-graphic-prompt-template.md).
> Source clip was a screen recording (1074×550, no audio) that opens
> already holding the completed "X Company" mark — the same final state
> produced by `Motion graphic sample-1.mov` / `prompt-X-company-logo-reveal.md`
> — then hard-cuts through a spark/glitch burst into a new "M Company"
> ribbon logomark. Canvas is specced clean at 1920×1080; no capture
> artifacts were visible in this clip (unlike sample-1, no cursor or
> stray UI fragments).

---

## 1. Header

| Field       | Value                                          |
|-------------|--------------------------------------------------|
| Scene Name  | X Company → M Company — Spark Morph Logo Transition |
| Version     | v1.0 (reverse-engineered from reference)          |
| Author      | `{{AUTHOR}}`                                      |
| Date        | 2026-07-26                                        |

---

## 2. Creative Intent

- **Concept (1 line):** The completed "X Company" mark holds, then instantly cuts to black and detonates into a chromatic-aberration spark burst; a wireframe outline flickers into existence out of the embers, settles into a clean glowing neon "M" outline, then fills with glossy gradient material as the "COMPANY" wordmark scrambles into place, revealing "M Company."
- **Mood / tone:** tech/futuristic, high-energy rebrand moment — punchy and glitchy at the cut, then premium and composed on the new mark's hold.
- **Target emotion:** surprise → intrigue → trust (a brand-transition sting: "something new is replacing the old").
- **References / inspiration:** source clip `Motion graphic sample-2.mov`; shares its visual language (chromatic-aberration flash, per-letter wordmark scramble, glass/gradient ribbon material) with the earlier `Motion graphic sample-1.mov` / `prompt-X-company-logo-reveal.md`, suggesting both are part of the same brand-sting system.

---

## 3. Technical Stack

- **JS approach:** GSAP (timeline control for the hard-cut trigger, outline draw-on, particle/ember burst, equalizer-bar material wipe, and per-letter wordmark scramble/decode).
- **CSS technique:** transform/opacity only for particle and text motion; SVG stroke `stroke-dasharray`/`stroke-dashoffset` for the outline draw-on; CSS/SVG filters (`feGaussianBlur`, `feOffset` per RGB channel or three offset duplicate layers) for the chromatic-aberration fringe and glow.
- **Render target:** inline SVG for the X and M geometry, rim strokes, and gradient fills; DOM/CSS for the wordmark, particles, and light-leak streak.
- **Output mode:** one-shot on load, hold on final frame (not a seamless loop — clip ends on the static M mark, does not cut back to X).

---

## 4. Canvas & Timing Specs

| Spec           | Value                                       |
|----------------|-----------------------------------------------|
| Viewport       | 1920×1080, 16:9                              |
| Duration       | 11.45s                                        |
| Frame rate     | 60fps                                         |
| Loop behavior  | play once, hold last frame                    |
| Background     | flat black, no vignette/grid (simpler than sample-1) |

---

## 5. Design Tokens

Sampled directly from the reference frames (eyeballed, not pixel-precise).

```css
:root {
  /* Color — background */
  --color-bg: #000000;

  /* Color — X mark (opening hold; matches prompt-X-company-logo-reveal.md) */
  --color-x-highlight: #6FE3EC;
  --color-x-base: #2FB8C4;
  --color-x-shadow: #154272;

  /* Color — spark/glitch burst */
  --color-flash-core: #FFFFFF;
  --color-fringe-red: #FF2B4D;
  --color-fringe-green: #2BFF7A;
  --color-fringe-cyan: #2BC8FF;
  --color-ray-amber: #FFB84D;

  /* Color — M mark (final) */
  --color-m-mint: #3EE6A6;
  --color-m-cyan: #2FC2D9;
  --color-m-blue: #2C6FE8;
  --color-m-shadow: #1B3F8C;
  --color-m-highlight: #F2FEFF;

  /* Color — wordmark */
  --color-wordmark: #FFFFFF;

  /* Typography */
  --font-family: {{geometric sans, e.g. "Montserrat", "Century Gothic", sans-serif}};
  --font-weight-wordmark: 300;
  --letter-spacing-wordmark: 0.35em;

  /* Motion */
  --ease-hold: linear;                                 /* static, no motion */
  --ease-ignite: cubic-bezier(0.16, 1, 0.3, 1);         /* easeOutExpo, outline draw-on */
  --ease-flash-decay: cubic-bezier(0.7, 0, 0.84, 0);    /* easeInExpo, flash burnout */
  --ease-fill-wipe: cubic-bezier(0.65, 0, 0.35, 1);     /* easeInOutQuint, equalizer-bar fill */
  --ease-settle: cubic-bezier(0.34, 1.56, 0.64, 1);     /* easeOutBack, slight overshoot */
  --duration-cut: 0ms;                                  /* instant, hard cut */
  --duration-ignite: 400ms;
  --duration-flash-peak: 300ms;
  --duration-flash-settle: 900ms;
  --duration-fill-wipe: 400ms;
  --duration-wordmark-scramble: 400ms;
  --stagger-letter: 30ms;
  --stagger-ember: 40ms;
}
```

---

## 6. Scene Composition / Layers

| Layer | Element                     | z-index | Description                                                                 |
|-------|-------------------------------|---------|--------------------------------------------------------------------------------|
| 0     | Background                    | 0       | Flat black plane, no texture                                                   |
| 1     | X mark (phase 1 only)         | 1       | Completed glass/chrome X, cyan-teal gradient, diagonal gloss highlight — identical final state to sample-1's build |
| 2     | X wordmark "COMPANY" (phase 1)| 1       | Tracked-out white uppercase, subtle glow                                       |
| 3     | Light rays / lens-flare burst | 2       | Radiating star-burst glow at ignition + peak flash, warm-white core            |
| 4     | Ember/spark particles         | 3       | Small glowing dots and thin light-shard streaks that spray from the forming outline and fall/fade |
| 5     | Horizontal light-leak streak  | 3       | Faint warm-to-cool horizontal color band sweeping through frame during the burst |
| 6     | M outline (wireframe)         | 4       | Rounded-corner "M" ribbon path drawn as a glowing stroke-only outline, heavy RGB chromatic fringe at ignition, fringe settling as flash decays |
| 7     | M glass/gradient fill (final) | 5       | Outline fills via vertical equalizer-bar scan wipe (mint→cyan→blue) into a smooth 3D ribbon-fold gradient with diagonal gloss highlight |
| 8     | M wordmark "COMPANY"          | 5       | Same treatment as X's wordmark; scrambles per-letter into place during the fill phase |

---

## 7. Motion Timeline

| Time (s)    | Element                     | Action                                                                                              | Easing                       |
|-------------|--------------------------------|----------------------------------------------------------------------------------------------------|---------------------------------|
| 0.0 – 3.6   | X mark + wordmark              | *(hold)* Static, fully-formed glass X + "COMPANY" wordmark                                          | `var(--ease-hold)`             |
| 3.6         | X mark + wordmark               | Hard cut — instantly disappear, no crossfade, cut to near-black                                     | instant                        |
| 3.6 – 4.0   | M outline, rays, embers        | Ignition: wireframe M outline flickers/draws in fragment by fragment with heavy red/green/cyan chromatic fringe; lens-flare rays radiate outward; ember particles spray downward from the outline edges, staggered by `var(--stagger-ember)` | `var(--ease-ignite)`           |
| 4.0 – 4.3   | Rays, flash core                | Flash peak — brightest whiteout burst centered on the outline, fringe at its widest offset            | linear                         |
| 4.3 – 5.3   | M outline, embers, light-leak   | Settle: flash burns out leaving a clean glowing hollow M outline; embers continue drifting/falling and fading; horizontal light-leak band sweeps once through frame | `var(--ease-flash-decay)`      |
| 5.3 – 5.7   | M fill, M wordmark              | Reveal: outline fills via vertical equalizer-bar scan wipe (mint→cyan→blue) settling into smooth glass/gradient ribbon material with gloss highlight; "COMPANY" wordmark scrambles per-letter (RGB-split glitch → resolved), staggered by `var(--stagger-letter)` | `var(--ease-fill-wipe)`, settle on `var(--ease-settle)` |
| 5.7 – 11.45 | *(hold)*                       | Static hold on completed M Company mark + wordmark, no loop back                                    | —                               |

---

## 8. Motion Principles Checklist

- [x] **Easing** — outline ignition eases out (snappy draw-on); flash decay eases in (sharp burnout); fill wipe is smooth in/out; the cut itself is intentionally instant/linear for glitch impact
- [x] **Anticipation** — the hard cut to near-black before any M geometry is visible acts as a beat of anticipation before the burst
- [x] **Overshoot / settle** — M fill settles with a slight easeOutBack as the gradient material and gloss highlight lock into place
- [x] **Stagger** — ember particles staggered by 40ms on spray; wordmark letters staggered by 30ms during scramble
- [x] **Secondary motion** — embers continue drifting/falling independently after the main outline forms; horizontal light-leak streak sweeps as a subordinate effect during the burst
- [x] **Contrast in timing** — instant hard cut (0ms) vs. fast ignition (400ms) vs. longer settle (900ms) vs. snappy fill (400ms) vs. long final hold (5.75s)

---

## 9. Interaction / Trigger

- **Trigger:** on page load
- **Repeat:** play once, hold on last frame (no loop)

---

## 10. Performance Constraints

- Animate only GPU-accelerated properties: `transform`, `opacity`, SVG `stroke-dashoffset`/gradient stops updated via `requestAnimationFrame`-batched GSAP ticks (avoid direct `top/left/width/height`)
- Target 60fps on desktop/mid-range mobile
- Respect `prefers-reduced-motion`: skip the burst/particle phase entirely, cross-fade directly from the X hold to the final M + wordmark hold frame
- No layout thrashing — SVG geometry pre-defined for both marks; only opacity, transform, stroke, and gradient-stop values animate

---

## 11. Constraints / Don'ts

- No raster video or image assets — both X and M geometry, rim glow, particles, and glitch effect must be pure SVG/CSS/JS
- Background must stay flat black even at flash peak — the burst glow is localized to the mark, not a full-screen whiteout
- Must work without a build step — plain `<script>` tags (GSAP via CDN) acceptable
- Do not crossfade the hard cut at 3.6s — it must read as an instant, jarring cut, not a fade

---

## 12. Acceptance Criteria

- [ ] X-mark hold, hard cut, ignition burst, settle, fill/wordmark reveal, and final hold are all present and correctly timed
- [ ] Colors match Section 5 design tokens for both the X and M marks
- [ ] The 3.6s cut is instantaneous, not a fade or dissolve
- [ ] Chromatic-aberration fringe is visibly widest at flash peak (4.0–4.3s) and narrows as the outline settles
- [ ] Wordmark scramble reads as a per-letter glitch-decode, matching the technique used in `prompt-X-company-logo-reveal.md`
- [ ] Final hold frame is clean: solid black background, no leftover particles or fringe
- [ ] Respects `prefers-reduced-motion`
