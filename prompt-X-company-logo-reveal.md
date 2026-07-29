# Motion Graphic Prompt: X Company — Neon Spark Logo Reveal

> Recreated from analysis of `Motion graphic sample-1.mov` using
> [motion-graphic-prompt-template.md](./motion-graphic-prompt-template.md).
> Source clip was a screen recording (visible cursor + stray white UI-panel
> fragments in the corners, cropped to 1074×550). Those are capture
> artifacts, not design intent, and are excluded below — canvas is specced
> clean at 1920×1080.

---

## 1. Header

| Field       | Value                                  |
|-------------|------------------------------------------|
| Scene Name  | X Company — Neon Spark Logo Reveal       |
| Version     | v1.0 (reverse-engineered from reference) |
| Author      | `{{AUTHOR}}`                             |
| Date        | 2026-07-24                                |

---

## 2. Creative Intent

- **Concept (1 line):** Colored light-trail sparks fly in and weld themselves into a chrome, neon-rimmed 3D "X"; the camera rotates from a low 3/4 angle up to flat-on as the wireframe consolidates, then the outline solidifies into a glossy glass mark with a glitch flash, revealing the "COMPANY" wordmark via a scramble-decode text effect.
- **Mood / tone:** sleek, tech/futuristic, premium — energetic build settling into a composed, confident hold.
- **Target emotion:** awe → trust ("cutting-edge technology" brand confidence).
- **References / inspiration:** source clip `Motion graphic sample-1.mov` (tech/SaaS logo-sting genre).

---

## 3. Technical Stack

- **JS approach:** GSAP (timeline + stagger control for spark entrances and the per-letter wordmark scramble/decode).
- **CSS technique:** CSS 3D transforms (`perspective`, `rotateX`) for the low-angle-to-front camera move on the X bars; transform/opacity only for spark and text motion.
- **Render target:** inline SVG for the X geometry, bevel gradients, and rim-light strokes; DOM/CSS for background vignette, grid overlay, and wordmark.
- **Output mode:** one-shot on load, hold on final frame (not a seamless loop — matches source).

---

## 4. Canvas & Timing Specs

| Spec           | Value                                       |
|----------------|-----------------------------------------------|
| Viewport       | 1920×1080, 16:9                              |
| Duration       | 5.9s                                          |
| Frame rate     | 60fps                                         |
| Loop behavior  | play once, hold last frame                    |
| Background     | radial gradient vignette, center → edge       |

---

## 5. Design Tokens

Sampled directly from the reference frames.

```css
:root {
  /* Color — background */
  --color-bg-center: #0D2362;
  --color-bg-edge: #000D25;

  /* Color — neon rim accents (per X edge, during build) */
  --color-rim-cyan: #22D3EE;
  --color-rim-orange: #FF6A3D;
  --color-rim-blue: #3B6BFF;
  --color-rim-green: #2DFFA0;

  /* Color — final glass X fill */
  --color-glass-base: #2FB8C4;
  --color-glass-highlight: #F2FEFF;
  --color-glitch-fringe-red: #FF3B5C;
  --color-glitch-fringe-cyan: #4DF2FF;

  /* Color — wordmark */
  --color-wordmark: #6BE9F5;

  /* Typography */
  --font-family: {{geometric sans, e.g. "Montserrat", "Century Gothic", sans-serif}};
  --font-weight-wordmark: 300;
  --letter-spacing-wordmark: 0.35em;

  /* Motion */
  --ease-spark-in: cubic-bezier(0.16, 1, 0.3, 1);   /* easeOutExpo */
  --ease-camera-rotate: cubic-bezier(0.65, 0, 0.35, 1); /* easeInOutQuint */
  --ease-settle: cubic-bezier(0.34, 1.56, 0.64, 1);  /* easeOutBack (slight overshoot) */
  --duration-spark: 500ms;
  --duration-camera-rotate: 1800ms;
  --duration-glitch: 200ms;
  --duration-wordmark-scramble: 500ms;
  --stagger-spark: 80ms;
  --stagger-letter: 30ms;
}
```

---

## 6. Scene Composition / Layers

