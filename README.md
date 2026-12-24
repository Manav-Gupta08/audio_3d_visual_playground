# Immersive 3D Audio-Visual Playground

> Where sound becomes something you can see.

**[Open the live demo](https://manav-gupta08.github.io/audio_3d_visual_playground/)**

Drop in a track and step inside it. Five 3D environments, each with its own geometry, shaders, camera and lighting, respond to live Web Audio analysis in the browser. No file to hand? Let it listen to your microphone or to music playing in another tab. Everything stays on your device: nothing is uploaded or recorded.

![Landing view with sculpted title](docs/images/landing.jpg)

## Environments

|                                       |                                                                                                                                                             |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![The Void](docs/images/void.jpg)     | **The Void.** A displaced sculpture inside gyroscopic rings. Bass deforms it, mids spin the rings, highs light the dust, and the halo is the full spectrum. |
| ![Nebula](docs/images/nebula.jpg)     | **Nebula.** Ray-marched dust around a luminous core. Bass lights the cloud from within, mids drive its drift, treble sets off small bursts.                 |
| ![Abyss](docs/images/abyss.jpg)       | **Abyss.** Swimmers, kelp and moored buoys under caustic light. Lows swell the water and contract the bells, highs trigger bioluminescence.                 |
| ![Fracture](docs/images/fracture.jpg) | **Fracture.** Glass held mid-shatter. Each transient strikes a damped spring that pushes shards, seams and lettering apart.                                 |
| ![Horizon](docs/images/horizon.jpg)   | **Horizon.** An eclipsed sun over reflective water. The ridgeline is shaped by the spectrum, bass rolls in as waves, treble brightens the band.             |

## Getting started

Requires Node.js 18.18 or newer and a browser with WebGL 2.

```bash
npm install
npm run dev
```

| Script                   | Purpose                                       |
| ------------------------ | --------------------------------------------- |
| `npm run dev`            | Start the development server                  |
| `npm run build`          | Typecheck and build for production            |
| `npm run preview`        | Serve the production build                    |
| `npm run test`           | Run unit tests                                |
| `npm run lint`           | Lint the project                              |
| `npm run typecheck`      | Typecheck without building                    |
| `npm run format`         | Format with Prettier                          |
| `npm run build:typeface` | Regenerate the outlines used for 3D lettering |

Every push to `main` is checked and deployed to GitHub Pages by [a workflow](.github/workflows/deploy.yml). It needs **Settings → Pages → Source** set to **GitHub Actions** once. Any static host works too: publish the `dist` folder.

## Controls

| Input                   | Action                         |
| ----------------------- | ------------------------------ |
| Drop a file anywhere    | Load and play it               |
| Microphone button       | Follow live sound in the room  |
| Shared tab button       | Follow sound from another tab  |
| Drag the central object | Turn it                        |
| Drag elsewhere          | Orbit the camera               |
| Scroll or pinch         | Change distance                |
| Click                   | Send a pulse through the scene |
| `Space`                 | Play or pause                  |
| `Left` / `Right`        | Seek 5 seconds                 |
| `M`                     | Mute                           |
| `Esc`                   | Close the settings drawer      |

The settings drawer holds visual intensity, sensitivity, motion speed, particle density, quality, colour palette, an optional ambient drone and PNG export. Preferences are saved locally.

Sharing a tab's sound works in Chrome and Edge: pick the tab and leave its audio switched on. Live sound needs HTTPS or localhost.

MP3 and WAV play everywhere. FLAC, OGG, Opus, M4A and AAC depend on the browser, and unsupported files are explained rather than failing silently.

## How it works

### Audio

```text
media element ─┬─ analyser ── bands, spectrum, transients ── shared signal
               └─ gain ────── speakers
microphone or tab ─ analyser
```

- Live input goes to the analyser only. Sending it to the speakers would cause echo or feedback.
- The analyser sits before the gain node, so volume and mute never flatten the visuals.
- Bass, mid, treble and energy are normalised against their own recent peak. Quiet masters move the scene as much as loud ones, and silence stays at zero.
- Transients come from spectral flux with an adaptive threshold, not from a volume cutoff.
- Attack and release are damped separately, independent of frame rate.

### Rendering

- **No per-frame React renders.** Audio values are written to one mutable signal, copied once per frame into uniform objects that every material shares by reference. Zustand holds only discrete state.
- **One canvas, always mounted.** Each environment has its own eased presence value. Outgoing scenes fade fully before they unmount, and switching mid-fade reverses smoothly.
- **Motion lives on the GPU.** Particles, ribbons, shards and monoliths are instanced and animated in vertex shaders. Density changes only the instance count.
- **Affordable volumetrics.** The nebula samples a small tiling 3D noise texture instead of evaluating noise at each step.
- **Cheap reflections.** Horizon mirrors its geometry and evaluates the sky analytically in the water shader, with no second scene pass.

### Resilience

- Quality tiers cap pixel ratio, particle count, multisampling, bloom and ray-march steps. When frames stay slow, resolution drops by only as much as the measured frame time calls for.
- Lost WebGL contexts are restored automatically, with a manual rebuild as a fallback. Playback continues meanwhile.
- A new file is probed before it replaces the current one, so a damaged file never interrupts playback.
- `prefers-reduced-motion` slows the scene, removes parallax and softens flashes.

## Structure

```text
src/
├── app/          Shell, viewport layer and top-level composition
├── audio/        Engine, analyser, beat detection, file validation
├── components/   Landing, player, navigation, controls, shared UI
├── config/       Environments, palettes, quality tiers, settings
├── hooks/        Shortcuts, idle detection, disposal, fitting
├── scenes/       One folder per environment, plus shared scene systems
├── shaders/      GLSL, grouped to match the scenes
├── store/        Experience, player and settings state
├── styles/       Design tokens and global styles
└── utils/        Damping, geometry, noise and formatting helpers
```

## Built with

React, TypeScript, Vite, Three.js, React Three Fiber, postprocessing, Zustand, Tailwind CSS, Framer Motion and Lucide.

Type is set in Cormorant Garamond, Inter and JetBrains Mono, all under the SIL Open Font License. The subset outlines used for 3D lettering ship with [their licence](src/assets/display.typeface.LICENSE).

## Licence

The code is available under the [MIT Licence](LICENSE). The fonts keep their own licence, noted above.

## Author

**Manav Gupta**

CyberSecurity Student | Software Developer | Backend Engineer
