# MAD & NOMAD — Website Building Blueprint
### For ingestion by an AI coding agent (Bolt.new / Cursor / Claude Code)

**Role context for the agent executing this:** You are building a storytelling-driven marketing site for a 100-year-old heritage bungalow-turned-backpacker-hostel in the tea estates above Coonoor, Tamil Nadu. The property's own signage — a hand-carved wooden board swinging on iron chains against misty tea rows — is the visual DNA of this brand. Every design decision below is derived from that subject, not from generic "travel site" defaults.

---

## 0. Design Thesis (read before writing any code)

**Do not default to:** cream-background/terracotta-accent/serif-hero (generic AI travel-site look), near-black/neon-accent (generic "modern tech" look), or a broadsheet grid. None of those belong to a misty tea-estate bungalow.

**Ground truth for this brand:**
- A 100-year-old colonial-era bungalow, working tea estate, private waterfalls, stargazing zones
- Existing physical signage: dark carved wood, cream serif lettering, hung on visible chains, slightly weathered — this is the brand's actual artifact, not a metaphor invented for the web
- Audience: backpackers who want authenticity and a story, not a resort

**Token system (derive all Tailwind config and CSS variables from this):**

| Token | Value | Use |
|---|---|---|
| `--color-canopy` | `#2B3A2E` | Deep tea-leaf green — nav, footer, dark sections |
| `--color-bark` | `#4A2E1F` | Weathered wood brown — the signboard, primary CTA surface |
| `--color-mist` | `#EFE9DC` | Warm fog cream — body background, light sections |
| `--color-brass` | `#C08A4E` | Aged brass/chain accent — CTA text, hover states, dividers |
| `--color-roof` | `#8B4A3D` | Faded terracotta roof-tile red — sparing accent only |
| `--color-fog-blue` | `#8FA3A6` | Distant-hill haze — used only in gradients/overlays, never flat fills |

- **Display face:** a carved-letterform serif with real character (e.g. Fraunces or Canela-style — high contrast, slightly irregular) for the wordmark and section headers, echoing the hand-carved sign.
- **Body face:** a plain, warm humanist sans (e.g. Inter or General Sans) — the sign is the personality, the body text should get out of the way.
- **Utility face:** a monospace or small-caps tracked-out sans for eyebrows/labels ("THE BUNGALOW", "GALLERY") — matches the nav in the reference screenshot.

**Signature element:** the swinging carved signboard becomes a real interactive 3D object in the hero (Section 4.2), not a flat image. This is the one place the site spends its animation budget generously. Everything else stays quiet and disciplined around it.

---

## 1. Tech Stack & Dependency Manifest

```bash
npm create vite@latest mad-and-nomad -- --template react-ts
cd mad-and-nomad

npm install tailwindcss @tailwindcss/vite
npm install gsap @gsap/react
npm install framer-motion
npm install three @react-three/fiber @react-three/drei
npm install clsx
```

- **React 18 + Vite** (not Next.js, unless SSR/SEO for a booking funnel is explicitly required — a single-page marketing site does not need SSR complexity)
- **GSAP + `@gsap/react`** — the `useGSAP()` hook is mandatory, not raw `useEffect`, for correct React 18 Strict Mode cleanup
- **Framer Motion** — component-level only, never scroll-linked (see Section 3, Rule 2)
- **React Three Fiber + drei** — drei gives you `Environment`, `Float`, `useTexture`, `PerformanceMonitor` for free; use them instead of hand-rolling

---

## 2. Folder Architecture

```
src/
  components/
    layout/
      Navbar.tsx
      Footer.tsx
      WhatsAppCTA.tsx
    hero/
      Hero.tsx                  // orchestrates GSAP timeline + Canvas
      SignboardScene.tsx        // R3F scene, default export = <Canvas> contents only
      SignboardMesh.tsx         // the 3D carved sign object
      HeroFallback.tsx          // static/CSS version for low-end devices
    story/
      BungalowStory.tsx         // pinned horizontal-scroll narrative
    gallery/
      Gallery.tsx
      GalleryItem.tsx
      Lightbox.tsx
    location/
      LocationScene.tsx         // R3F terrain/map
      LocationMarker.tsx
      LocationCard.tsx          // Framer Motion AnimatePresence info card
  hooks/
    useGSAPTimeline.ts
    useDeviceTier.ts            // detects low-end / reduced-motion / mobile
  lib/
    gsapConfig.ts                // ScrollTrigger + SplitText registration, matchMedia breakpoints
    clock.ts                     // shared ticker bridging GSAP <-> R3F (see Section 3)
  App.tsx
  main.tsx
```

