<<<<<<< HEAD
# Anushka Singh — Cinematic Portfolio Hero

A fullscreen, video-driven hero section for a developer portfolio, built with
Next.js (App Router), React, Three.js, and GSAP.

## What's inside

```
app/
  layout.jsx        → root layout, loads Fraunces + Inter fonts
  page.jsx           → renders <VideoHero /> with your name/role
  globals.css        → minimal reset
components/
  VideoHero.jsx       → the hero section itself (video, overlay, controls)
  VideoHero.module.css→ design tokens + all hero styling
  CinematicLayer.jsx  → Three.js ambient particle layer (signature visual)
public/
  hero-video.mp4      → your talking-head video (already included)
```

## Design notes

The palette was pulled directly from your video: near-black base, warm
amber for the desk lamp glow (signature accent), and cool cyan for the
monitor/dashboard glow (secondary accent). The particle layer in
`CinematicLayer.jsx` deliberately mixes both — warm dust motes and small
cyan "data" motes — instead of generic white bokeh, so the atmosphere
echoes the room your avatar is sitting in.

Display type is **Fraunces** (a serif with real character, used only for
your name) paired with **Inter** for everything else — role text, captions,
controls.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Customizing

All copy lives in `app/page.jsx` as props on `<VideoHero />`:

```jsx
<VideoHero
  videoSrc="/hero-video.mp4"
  firstName="Anushka"
  lastName="Singh"
  role="Software Developer"
  roleDetail="Building with Python, ML & DSA — open to internship opportunities."
/>
```

Swap `videoSrc` for a new file dropped into `public/` if you generate a
different take of the talking-head video later.

## Next steps

This is the hero section only — the "next section" placeholder in
`app/page.jsx` is where you'd add Projects, Skills, and Contact sections
to complete the rest of the portfolio.
=======
# Portfolio
>>>>>>> 47afeba864a3e4267e4a65438efe5b43b27352d0
