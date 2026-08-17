---
name: "remotion-dev"
description: "Adds Remotion Player/Compositions to this Vite+React app. Invoke when you want animated, programmatic video UI (hero videos, overlays, motion graphics) instead of plain <video>."
---

# Remotion Dev

## Purpose

Use Remotion to render video UI with React (compositions) and play it inside the app using `@remotion/player`.

## When to Invoke

- User wants “Remotion”, “Remotion player”, “compositions”, or programmatic video overlays.
- You need a richer hero/video section than a basic `<video>` tag (overlays, timed text, motion graphics).
- You want a single reusable composition for multiple pages (Home hero, Watch Demo, etc.).

## Project Conventions

- This repo uses Vite + React + TypeScript.
- Keep changes minimal and prefer editing existing files.
- Do not add comments unless asked.

## Installation

```bash
npm i remotion @remotion/player
```

## Usage Pattern

1) Create a composition component that receives `inputProps`:

```tsx
import { AbsoluteFill, Video } from 'remotion'

export function HeroVideoComposition({ src }: { src: string }) {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      <Video src={src} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(...)' }} />
    </AbsoluteFill>
  )
}
```

2) Render it using the Player:

```tsx
import { Player } from '@remotion/player'

<Player
  component={HeroVideoComposition}
  inputProps={{ src }}
  durationInFrames={30 * 60}
  fps={30}
  compositionWidth={1920}
  compositionHeight={1080}
  autoPlay
  loop
  muted
  controls={false}
  style={{ width: '100%', height: '100%' }}
/>;
```

## Notes

- `durationInFrames` can be approximate if looping; set a sensible length (e.g., 30–120 seconds).
- For exact durations, measure the source video length and derive frames (`seconds * fps`).

