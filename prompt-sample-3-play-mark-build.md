# Motion Prompt — "Particle-Assembled Play-Mark" Logo Build

> A motion-choreography brief. The goal is not a static composition — it's the
> **movement**: how energy is born from a single point, scatters into matter,
> and resolves into a logo. Read the beats as a dance, and animate the *transitions
> between* states with as much care as the states themselves.

---

## The one-line intent

A pinpoint of light breathes, spins itself into an orbital field, detonates into a
shower of drifting capsules, then gathers that matter inward until it snaps into a
crisp play-mark — which ignites with color as rings pulse outward and the wordmark
settles beneath it.

**Everything is motion.** No element simply "appears" — it arrives *from* somewhere,
*with* momentum, and *settles* rather than stops.

---

## Stage & feel

- **Canvas:** 16:9, ~982×550 (design at 1920×1080, scale down). 60fps. ~16.5s total.
- **Background:** deep navy diagonal gradient (top-left `#2a3352` → bottom-right `#141b30`),
  static, with a barely-there vignette so lit objects pop.
- **Palette of light:** pure white particles/rings; a teal→blue logo gradient
  (`#3fe0c8` bottom-left → `#2a7fff` right); a cool teal-green (`#4fd6a0`) accent
  glow in the orbital phase.
- **Overall energy curve:** slow-mysterious → sudden-scatter → gathering-tension →
  crisp-resolve → calm-hold. Contrast in pacing is the whole point.

---

## Cast of moving objects

| # | Object | Role in the motion |
|---|--------|--------------------|
| A | **Seed dot** | single glowing point; the origin of all energy |
| B | **Pulse rings** | thin expanding circles radiating from the seed |
| C | **Comet dot + dotted trail** | draws the orbital circle by traveling its circumference |
| D | **Orbital field** | concentric rings + dotted orbit tracks + teal-green sweep + ~20 scattered star-specks |
| E | **Capsule particles** (~30–40) | white rounded-rectangle "pills", varied sizes; the raw matter |
| F | **Play-mark** | rounded-triangle play button with a folded top-left corner (paper-fold shading) |
| G | **Assembly rings** | concentric rings that pulse outward from the mark on ignition |
| H | **Wordmark** | `WWW.RENDERFOREST.COM`, wide letter-spacing, thin caps |

---

## Motion choreography (beat by beat)

Timings are targets — prioritize the *feel* of each transition over exact seconds.

### Beat 1 · Birth — the seed breathes (0.0 – 1.5s)
- Seed dot **(A)** fades up at center and **breathes**: scale `0.6 → 1.1 → 1.0`
  on a soft ease-in-out, like a slow heartbeat.
- Each breath emits a **pulse ring (B)** that expands outward (`scale 0.5 → 3`,
  `opacity 0.6 → 0`) on `easeOutQuad`, ~1s lifespan. 1–2 pulses.
- *Feeling:* anticipation. Quiet, hypnotic, holding potential energy.

### Beat 2 · The orbit draws itself (1.5 – 2.6s)
- A bright **comet dot (C)** launches from the seed and travels a **circular path**,
  leaving a **dotted trail** that *draws* the orbit's circumference as it goes —
  the ring is literally painted by motion, not faded in.
- As the comet closes the loop, the full **orbital field (D)** blooms: concentric
  rings scale up from center (`easeOutExpo`), dotted orbit tracks **rotate slowly**
  (continuous, opposite directions for inner/outer for parallax), and a **teal-green
  radial sweep** rotates once around like a radar hand.
- Star-specks **fade in staggered** across the field and **twinkle** (subtle opacity flicker).
- *Feeling:* order emerging from the point. Slow, deliberate, alive with rotation.

### Beat 3 · Detonation into matter (2.6 – 4.3s) — the energy peak
- The orbital field **collapses inward briefly** (anticipation: scale `1 → 0.9`,
  ~0.15s) then **bursts**: rings snap out and fade, and the field's energy
  converts into **~30–40 capsule particles (E)** that scatter across the frame.
- Capsules **rain/stream** — predominantly vertical drift with strong **directional
  motion-blur streaks** on the fast ones. **Stagger** their entry heavily (±0.4s
  spread) so it reads as a shower, never a single pop.
- Vary per-capsule: size, speed, drift angle, and a slight **rotation wobble**.
  Fast capsules elongate (motion-blur / velocity stretch); slow ones drift and settle.
- *Feeling:* release. Explosive but graceful — matter suspended, not chaos.

### Beat 4 · Gathering — matter finds form (4.3 – 6.2s)
- The scattered capsules **reverse course** and **stream toward center**, each on
  its own eased path (`easeInOutCubic`), arriving **staggered** so the mark builds
  progressively rather than assembling all at once.
