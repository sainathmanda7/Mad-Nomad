# Comprehensive Project Review & Handoff Guide: Mad & Nomad Heritage Identity

**TARGET AUDIENCE:** AI Coding Agent / Technical Architect
**PURPOSE:** To provide a complete, deep-dive architectural context of the "Mad & Nomad" project so you can build further features without breaking established performance guardrails or the strict separation of animation authorities.

---

## 1. Project Context & Design Thesis
"Mad & Nomad" is a storytelling-driven marketing site for a 100-year-old heritage bungalow-turned-hostel in the tea estates of Coonoor, Nilgiris. 
The visual identity relies on **heritage realism** rather than generic travel-tech UI. 
- **Core aesthetic:** Misty tea-estate greens, weathered carved wood, cream/fog backgrounds.
- **Strict Token System:** 
  - `--color-canopy` (`bg-canopy`): Deep tea-leaf green.
  - `--color-bark` (`bg-bark`): Weathered wood brown.
  - `--color-mist` (`bg-mist`): Warm fog cream (primary background).
  - `--color-brass` (`text-brass`): Aged brass accent.
  - `--color-sage` (`text-sage`): Muted green-gray for secondary text.

---

## 2. Directory Structure & Component Map
```text
mad-and-nomad/
├── app/
│   ├── globals.css          # Tailwind config and CSS variables (mist, canopy, bark, brass).
│   ├── layout.tsx           # Injects Fonts, Analytics, HeritageSchema, Preloader, and CustomCursor globally.
│   └── page.tsx             # Assembles Sections: Navbar, Hero, Stamps, Story, Gallery, Location, Postcard, CtaFooter.
├── components/
│   ├── ui/
│   │   ├── button.tsx       # Reusable Tailwind button.
│   │   └── custom-cursor.tsx# Framer Motion reactive cursor (hover, drag, lightbox states).
│   └── mad-nomad/
│       ├── preloader.tsx    # R3F useProgress tracker + Framer Motion overlay (with 3000ms failsafe).
│       ├── seo-schema.tsx   # JSON-LD LodgingBusiness Schema for SEO.
│       ├── cta-footer.tsx   # Footer containing dynamic WhatsApp deep-links.
│       ├── story.tsx        # Horizontal GSAP pinned scroll section.
│       ├── gallery/
│       │   ├── gallery.tsx  # CSS masonry grid.
│       │   └── Lightbox.tsx # Framer Motion shared-element transition lightbox.
│       ├── hero/
│       │   ├── Hero.tsx          # Orchestrates GSAP pin, manages 3D vs 2D fallback via useDeviceTier.
│       │   ├── HeroFallback.tsx  # CSS-only static fallback for low-end devices.
│       │   ├── SignboardMesh.tsx # R3F Mesh for the carved wood sign.
│       │   └── SignboardScene.tsx# R3F Canvas with ARIA screen-reader fallback overlay.
│       └── location/
│           ├── location.tsx      # Orchestrates the 3D map terrain section.
│           └── LocationScene.tsx # R3F stylized terrain with markers.
├── hooks/
│   ├── useDeviceTier.ts     # Detects reduced-motion and low CPU/mobile to aggressively strip WebGL.
│   └── useAudioManager.ts   # Manages ambient wind/creak sounds (default muted for a11y).
├── lib/
│   ├── gsapConfig.ts        # Client-side GSAP ScrollTrigger registration.
│   └── whatsapp-utils.ts    # generateWhatsAppLink() for context-aware booking intent.
└── next.config.mjs          # AVIF/WEBP image optimization enabled.
```

---

## 3. The Three Animation Authorities (CRITICAL RULE)
The codebase successfully runs **GSAP**, **React Three Fiber (R3F)**, and **Framer Motion** in the same React tree without fighting over the render loop. **DO NOT VIOLATE THESE RULES:**

1. **GSAP OWNS SCROLL:** 
   - All scroll-linked animations (pins, reveals on scroll, scrubbing 3D properties) are handled exclusively by `gsap` and `@gsap/react`'s `useGSAP` hook. 
   - **Never** import or use `useScroll` or `useTransform` from Framer Motion.
2. **FRAMER MOTION OWNS UI MICRO-INTERACTIONS:**
   - Hovers, tap states, layout shifts, lightbox mounting (`AnimatePresence`), the `Preloader` transition, and the `CustomCursor` are driven by Framer Motion. 
3. **R3F OWNS 3D RENDERING:**
   - Continuous ambient 3D motion is handled via `useFrame` or `@react-three/drei`'s `<Float>`. 
   - GSAP mutates 3D objects on scroll by writing directly to their `ref.current.rotation` / `ref.current.position`. **Do not use React state (`useState`) to drive per-frame 3D animations**, as it triggers cascading re-renders.

---

## 4. Performance & Accessibility Guardrails
This project is built to "Awwwards-winning" standards, meaning heavy effects must not ruin UX or SEO:
- **`useDeviceTier` Gating:** Any heavy `<Canvas>` (like `SignboardScene`) is wrapped in a conditional check. If the device is low-end or `prefers-reduced-motion` is true, the Canvas is completely bypassed and `HeroFallback` is rendered instead. Do not break this check.
- **Preloader Failsafe:** `preloader.tsx` listens to Drei's `useProgress`. It has a strict `3000ms` `setTimeout` failsafe so that if 3D assets load from cache instantly (or fail), the user is not permanently locked out.
- **Screen Reader Support for WebGL:** The `<Canvas>` components have `aria-hidden="true"`, and absolutely-positioned `<div className="sr-only">` tags sit behind them to provide accurate contextual descriptions to screen readers.
- **Audio Management:** `useAudioManager` provides ambient nature sounds but is strictly initialized as **muted by default**. 
- **Lazy Loading:** 3D scenes are dynamically imported via `next/dynamic` with `ssr: false`. R3F must never be executed on the server.

---

## 5. Instructions for the Next AI Agent
When building new features, adhering to the established patterns is mandatory:
1. **New 3D Models:** If you introduce new `.glb` files, assume they must be heavily compressed using `gltf-pipeline` (Draco) before going to production.
2. **New Sections:** If adding a new section, use Tailwind for layout. If the section reacts to the user scrolling past it, use `useGSAP` with a `ScrollTrigger`.
3. **Links & Buttons:** Utilize the `CustomCursor`. Add `data-cursor="hover"`, `data-cursor="drag"`, or `data-cursor="lightbox"` to interactive wrappers to trigger cursor morphing.
4. **WhatsApp Booking:** For any new CTAs, use `generateWhatsAppLink` from `lib/whatsapp-utils.ts` and pass a distinct `source` context so the hostel knows exactly where the user clicked from.