| Layer | Element                  | z-index | Description                                                                 |
|-------|---------------------------|---------|--------------------------------------------------------------------------------|
| 0     | Background vignette       | 0       | Radial gradient, `--color-bg-center` → `--color-bg-edge`                       |
| 1     | Grid plane                | 1       | Faint dotted circuit/graph-paper texture, low opacity, fades in then out       |
| 2     | Spark/comet trails        | 2       | 4–6 short motion-blurred streaks in rim-accent colors, fly in diagonally       |
| 3     | X structure — bar A       | 3       | Extruded beveled chrome bar (top-left ↔ bottom-right diagonal), cyan/orange rim |
| 4     | X structure — bar B       | 4       | Extruded beveled chrome bar (top-right ↔ bottom-left diagonal), blue/green rim  |
| 5     | Rim-light glow            | 5       | Per-edge neon outline stroke, additive/screen blend, on both bars              |
| 6     | Glass/chrome fill (final) | 6       | Replaces bar material: white-to-teal gradient with a diagonal glossy highlight sweep |
| 7     | Chromatic-aberration flash| 7       | Brief red/cyan fringe offset on the X silhouette during the material swap      |
| 8     | Wordmark "COMPANY"        | 8       | Tracked-out, thin-weight uppercase text below the mark                         |

---

## 7. Motion Timeline

| Time (s)    | Element                  | Action                                                                                              | Easing                       |
|-------------|----------------------------|--------------------------------------------------------------------------------------------------------|---------------------------------|
| 0.0 – 0.8   | Grid plane, sparks         | Grid fades in (`opacity 0→0.3`); 4–6 comet streaks fly in from off-screen edges, staggered by `var(--stagger-spark)` | `var(--ease-spark-in)`          |
| 0.8 – 2.0   | X bar A, X bar B           | Bars extrude into view (scale/reveal along their length) from a low 3/4-angle camera (`perspective` + `rotateX` ≈ 55°); circuit-texture top face and per-edge neon rim fade in as each bar completes | `var(--ease-spark-in)`          |
| 2.0 – 4.0   | Camera (perspective rig)   | Rotate camera from low 3/4 angle to flat front-on (`rotateX` 55°→0°); X silhouette flattens into recognizable letterform; grid opacity fades to 0 | `var(--ease-camera-rotate)`     |
| 4.0 – 4.2   | X structure                | Material swap: rim-lit outline → solid glass/chrome fill (`var(--color-glass-base)`→highlight gradient); simultaneous chromatic-aberration flash (red/cyan fringe offset, `var(--duration-glitch)`) | linear (glitch), then `var(--ease-settle)` |
| 4.2 – 4.7   | Wordmark "COMPANY"         | Letters scramble/decode into place, staggered by `var(--stagger-letter)` per character               | `var(--ease-spark-in)`          |
| 4.7 – 5.9   | *(hold)*                   | Static hold on completed X mark + wordmark                                                            | —                                |

---

## 8. Motion Principles Checklist

- [x] **Easing** — spark entrances ease-out (snappy arrival); camera rotation eases in/out (smooth, deliberate); glitch flash is intentionally linear/abrupt for impact contrast
- [x] **Anticipation** — sparks briefly overshoot their landing point before the bar geometry "catches" them
- [x] **Overshoot / settle** — X silhouette settles with a slight scale overshoot (`easeOutBack`) as the camera reaches front-on
- [x] **Stagger** — sparks staggered by 80ms on entry; wordmark letters staggered by 30ms during scramble
- [x] **Secondary motion** — rim-light glow subtly pulses/breathes during the build phase; glossy highlight sweeps diagonally across the glass fill once on settle
- [x] **Contrast in timing** — fast/snappy sparks (500ms) vs. slow/deliberate camera rotate (1.8s) vs. sharp glitch flash (200ms)

---

## 9. Interaction / Trigger

- **Trigger:** on page load
- **Repeat:** play once, hold on last frame (no loop)

---

## 10. Performance Constraints

- Animate only GPU-accelerated properties: `transform`, `opacity`, plus SVG stroke/gradient attributes updated via `requestAnimationFrame`-batched GSAP ticks (avoid direct `top/left/width/height`)
- Target 60fps on desktop/mid-range mobile
- Respect `prefers-reduced-motion`: skip build phases, cross-fade directly to the final glass X + wordmark hold frame
- No layout thrashing — SVG geometry pre-defined, only transform/opacity/stroke-color animated

---

## 11. Constraints / Don'ts

- No raster video or image assets — X geometry, rim glow, and glitch effect must be pure SVG/CSS/JS
- Exclude all screen-recording artifacts from the reference (cursor, stray white UI-panel fragments, 1074×550 crop) — target clean 1920×1080
- Must work without a build step — plain `<script>` tags (GSAP via CDN) acceptable

---

## 12. Acceptance Criteria

- [ ] All five phases present and correctly timed: spark entrance → bar build → camera rotate → material/glitch swap → wordmark reveal → hold
- [ ] Colors match Section 5 design tokens
- [ ] Camera move reads as a clean low-angle-to-front-on rotation, not a hard cut
- [ ] Glitch/chromatic-aberration flash is brief (~200ms) and doesn't linger
- [ ] Final hold frame is clean: no cursor, no stray UI fragments, no visual pop
- [ ] Respects `prefers-reduced-motion`