- As they converge they **merge/absorb** into the silhouette of the **play-mark (F)**,
  which forms first in **white/grey with a soft drop shadow** and a **folded
  top-left corner** (a lighter flap that reads as a peeled page — give it a 3D tilt).
- A couple of **straggler capsules orbit** the forming mark and get **sucked in last**
  (secondary motion / follow-through) — the detail that sells it.
- Mark **settles with a micro-overshoot**: scale `1.04 → 1.0`, ~0.2s `easeOutBack`.
- *Feeling:* tension resolving. Magnetic, inevitable, a snap into place.

### Beat 5 · Ignition — color & pulse (6.2 – 8.0s)
- The white mark **fills with the teal→blue gradient**, sweeping diagonally from the
  bottom-left corner across to the right (a wipe/gradient-reveal, ~0.5s) — as if
  charging with energy.
- On the ignition frame, **assembly rings (G)** pulse **outward** from the mark
  (2–3 concentric circles, `scale 0.8 → 2.2`, `opacity 0.5 → 0`, staggered 0.12s).
- A soft circular **glow bubble** blooms behind the mark then gently contracts and holds.
- Optional micro-beat: the folded corner **glints** (a light sweep across it).
- *Feeling:* the payoff. Crisp, confident, a heartbeat of arrival.

### Beat 6 · Resolve & hold (8.0 – 16.5s)
- Rings finish fading; glow settles. The mark holds centered with a **very subtle
  idle** — a slow breathing scale (`1.0 ↔ 1.015`, ~4s cycle) or a faint glow pulse
  so the frame never feels frozen.
- **Wordmark (H)** `WWW.RENDERFOREST.COM` **rises in** from ~8px below with a fade
  (`opacity 0→1`, `y +8→0`, `easeOutExpo`), letters optionally **staggered** left-to-right.
- Hold to the end. If looped, reset via a clean cross-fade — never a hard cut.
- *Feeling:* calm confidence. The brand, landed.

---

## Motion principles — the quality bar

Treat these as non-negotiable; they're what separate this from a slideshow.

- **Everything eases.** No linear tweens. Entrances `easeOut*`, exits `easeIn*`,
  travels `easeInOut*`. Nothing starts or stops at constant velocity.
- **Anticipation before every big move** — the field dips before it bursts; the mark
  overshoots before it settles. Wind up, then release.
- **Overshoot & settle**, never dead stops — the play-mark and wordmark both arrive
  slightly past their mark and ease back.
- **Stagger relentlessly** — the capsule shower, the convergence, the ignition rings,
  the wordmark letters. Offset in time so groups feel like matter, not sprites.
- **Secondary motion** — motion-blur streaks on fast capsules, straggler particles
  that orbit and get absorbed last, rotating orbit tracks, twinkling specks, the
  corner glint. At least one subordinate follow-through per beat.
- **Contrast in timing** — slow/hypnotic birth (Beats 1–2) against the sudden
  detonation (Beat 3) against the crisp snap (Beats 4–5). Pace is the drama.
- **Momentum is conserved** — objects carry velocity between states; the orbit's
  energy *becomes* the capsules, the capsules *become* the mark. Nothing teleports.

---

## Build notes (recommended, not prescriptive)

- **Engine:** GSAP timeline (or `requestAnimationFrame`) for choreography; render
  particles and the orbital field to `<canvas>` for the shower/blur; SVG or CSS for
  the crisp play-mark and wordmark. Master timeline scrubbable for tuning.
- **Motion-blur** on capsules: velocity-based streak (draw elongated in travel
  direction, or a short trail buffer) — cheaper and better-looking than real blur.
- **Performance:** animate `transform`/`opacity` only for DOM/SVG layers; keep the
  particle system on canvas. Target a smooth 60fps.
- **`prefers-reduced-motion`:** skip the shower/burst — cross-fade seed → assembled
  colored mark → wordmark, no travel.

## Acceptance — judge it by the motion
- [ ] Energy visibly **transfers** point → orbit → particles → mark (no teleporting)
- [ ] The capsule shower reads as **staggered matter** with real motion-blur, not a pop
- [ ] The play-mark **snaps with overshoot** and its folded corner reads as 3D
- [ ] Ignition lands on a beat: color wipe + outward ring pulse feel like one impact
- [ ] Pacing contrast is obvious — slow birth vs. sudden burst vs. crisp resolve
- [ ] Wordmark rises and settles; final hold breathes rather than freezes
- [ ] Loop/reset (if any) is a clean cross-fade with no visual pop