---

## 3. THE CRITICAL GUARDRAILS — Animation Engine Coexistence Protocol

Three animation systems in one React tree will fight over the render loop and the DOM/scene graph if you don't assign each one a strict, non-overlapping job. Follow these rules exactly.

### Rule 1 — One authority per animation *type*, never two engines animating the same property

| Animation type | Owner | Never use for this |
|---|---|---|
| Scroll-linked (pin, scrub, reveal-on-scroll, parallax) | **GSAP ScrollTrigger** | Framer Motion's `useScroll`/`useTransform` — do not use these hooks anywhere in this project |
| Component micro-interactions (hover, tap, focus, layout shift, mount/unmount, route/lightbox transitions) | **Framer Motion** | GSAP — don't hand-roll hover states in GSAP when Framer Motion's `whileHover`/`whileTap`/`AnimatePresence` already does it declaratively |
| 3D object properties inside the Canvas (rotation, position, material uniforms) | **GSAP tweening refs**, read each frame by R3F's `useFrame` | Framer Motion has no authority inside a `<Canvas>` — it cannot animate Three.js objects at all |
| Continuous ambient motion (idle sign sway, floating dust) | **R3F `useFrame`** with a plain sine/noise function, OR `drei`'s `<Float>` | GSAP — don't spin up a GSAP tween for a value that updates every single frame forever; that's what `useFrame` is for |

### Rule 2 — GSAP is the single scroll authority, full stop

Do not import `useScroll` from `framer-motion` anywhere. If a component needs to react to scroll position, it subscribes to a GSAP `ScrollTrigger` and pushes values via refs. Mixing two scroll-position listeners on the same viewport reliably produces jitter because they sample scroll on different frames.

### Rule 3 — R3F's render loop and GSAP's ticker share one clock

By default, R3F runs its own `requestAnimationFrame` loop (`frameloop="always"`) completely independent of GSAP's ticker. For scroll-scrubbed 3D (the sign's sway responding to `ScrollTrigger`'s `scrub`), that's fine — R3F just reads whatever value GSAP last wrote to a ref. But if you're seeing 3D lag behind the scroll, put the Canvas on-demand and drive it explicitly:

```tsx
// lib/clock.ts
import { useThree } from '@react-three/fiber'

// Inside SignboardScene.tsx, if using frameloop="demand":
const invalidate = useThree((s) => s.invalidate)
// call invalidate() inside the GSAP onUpdate callback that touches the ref
```

For most cases here, `frameloop="always"` on the Canvas is simpler and fine — three.js objects are cheap (primitive geometry, no heavy GLTFs per Section 5). Only switch to `"demand"` if profiling shows the idle GPU cost matters on mobile.

### Rule 4 — GSAP never touches React state; React state never drives per-frame animation

```tsx
// ❌ WRONG — causes a re-render on every scroll tick
const [rotation, setRotation] = useState(0)
gsap.to({}, { onUpdate: () => setRotation(r => r + 1) })

// ✅ RIGHT — GSAP writes directly to a Three.js object via ref, no re-render
const signRef = useRef<THREE.Group>(null)
useGSAP(() => {
  gsap.to(signRef.current!.rotation, {
    z: 0.15,
    scrollTrigger: { trigger: '#hero', scrub: 1 },
  })
})
```

### Rule 5 — Cleanup is mandatory and automatic: use `useGSAP()`, not `useEffect`

```tsx
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

function BungalowStory() {
  const scope = useRef(null)
  useGSAP(() => {
    gsap.timeline({ scrollTrigger: { trigger: scope.current, pin: true, scrub: true } })
      .to('.panel', { xPercent: -100 * (panelCount - 1), ease: 'none' })
  }, { scope }) // auto-reverts all tweens/ScrollTriggers on unmount — critical in Strict Mode
  return <section ref={scope}>…</section>
}
```

### Rule 6 — Register plugins once, client-side only

```ts
// lib/gsapConfig.ts
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(ScrollTrigger, SplitText)
export default gsap
```
Import this module once at the top of `main.tsx`. Never re-register inside a component.

