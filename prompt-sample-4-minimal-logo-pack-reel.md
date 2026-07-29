# Motion Prompt — "Spark-Burst Badge" Logo Sting

> A motion-choreography brief for a single, tight logo sting (~6s). The goal is the
> **movement**: an impact of light bursts outward, snaps a badge into being, and the
> tagline streaks in behind it. One punchy gesture, then a confident hold — animate the
> *arrival* with everything you've got; the composition is simple on purpose.

---

## The one-line intent

A pinpoint ignites into a **radial spark-burst**, and out of that impact a white badge
**pops into place** with the play-mark inside — then the tagline **streaks in** on
motion-blur and everything settles into a clean, held lockup.

**Everything arrives with velocity.** Nothing fades in place — the badge is *punched*
into the frame by the burst, and the type is *thrown* in and snaps sharp.

---

## Stage & feel

- **Canvas:** 16:9, ~982×550 (design at 1920×1080, scale down). 60fps. ~6.2s total —
  ~1.5s to build, ~1.5s for the type, then a ~3s hold. No exit; it lands and stays.
- **Single color world:** flat bright azure background (`#0d9bff`), a **white
  rounded-square badge** holding the blue mark, white text to its right.
- **The mark:** a rounded play-triangle with a **folded top-left corner** (paper-fold
  shading), in a blue→lighter-blue gradient, centered inside the badge.
- **Typography:** `MINIMAL LOGO PACK` in bold condensed caps; `YOUR TAGLINE HERE` in a
  thin lighter weight beneath it. Wide, confident spacing.
- **Overall energy curve:** silent charge → sharp impact → quick type flourish → calm
  hold. One accent beat, cleanly resolved.

---

## Cast of moving objects

| # | Object | Role in the motion |
|---|--------|--------------------|
| A | **Ignition core** | tiny square glyph + thin ring at center; the seed of the impact |
| B | **Spark-burst streaks** | ~8–12 short curved white dashes that fly outward with motion-blur |
| C | **Guide ring** | a thin circle that scribes/pulses around the core as the badge forms |
| D | **Badge** | white rounded-square that scales up with overshoot to hold the mark |
| E | **Play-mark** | blue folded-corner play-triangle that pops in inside the badge |
| F | **Tagline block** | `MINIMAL LOGO PACK` / `YOUR TAGLINE HERE`, revealed by streaking char-stagger |

---

## Motion choreography (beat by beat)

Timings are targets — prioritize the *feel* of the impact and the snap over exact seconds.

### Beat 1 · Ignition & spark-burst (0.0 – 0.7s) — the impact
- A couple of faint **spark specks** flick near center (anticipation), then the
  **ignition core (A)** flashes: a tiny square glyph with a thin ring.
- On the impact frame, **~8–12 spark-burst streaks (B)** fly **radially outward** —
  short, slightly *curved* white dashes with strong **motion-blur**, staggered by a few
  ms and easing out fast (`easeOutExpo`), fading as they travel. A clean starburst.
- *Feeling:* a struck match. Sudden release of energy from a single point.

### Beat 2 · Badge punches in (0.5 – 1.3s)
- A thin **guide ring (C)** scribes/pulses around the core as the **badge (D)** —
  a white rounded-square — **scales up from ~0.6 with an `easeOutBack` overshoot**,
  settling back to 1.0 (punched into place *by* the burst, not faded up).
- The blue **play-mark (E)** pops in inside the badge on its own smaller overshoot,
  ~60ms after the badge so it reads as a second, subordinate beat.
- Sparks finish fading; the guide ring contracts and dissolves.
- *Feeling:* a stamp landing. Crisp, techy, decisive.

### Beat 3 · Tagline streaks in (1.3 – 3.0s)
- To the **right of the badge**, the **tagline (F)** assembles with a **glitchy
  char-stagger**: glyphs **slide in horizontally with motion-blur**, arriving
  *out of order* and slightly over-spaced ("PA C K") before **snapping** to final
  kerning. `MINIMAL LOGO PACK` leads; `YOUR TAGLINE HERE` streaks in just beneath it.
- *Feeling:* a kinetic flourish. Text *thrown* in and locked, never cross-faded.

### Beat 4 · Hold (3.0 – 6.2s)
- The full lockup holds, centered-left badge + right-aligned type. Keep a **very subtle
  idle** — a faint breathing scale on the badge (`1.0 ↔ 1.01`, ~4s) or a slight glow
  pulse — so the frame never feels frozen. Ends on the held frame (no exit transition).
- *Feeling:* landed. Clean, confident, brand-forward.

---

## Motion principles — the quality bar

Treat these as non-negotiable; they're what make a sting feel premium.

- **Everything eases, nothing is linear.** Impact and entrances `easeOutExpo`, badge/
  mark pops `easeOutBack`, type on `easeOutExpo` per glyph.
- **Velocity + motion-blur on every entrance.** Spark streaks, the badge pop, and each
  letter arrive *moving* and streaked, then snap sharp. Nothing materializes at rest.
- **Impact drives the build** — the badge is *punched* into place *by* the burst; the
  energy of the starburst becomes the badge's overshoot. Cause and effect, not two
  unrelated fades.
- **Overshoot & settle** on the badge and mark pops, then a clean beat of stillness.
- **Char-stagger the type**, out-of-order and glitchy, snapping to kerning — *typed by
  motion*, never a cross-fade.
- **Subordinate timing** — the mark pops *after* the badge, the tagline *after* the
  mark. Layered arrivals, never all-at-once.

---

## Build notes (recommended, not prescriptive)

- **Engine:** GSAP timeline for the choreography; SplitText (or per-glyph spans) for the
  char-stagger. A single scrubbable timeline is plenty for a 6s sting.
- **Spark-burst:** ~10 short capsule/line dashes on radial angles, each tweened outward
  with a velocity-based streak (elongate in travel direction) + fade; stagger a few ms.
- **Badge pop:** animate `transform: scale` with an `easeOutBack`; put the mark on a
  slightly later, smaller overshoot. Guide ring via SVG stroke-dashoffset draw-on.
- **Performance:** animate `transform`/`opacity`/`filter` only. Target a smooth 60fps.
- **`prefers-reduced-motion`:** drop the burst and streaks — cross-fade the badge in and
  fade the type as one block, no travel.

## Acceptance — judge it by the motion
- [ ] The **spark-burst reads as an impact** — curved, motion-blurred streaks flying out, staggered
- [ ] The badge is **punched in with overshoot**, not faded, and the mark pops just after it
- [ ] The tagline **types in on a glitchy char-stagger** and snaps to kerning
- [ ] Arrivals are **layered** (burst → badge → mark → type), never simultaneous
- [ ] Every entrance carries **velocity + motion-blur** and lands sharp
- [ ] The final lockup **holds and breathes** rather than freezing
