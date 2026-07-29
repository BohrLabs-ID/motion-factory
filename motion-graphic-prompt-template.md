# Motion Graphic Prompt Template (Code-Based · JS + CSS)

> Fill in every `{{TOKEN}}`. This doc works both as a creative brief and as a
> direct prompt for an AI coding assistant — copy it, replace the tokens,
> paste it in.

---

## 1. Header

| Field       | Value                        |
|-------------|-------------------------------|
| Scene Name  | `{{SCENE_NAME}}`              |
| Version     | `{{v0.1}}`                    |
| Author      | `{{AUTHOR}}`                  |
| Date        | `{{YYYY-MM-DD}}`              |

---

## 2. Creative Intent

- **Concept (1 line):** `{{e.g. "A logo assembles from scattered fragments, snapping into place with a confident bounce."}}`
- **Mood / tone:** `{{e.g. playful, corporate-minimal, cyberpunk, warm & organic}}`
- **Target emotion:** `{{e.g. delight, trust, urgency}}`
- **References / inspiration:** `{{links, dribbble shots, existing sites — optional}}`

---

## 3. Technical Stack

- **JS approach:** `{{choose one: GSAP | anime.js | Framer Motion | Web Animations API | vanilla requestAnimationFrame | Three.js/WebGL}}`
- **CSS technique:** `{{choose one or combine: @keyframes | transitions | transform-only | CSS Houdini}}`
- **Render target:** `{{DOM elements | <canvas> | inline SVG}}`
- **Output mode:** `{{live looping web animation | one-shot on load | scroll-driven | export to video via Remotion/CCapture}}`

---

## 4. Canvas & Timing Specs

| Spec           | Value                              |
|----------------|-------------------------------------|
| Viewport       | `{{e.g. 1920x1080, 16:9, responsive}}` |
| Duration       | `{{e.g. 3.5s}}`                     |
| Frame rate     | `{{e.g. 60fps}}`                    |
| Loop behavior  | `{{loop seamlessly | play once | ping-pong}}` |
| Background     | `{{color / gradient / transparent}}` |

---

## 5. Design Tokens

Define once, reference everywhere — these are the literal values the animation is built from.

```css
:root {
  /* Color */
  --color-bg: {{#0B0B0F}};
  --color-primary: {{#5B8CFF}};
  --color-accent: {{#FF5B7A}};

  /* Typography */
  --font-family: {{"Inter", sans-serif}};
  --font-weight-display: {{700}};

  /* Spacing */
  --space-unit: {{8px}};

  /* Motion */
  --ease-entrance: {{cubic-bezier(0.16, 1, 0.3, 1)}}; /* easeOutExpo */
  --ease-exit: {{cubic-bezier(0.7, 0, 0.84, 0)}};      /* easeInExpo */
  --duration-fast: {{200ms}};
  --duration-medium: {{600ms}};
  --duration-slow: {{1200ms}};
  --stagger-step: {{60ms}};
}
```

---

## 6. Scene Composition / Layers

List every visual element, back to front.

| Layer | Element             | z-index | Description                          |
|-------|----------------------|---------|----------------------------------------|
| 1     | `{{background}}`     | 0       | `{{e.g. gradient plane}}`              |
| 2     | `{{shape group A}}`  | 1       | `{{e.g. 5 fragments of the logomark}}` |
| 3     | `{{wordmark}}`       | 2       | `{{e.g. text, appears after shapes}}`  |

---

## 7. Motion Timeline

Time-coded, beat by beat. Use the tokens from Section 5, not raw values.

| Time (s)    | Element        | Action                                            | Easing               |
|-------------|-----------------|----------------------------------------------------|------------------------|
| 0.0 – 0.2   | `{{background}}` | Fade in (`opacity 0→1`)                            | `var(--ease-entrance)` |
| 0.2 – 0.8   | `{{shape group A}}` | Fly in from offscreen, staggered by `var(--stagger-step)`, settle with slight overshoot | `var(--ease-entrance)` |
| 0.8 – 1.1   | `{{wordmark}}`   | Scale up 0.9→1 + fade in                          | `var(--ease-entrance)` |
| 1.1 – 2.8   | *(hold)*        | Idle/breathing loop (optional subtle motion)      | —                       |
| 2.8 – 3.5   | all             | Exit / loop reset                                 | `var(--ease-exit)`     |

---

## 8. Motion Principles Checklist

Senior-designer quality bar — every entry below must be a deliberate choice, not a default:

- [ ] **Easing** — no linear motion on anything meant to feel alive; entrances ease-out, exits ease-in
- [ ] **Anticipation** — key moves telegraphed with a small counter-motion before the main action
- [ ] **Overshoot / settle** — elements that "arrive" slightly overshoot and settle rather than stop dead
- [ ] **Stagger** — grouped elements offset in time, not all moving simultaneously
- [ ] **Secondary motion** — at least one element has a subordinate follow-through (e.g. a trailing shadow, a rotating accent)
- [ ] **Contrast in timing** — mix of fast/snappy and slow/deliberate beats; avoid uniform pacing

---

## 9. Interaction / Trigger

- **Trigger:** `{{on page load | on scroll into view | on hover | on click}}`
- **Repeat:** `{{loop indefinitely | play once and hold last frame | replay on re-trigger}}`

---

## 10. Performance Constraints

- Animate only GPU-accelerated properties: `transform`, `opacity` (avoid animating `top/left/width/height/box-shadow` directly)
- Target `{{60fps}}` on `{{target device class, e.g. mid-range mobile}}`
- Respect `prefers-reduced-motion`: `{{fallback behavior, e.g. cross-fade only, no movement}}`
- No layout thrashing — batch DOM reads/writes if using vanilla JS

---

## 11. Constraints / Don'ts

- `{{e.g. no external image assets — shapes must be pure CSS/SVG}}`
- `{{e.g. must work without a build step — plain <script> tags}}`
- `{{e.g. total JS bundle under 30kb}}`

---

## 12. Acceptance Criteria

- [ ] Matches the concept and mood described in Section 2
- [ ] All beats in the Motion Timeline (Section 7) are present and timed correctly
- [ ] Runs at target frame rate with no visible jank
- [ ] Loops/resets cleanly with no visual pop or flash
- [ ] Respects `prefers-reduced-motion`