### Rule 7 — Respect `prefers-reduced-motion` and low-end devices at the architecture level, not as an afterthought

```ts
// hooks/useDeviceTier.ts
export function useDeviceTier() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lowEnd = navigator.hardwareConcurrency <= 4 || /Mobi/.test(navigator.userAgent)
  return { skip3D: reducedMotion || lowEnd }
}
```
`Hero.tsx` branches on `skip3D` to render `HeroFallback.tsx` (a static image + light CSS parallax) instead of mounting the `<Canvas>` at all — don't mount R3F and then hide it, don't render it and disable animation; skip the mount entirely so low-end devices never pay the WebGL cost.

Use `gsap.matchMedia()` for responsive tween variants (e.g. no pin-scrub horizontal story on narrow viewports — swap to vertical stack):
```ts
useGSAP(() => {
  const mm = gsap.matchMedia()
  mm.add('(min-width: 768px)', () => { /* pinned horizontal timeline */ })
  mm.add('(max-width: 767px)', () => { /* simple fade-in-on-scroll, no pin */ })
}, { scope })
```

---

## 4. Section-by-Section Blueprint

### 4.1 Navbar
Translucent dark canopy-green bar, sticky, blurs on scroll past hero (Framer Motion `animate` on a `backgroundColor`/`backdropFilter` variant triggered by a simple `IntersectionObserver` on the hero, **not** GSAP — this is a discrete on/off state, exactly Framer Motion's job). Links: "The Bungalow / Gallery / Location". CTA pill: "WhatsApp Us" in brass-on-bark, `whileHover={{ scale: 1.04 }}` `whileTap={{ scale: 0.97 }}`.

### 4.2 Hero — "The Swinging Signboard" (signature element)
- Full-bleed `<Canvas>` background: a low-poly/gradient-shader tea-estate hillside (do not load a heavy photo texture here — build the misty green ridgeline from a couple of instanced plane geometries with a custom vertex-noise shader, or `drei`'s `<Environment>` with a cheap gradient; keep triangle count low)
- The 3D signboard: a single extruded/rounded-box mesh, carved-wood material (`MeshStandardMaterial`, brown, low roughness variation via noise texture), suspended by two thin cylinder "chains", `<Float floatIntensity={0.4} rotationIntensity={0.15}>` from drei for idle sway
- GSAP ScrollTrigger pins the hero (`pin: true`) for the first ~120vh of scroll. As the user scrolls: the sign swings further (rotation.z tween on the ref), the chains "pull taut," and the wordmark kinetic-types in using `SplitText` (chars stagger-reveal)
- Mouse-move parallax on desktop only: tilt the sign subtly toward the cursor via a lightweight `useFrame` lerp (not GSAP — continuous per-frame input, Rule 1)
- `HeroFallback.tsx`: static hero photo (the aerial bungalow shot) with the sign as a layered PNG, CSS `transform` parallax on scroll via a simple `IntersectionObserver`-driven class, wordmark still gets the `SplitText` reveal (that part is cheap and works everywhere)

### 4.3 The Bungalow — pinned horizontal story
A GSAP-pinned section (`matchMedia`-gated to desktop, per Rule 7) that scrubs horizontally through 4–5 panels: the estate's history, the waterfalls, the stargazing deck, the rooms. Each panel is a full-viewport image with a caption that fades in via the same master timeline (`scrub: true`, no separate triggers per panel — one timeline, one ScrollTrigger, sequenced children). On mobile: same content, simple vertical stack with fade-up-on-enter (`scrub: false`, one-shot reveal per panel).

### 4.4 Gallery
CSS grid masonry, no GSAP needed here — Framer Motion owns this whole section:
- `layout` prop on grid items for reflow animation when filters change
- `AnimatePresence` for the lightbox mount/unmount with a shared-element-style scale+fade
- This is the textbook Framer Motion use case: discrete, interaction-triggered, not scroll-scrubbed

### 4.5 Location — interactive 3D terrain
A second, smaller `<Canvas>`: a stylized low-poly terrain mesh of the estate with `LocationMarker` pins (waterfall, stargazing zone, bungalow itself) as simple instanced sprites/cones. `OrbitControls` from drei, constrained (`minPolarAngle`/`maxPolarAngle`, `enableZoom={false}` on mobile) so users can't disorient themselves. Clicking a marker: GSAP tweens the camera to focus that point (`gsap.to(camera.position, {...})`), and a Framer Motion `AnimatePresence` card slides in with the location's name and a photo — camera movement is GSAP's job (3D property), card UI is Framer Motion's job (Rule 1).

### 4.6 Booking CTA / Footer
Sticky or footer-anchored WhatsApp deep link (`https://wa.me/<number>?text=...`), styled as the same brass pill from the navbar for consistency. Framer Motion hover/tap only — no scroll animation on the final CTA, it should feel stable and always-available, not decorative.

---

## 5. Performance & Device Guardrails

- **Code-split every Canvas:** `const Hero3D = React.lazy(() => import('./hero/SignboardScene'))`, wrapped in `<Suspense fallback={<HeroFallback/>}>` — the fallback IS the loading state, not a spinner
- **No GLTF/heavy asset loading for MVP geometry.** Build the sign, chains, and terrain from primitive Three.js geometries (`BoxGeometry`, `CylinderGeometry`, `PlaneGeometry` with vertex displacement) and shader materials. This keeps first paint fast and avoids Draco/asset-pipeline complexity entirely — upgrade to sculpted GLTF models only in a v2 pass if the client wants higher fidelity
- **Only run ScrollTriggers for sections near the viewport.** Batch-create them with `ScrollTrigger.batch()` where sections are independent (Gallery reveal), rather than one global observer per element
- **`PerformanceMonitor` from drei** around both canvases to auto-downgrade (reduce pixel ratio, disable the ambient `Float` sway) if frame rate drops on a real device
- **Fonts:** self-host the display serif as a variable font (`font-display: swap`) — don't block first paint on a Google Fonts round-trip for the hero wordmark

---

## 6. Build Sequence for the AI Agent

Execute in this order — each step should be independently runnable/visible before moving to the next:

1. Scaffold Vite + Tailwind, define all tokens from Section 0 in `tailwind.config`/CSS variables
2. Build static, unanimated layout for every section with real copy and placeholder imagery — confirm structure and responsiveness first
3. Wire `lib/gsapConfig.ts`, register plugins, confirm `useGSAP` cleanup works under Strict Mode (toggle a route/remount and check no duplicate ScrollTriggers in the console)
4. Implement Navbar scroll-state (Framer Motion) and Gallery lightbox (Framer Motion) — validate Rule 1 separation early, since these have no 3D/scroll-scrub complexity to obscure a mistake
5. Build `HeroFallback.tsx` first (fully functional 2D hero) — this is the real deliverable if 3D underdelivers, so it must stand alone
6. Build `SignboardScene.tsx` in isolation (own Canvas, own dev route) — get the sign, chains, and idle `Float` sway right before wiring scroll
7. Wire the Hero GSAP ScrollTrigger + pin, connecting to the sign's ref per Rule 4
8. Build `BungalowStory.tsx` pinned horizontal scroll with `matchMedia` mobile fallback
9. Build `LocationScene.tsx` terrain + markers + camera-focus GSAP tween + Framer Motion info card
10. Wire `useDeviceTier` gating across both Canvases, verify `HeroFallback` actually mounts (not just hides) on a throttled/mobile emulation
11. Pass: reduced-motion audit, keyboard-focus audit on all interactive elements, Lighthouse mobile performance pass
12. Final CTA + footer, WhatsApp deep link QA on an actual phone

---

## 7. Definition of Done

- [ ] No `useScroll`/`useTransform` from `framer-motion` anywhere in the codebase (Rule 2)
- [ ] No `setState` inside any GSAP `onUpdate`/`useFrame` callback (Rule 4)
- [ ] Every `useGSAP` call has a `{ scope }` and reverts cleanly on unmount
- [ ] Both `<Canvas>` instances are lazy-loaded and have a working non-WebGL fallback
- [ ] `prefers-reduced-motion` disables the 3D hero, the pinned horizontal story, and the idle sign sway
- [ ] Mobile: no pinned/scrubbed sections that assume horizontal scroll space
- [ ] WhatsApp CTA works with no JS (`<a href="https://wa.me/...">` — never a JS-only click handler)
- [ ] Lighthouse mobile performance ≥ 85 with 3D hero enabled
