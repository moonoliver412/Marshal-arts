# MASTER PROMPT — Production-Ready Martial Arts Website

> **Scope:** Engineering, structure, animation, and logic only.
> Design tokens, colors, typography, and visual identity come from `DESIGN.md`.
> Do not make design decisions — consume `DESIGN.md` as the single source of truth for all visual choices.

---

## 1. Project Overview

Build a fully production-ready, performant martial arts dojo website. The site showcases disciplines, animated technique breakdowns, class schedules, instructors, and enrollment. It must be fast, accessible, SEO-optimized, and animation-rich without sacrificing performance.

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js 14** (App Router) | SSG + ISR, SEO, image optimization |
| Language | **TypeScript** (strict mode) | Type safety across all components |
| Styling | **CSS Modules + CSS custom properties** | Scoped styles, tokens from DESIGN.md |
| Animation | **GSAP 3 + ScrollTrigger** | Timeline control for technique animations |
| SVG Animation | **Native SVG + GSAP** | Stick-figure technique breakdowns |
| 3D (optional) | **Three.js / React Three Fiber** | Rotating weapon/belt showcase |
| State | **Zustand** | Lightweight, no boilerplate |
| Forms | **React Hook Form + Zod** | Enrollment / contact validation |
| CMS | **Sanity v3** | Instructors, schedules, belt ranks as structured content |
| Video | **next/video or Mux** | Technique demo videos |
| Testing | **Vitest + Playwright** | Unit + E2E |
| Deployment | **Vercel** | Edge network, preview deploys |

---

## 3. File Structure

```
martial-arts-site/
├── app/                              # Next.js App Router
│   ├── layout.tsx                    # Root layout (fonts, metadata, providers)
│   ├── page.tsx                      # Homepage (assembles all sections)
│   ├── globals.css                   # CSS custom properties from DESIGN.md
│   ├── disciplines/
│   │   ├── page.tsx                  # All disciplines listing
│   │   └── [slug]/
│   │       └── page.tsx              # Individual discipline page
│   ├── techniques/
│   │   ├── page.tsx                  # Technique library index
│   │   └── [slug]/
│   │       └── page.tsx              # Animated technique breakdown page
│   ├── instructors/
│   │   └── page.tsx
│   ├── schedule/
│   │   └── page.tsx
│   ├── enroll/
│   │   └── page.tsx
│   └── api/
│       ├── enroll/route.ts           # Enrollment form handler
│       └── revalidate/route.ts       # Sanity webhook ISR revalidation
│
├── components/
│   ├── layout/
│   │   ├── Nav.tsx                   # Sticky nav with scroll-aware states
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx        # GSAP page enter/exit transitions
│   │
│   ├── home/
│   │   ├── Hero.tsx                  # Hero section + animated SVG figure
│   │   ├── DisciplinesGrid.tsx       # 3-col card grid
│   │   ├── TechniqueShowcase.tsx     # Tab-driven animation stage
│   │   ├── InstructorsRoll.tsx       # Horizontal scroll instructor strip
│   │   ├── SchedulePreview.tsx       # Weekly class schedule grid
│   │   ├── StatsBar.tsx              # Animated counting stats
│   │   └── Marquee.tsx               # Infinite scroll discipline names
│   │
│   ├── technique/
│   │   ├── TechniqueStage.tsx        # SVG animation canvas wrapper
│   │   ├── FigureRenderer.tsx        # Draws stick figure from pose data
│   │   ├── PoseTimeline.tsx          # GSAP timeline controller
│   │   ├── HotspotOverlay.tsx        # Annotated body-point labels
│   │   ├── MotionTrail.tsx           # SVG motion blur streaks
│   │   └── TechniqueCard.tsx         # Info panel with key points list
│   │
│   ├── ui/
│   │   ├── Button.tsx                # Primary / ghost / icon variants
│   │   ├── Badge.tsx                 # Belt rank / level badges
│   │   ├── ScrollReveal.tsx          # IntersectionObserver fade-in wrapper
│   │   ├── VideoPlayer.tsx           # Mux / next/video wrapper
│   │   ├── Modal.tsx                 # Accessible modal (focus trap)
│   │   └── Tabs.tsx                  # Accessible tab component (ARIA)
│   │
│   └── forms/
│       ├── EnrollForm.tsx
│       └── ContactForm.tsx
│
├── lib/
│   ├── gsap/
│   │   ├── register.ts               # GSAP plugin registration (client-only)
│   │   ├── useGSAP.ts                # Safe GSAP hook (cleanup on unmount)
│   │   └── easings.ts                # Custom easing curves
│   │
│   ├── techniques/
│   │   ├── types.ts                  # Pose, Keyframe, Technique interfaces
│   │   ├── punchData.ts              # Gyaku-Zuki pose keyframes
│   │   ├── kickData.ts               # Mae-Geri pose keyframes
│   │   ├── stanceData.ts             # Zenkutsu-Dachi keyframes
│   │   └── renderer.ts               # SVG path math (joint positions)
│   │
│   ├── sanity/
│   │   ├── client.ts                 # Sanity client config
│   │   ├── queries.ts                # GROQ queries
│   │   └── schemas/                  # Sanity schema definitions
│   │       ├── instructor.ts
│   │       ├── discipline.ts
│   │       ├── technique.ts
│   │       └── scheduleClass.ts
│   │
│   └── utils/
│       ├── cn.ts                     # clsx/tailwind merge utility
│       ├── lerp.ts                   # Linear interpolation helpers
│       └── viewport.ts               # useViewport hook
│
├── hooks/
│   ├── useScrollProgress.ts          # 0–1 scroll progress for parallax
│   ├── useInView.ts                  # IntersectionObserver hook
│   ├── useCountUp.ts                 # Animated number counter
│   └── useReducedMotion.ts           # Respects prefers-reduced-motion
│
├── types/
│   ├── sanity.d.ts                   # Generated Sanity types
│   ├── technique.ts                  # Technique + Pose types
│   └── global.d.ts                   # SVG module declarations
│
├── public/
│   ├── fonts/                        # Self-hosted font files
│   ├── images/
│   │   ├── og-image.jpg              # Open Graph image
│   │   └── favicon/
│   └── videos/                       # Fallback technique demo clips
│
├── sanity/                           # Sanity Studio (co-located)
│   ├── sanity.config.ts
│   └── schemas/
│
├── tests/
│   ├── unit/
│   │   ├── renderer.test.ts          # SVG math correctness
│   │   └── lerp.test.ts
│   └── e2e/
│       ├── homepage.spec.ts
│       └── enroll.spec.ts
│
├── next.config.ts
├── tsconfig.json
├── .env.local.example
└── package.json
```

---

## 4. Animation Architecture

### 4.1 GSAP Setup

Register all plugins once in a client-side module — never in components directly.

```ts
// lib/gsap/register.ts
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create('martialSnap', 'M0,0 C0.25,0.46 0.1,1.02 1,1');
  CustomEase.create('powerBurst', 'M0,0 C0.14,0 0.04,1 1,1');
}
```

Use the safe hook everywhere:

```ts
// hooks/useGSAP.ts
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function useGSAP(callback: (ctx: gsap.Context) => void, deps: unknown[] = []) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(callback, ref);
    return () => ctx.revert(); // full cleanup on unmount / dep change
  }, deps);
  return ref;
}
```

### 4.2 Technique SVG Animation System

Each technique is described as a list of pose keyframes. The `FigureRenderer` converts joint angles to SVG `line` and `circle` coordinates using forward kinematics.

**Pose data shape:**

```ts
// lib/techniques/types.ts
export interface JointAngles {
  torsoLean: number;      // degrees, positive = forward
  hipRotation: number;    // degrees
  lShoulderAngle: number;
  lElbowAngle: number;
  rShoulderAngle: number;
  rElbowAngle: number;
  lHipAngle: number;
  lKneeAngle: number;
  rHipAngle: number;
  rKneeAngle: number;
}

export interface Keyframe {
  t: number;              // 0–1, normalized time position
  pose: JointAngles;
  easing: string;         // GSAP ease string or CustomEase name
  showImpact?: boolean;
  impactJoint?: 'rFist' | 'lFist' | 'rFoot' | 'lFoot' | 'rKnee';
}

export interface Technique {
  id: string;
  name: string;
  japaneseScript: string;
  translation: string;
  duration: number;       // ms for one full cycle
  loop: boolean;
  keyframes: Keyframe[];
  hotspots: Hotspot[];
}

export interface Hotspot {
  joint: keyof JointAngles;
  label: string;
  description: string;
}
```

**Forward kinematics renderer:**

```ts
// lib/techniques/renderer.ts
export interface SkeletonPoints {
  head: Point;
  neck: Point;
  lShoulder: Point; rShoulder: Point;
  lElbow: Point;    rElbow: Point;
  lWrist: Point;    rWrist: Point;
  hip: Point;
  lHip: Point;      rHip: Point;
  lKnee: Point;     rKnee: Point;
  lFoot: Point;     rFoot: Point;
}

export function computeSkeleton(
  root: Point,            // hip position in SVG space
  angles: JointAngles,
  scale: number = 1
): SkeletonPoints {
  // Segment lengths (tune to match aesthetic)
  const SEG = {
    spine: 70 * scale,
    neck: 18 * scale,
    upperArm: 28 * scale,
    foreArm: 24 * scale,
    thigh: 42 * scale,
    shin: 38 * scale,
  };

  const rad = (deg: number) => (deg * Math.PI) / 180;

  // Build top-down: spine → neck → head
  const hip = root;
  const shoulder = offset(hip, 0, -SEG.spine);
  const neck = offset(shoulder, 0, -SEG.neck * 0.5);
  const head = offset(neck, 0, -SEG.neck);

  // Arms (from shoulder, rotated by shoulder angle + elbow local angle)
  const lShoulder = offset(shoulder, -8 * scale, 0);
  const rShoulder = offset(shoulder, 8 * scale, 0);

  const lElbow = polarOffset(lShoulder, SEG.upperArm, angles.lShoulderAngle - 90);
  const lWrist = polarOffset(lElbow, SEG.foreArm, angles.lShoulderAngle + angles.lElbowAngle - 90);

  const rElbow = polarOffset(rShoulder, SEG.upperArm, angles.rShoulderAngle + 90);
  const rWrist = polarOffset(rElbow, SEG.foreArm, angles.rShoulderAngle + angles.rElbowAngle + 90);

  // Legs
  const lHip = offset(hip, -10 * scale, 0);
  const rHip = offset(hip, 10 * scale, 0);

  const lKnee = polarOffset(lHip, SEG.thigh, angles.lHipAngle + 180);
  const lFoot = polarOffset(lKnee, SEG.shin, angles.lHipAngle + angles.lKneeAngle + 180);

  const rKnee = polarOffset(rHip, SEG.thigh, angles.rHipAngle + 180);
  const rFoot = polarOffset(rKnee, SEG.shin, angles.rHipAngle + angles.rKneeAngle + 180);

  return { head, neck, lShoulder, rShoulder, lElbow, rElbow, lWrist, rWrist,
           hip, lHip, rHip, lKnee, rKnee, lFoot, rFoot };
}

function polarOffset(from: Point, len: number, angleDeg: number): Point {
  return {
    x: from.x + len * Math.cos((angleDeg * Math.PI) / 180),
    y: from.y + len * Math.sin((angleDeg * Math.PI) / 180),
  };
}
```

**GSAP timeline driving the figure:**

```ts
// components/technique/PoseTimeline.tsx
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Technique, JointAngles } from '@/lib/techniques/types';
import { computeSkeleton } from '@/lib/techniques/renderer';

export function PoseTimeline({ technique, svgRef }: Props) {
  const anglesRef = useRef<JointAngles>({ ...technique.keyframes[0].pose });

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

    technique.keyframes.forEach((kf, i) => {
      if (i === 0) return;
      tl.to(anglesRef.current, {
        ...kf.pose,
        duration: (kf.t - technique.keyframes[i - 1].t) * (technique.duration / 1000),
        ease: kf.easing,
        onUpdate: () => {
          // re-render SVG skeleton on every tick
          if (svgRef.current) {
            renderSkeleton(svgRef.current, anglesRef.current, kf.showImpact, kf.impactJoint);
          }
        },
      });
    });

    return () => { tl.kill(); };
  }, [technique]);
}
```

### 4.3 ScrollTrigger Animations

```ts
// components/ui/ScrollReveal.tsx
// Staggered reveal for grid children
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from(containerRef.current!.children, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    });
  });
  return () => ctx.revert();
}, []);
```

### 4.4 Number Count-Up Animation

```ts
// hooks/useCountUp.ts
export function useCountUp(target: number, duration = 2000) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      gsap.to({ val: 0 }, {
        val: target,
        duration: duration / 1000,
        ease: 'power2.out',
        onUpdate() { setValue(Math.round(this.targets()[0].val)); },
      });
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return { value, ref };
}
```

### 4.5 Parallax Hero

```ts
// hooks/useScrollProgress.ts
useEffect(() => {
  const handleScroll = () => {
    const progress = window.scrollY / window.innerHeight;
    gsap.set(heroFigureRef.current, { y: progress * 80, opacity: 1 - progress * 1.2 });
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 4.6 Page Transition

```ts
// components/layout/PageTransition.tsx
// On route change: slide old page out, slide new page in
const enterTimeline = gsap.timeline();
enterTimeline
  .from(pageRef.current, { x: '4%', opacity: 0, duration: 0.5, ease: 'power3.out' })
  .from(headingRef.current, { y: 20, opacity: 0, duration: 0.4, ease: 'power2.out' }, '-=0.3');
```

### 4.7 Marquee (CSS-only, no JS jank)

```css
/* No JS — pure CSS animation */
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 28s linear infinite;
  will-change: transform;
}
.marquee-track:hover { animation-play-state: paused; }
```

---

## 5. Component Specs

### Nav
- Transparent on hero, solid background after 60px scroll (GSAP `ScrollTrigger` toggle class)
- Mobile: full-screen overlay menu with staggered link reveal
- Active link detection via `usePathname()`
- Keyboard-navigable, ARIA `nav` landmark

### Hero
- Full-viewport height, two-column grid (text + SVG figure)
- SVG stick figure loops a guard/ready pose via GSAP timeline
- Hotspot labels pulse and appear on scroll-in
- CTA buttons have clip-path cutoff corner (from DESIGN.md)
- Background: subtle radial glow + CSS noise texture overlay

### TechniqueShowcase
- Three tabs: Gyaku-Zuki / Mae-Geri / Zenkutsu-Dachi
- Tab switch triggers GSAP timeline swap (fade out old figure → fade in new → play)
- SVG stage is 400×380 with floor line, soft shadow, and motion trail streaks
- Info panel updates technique name, Japanese script, description, key points list
- Respect `prefers-reduced-motion`: swap to static pose snapshots

### StatsBar
- Four metrics: animated count-up on first scroll-into-view
- `useCountUp` hook, fires once via `IntersectionObserver`

### Schedule Grid
- CSS Grid: time labels × day columns
- Classes as colored blocks with discipline type indicated by border-left color
- Filter buttons by discipline (Zustand store: `activeFilter`)
- Mobile: horizontal scroll per day

### InstructorsRoll
- Horizontal scroll strip on desktop
- Cards: silhouette SVG figure + rank + years + disciplines
- Drag to scroll (GSAP Draggable or `overflow-x: scroll` + `scroll-snap`)
- Belt rank displayed as colored badge from `Badge.tsx`

### EnrollForm
- React Hook Form + Zod schema
- Fields: Name, Email, Phone, Discipline interest, Experience level, Preferred schedule
- Optimistic UI: disable + spinner on submit, success state animates in
- Server action POSTs to `/api/enroll`

---

## 6. Technique Data (Keyframes)

### Gyaku-Zuki (Reverse Punch) — 1400ms loop

```ts
// lib/techniques/punchData.ts
export const gyakuZuki: Technique = {
  id: 'gyaku-zuki',
  duration: 1400,
  loop: true,
  keyframes: [
    { t: 0,    easing: 'none',        pose: { torsoLean: 0,  hipRotation: 0,  rShoulderAngle: 30, rElbowAngle: 80, lShoulderAngle: -30, lElbowAngle: 80, rHipAngle: -15, rKneeAngle: 0, lHipAngle: 20, lKneeAngle: 0 } },
    { t: 0.28, easing: 'powerBurst',  pose: { torsoLean: 10, hipRotation: 12, rShoulderAngle: -20, rElbowAngle: 0, lShoulderAngle: -60, lElbowAngle: 90, rHipAngle: -15, rKneeAngle: 0, lHipAngle: 20, lKneeAngle: 0 }, showImpact: false },
    { t: 0.38, easing: 'none',        pose: { torsoLean: 10, hipRotation: 12, rShoulderAngle: -20, rElbowAngle: 0, lShoulderAngle: -60, lElbowAngle: 90, rHipAngle: -15, rKneeAngle: 0, lHipAngle: 20, lKneeAngle: 0 }, showImpact: true, impactJoint: 'rFist' },
    { t: 1.0,  easing: 'power2.inOut', pose: { torsoLean: 0, hipRotation: 0,  rShoulderAngle: 30, rElbowAngle: 80, lShoulderAngle: -30, lElbowAngle: 80, rHipAngle: -15, rKneeAngle: 0, lHipAngle: 20, lKneeAngle: 0 } },
  ],
  hotspots: [
    { joint: 'hipRotation', label: 'Hip drive', description: 'Hips rotate 45° generating torque' },
    { joint: 'rShoulderAngle', label: 'Punching arm', description: 'Shoulder locks out on impact' },
    { joint: 'lShoulderAngle', label: 'Hikite', description: 'Withdrawing hand pulls to hip' },
  ],
};
```

### Mae-Geri (Front Kick) — 1800ms loop

```ts
// Simplified: chamber → extend → snap back
keyframes: [
  { t: 0,    easing: 'none',       pose: { lHipAngle: 5, lKneeAngle: 5, torsoLean: 0, ... } },
  { t: 0.18, easing: 'power2.out', pose: { lHipAngle: -30, lKneeAngle: -55, torsoLean: -8, ... } },  // chamber
  { t: 0.40, easing: 'powerBurst', pose: { lHipAngle: -65, lKneeAngle: -5, torsoLean: -12, ... }, showImpact: true, impactJoint: 'lFoot' },
  { t: 0.65, easing: 'power2.in',  pose: { lHipAngle: -65, lKneeAngle: -5, torsoLean: -12, ... } },  // hold
  { t: 1.0,  easing: 'power2.inOut', pose: { lHipAngle: 5, lKneeAngle: 5, torsoLean: 0, ... } },     // return
],
```

### Zenkutsu-Dachi (Front Stance) — 3200ms loop (gentle weight shift)

```ts
// Subtle weight transfer side to side, breathing effect on torso
keyframes: [
  { t: 0,   pose: { torsoLean: 0, hipRotation: 0, lHipAngle: 25, lKneeAngle: -15, rHipAngle: -10, rKneeAngle: 0, ... } },
  { t: 0.5, pose: { torsoLean: 1, hipRotation: 2, lHipAngle: 25, lKneeAngle: -15, rHipAngle: -10, rKneeAngle: 0, ... } },
  { t: 1.0, pose: { torsoLean: 0, hipRotation: 0, ...same as t:0 } },
],
```

---

## 7. Sanity CMS Schema Examples

```ts
// lib/sanity/schemas/instructor.ts
export default {
  name: 'instructor',
  type: 'document',
  fields: [
    { name: 'name',        type: 'string' },
    { name: 'slug',        type: 'slug', options: { source: 'name' } },
    { name: 'photo',       type: 'image', options: { hotspot: true } },
    { name: 'beltRank',    type: 'string', options: { list: ['1st Dan','2nd Dan','3rd Dan','4th Dan','5th Dan','6th Dan','7th Dan','8th Dan','Grandmaster'] } },
    { name: 'disciplines', type: 'array', of: [{ type: 'string' }] },
    { name: 'yearsActive', type: 'number' },
    { name: 'bio',         type: 'blockContent' },
    { name: 'specialties', type: 'array', of: [{ type: 'string' }] },
  ],
};
```

```ts
// lib/sanity/schemas/technique.ts
export default {
  name: 'technique',
  type: 'document',
  fields: [
    { name: 'name',           type: 'string' },
    { name: 'japaneseScript', type: 'string' },
    { name: 'translation',    type: 'string' },
    { name: 'discipline',     type: 'reference', to: [{ type: 'discipline' }] },
    { name: 'difficulty',     type: 'string', options: { list: ['Beginner','Intermediate','Advanced','Black Belt'] } },
    { name: 'description',    type: 'blockContent' },
    { name: 'demoVideo',      type: 'mux.video' },
    { name: 'keyPoints',      type: 'array', of: [{ type: 'string' }] },
    { name: 'animationId',    type: 'string' }, // links to lib/techniques/[id]Data.ts
  ],
};
```

---

## 8. Performance Checklist

### Animations
- [ ] All GSAP timelines call `ctx.revert()` on cleanup — zero memory leaks
- [ ] SVG re-renders use `innerHTML` mutation, never React re-renders, for 60fps
- [ ] `will-change: transform` only on actively animating elements, removed after
- [ ] `prefers-reduced-motion` hook disables all motion, shows static poses
- [ ] ScrollTrigger uses `once: true` for reveal animations (no re-play cost)
- [ ] Marquee is CSS-only (no RAF loop, no JS)

### Loading
- [ ] `next/image` for all photos (WebP, lazy, blur placeholder)
- [ ] Fonts self-hosted, `font-display: swap`, preloaded in `<head>`
- [ ] GSAP tree-shaken: import only used modules (`gsap/ScrollTrigger`)
- [ ] Sanity images use CDN transform URL for responsive srcset
- [ ] ISR with 60s revalidation for schedule and instructor data
- [ ] Critical CSS inlined, non-critical deferred

### Bundle
- [ ] Analyze with `@next/bundle-analyzer` — target < 150kb JS (gzip) for initial load
- [ ] Dynamic import `TechniqueStage` (heavy GSAP deps) — only loads on technique pages
- [ ] Three.js (if used) behind `next/dynamic` with `ssr: false`

---

## 9. Accessibility Requirements

- [ ] All animations respect `prefers-reduced-motion: reduce`
- [ ] SVG technique figures include `<title>` and `<desc>` for screen readers
- [ ] Tab component uses `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`
- [ ] Modal uses focus trap (`focus-trap-react`) and `aria-modal`
- [ ] Color contrast meets WCAG AA minimum (tokens defined in DESIGN.md must pass)
- [ ] Keyboard nav: all interactive elements reachable with Tab, activated with Enter/Space
- [ ] Skip-to-content link as first focusable element
- [ ] Form fields have associated `<label>` elements, error messages linked via `aria-describedby`

---

## 10. SEO & Metadata

```ts
// app/layout.tsx
export const metadata: Metadata = {
  title: { template: '%s · Iron Dragon Martial Arts', default: 'Iron Dragon Martial Arts' },
  description: 'Authentic martial arts training — Karate, Judo, Muay Thai, BJJ, Wing Chun & more.',
  openGraph: { type: 'website', images: ['/images/og-image.jpg'] },
  twitter: { card: 'summary_large_image' },
};
```

- Each discipline page: unique `metadata.title` + `metadata.description` from Sanity
- Structured data (`JSON-LD`) on technique pages: `HowTo` schema with steps
- `sitemap.ts` auto-generated from Sanity discipline + technique slugs
- `robots.ts` blocks `/api/` and `/studio/` routes

---

## 11. Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=                    # read-only for builds
SANITY_WEBHOOK_SECRET=               # ISR revalidation
MUX_TOKEN_ID=                        # technique videos
MUX_TOKEN_SECRET=
NEXT_PUBLIC_MUX_ENV_KEY=
RESEND_API_KEY=                      # enrollment email
ENROLLMENT_NOTIFY_EMAIL=             # receives new enrollments
```

---

## 12. Key Implementation Notes

1. **SVG figure root is always the hip joint** — compute all other joints outward from it. This makes stance changes (moving the hip up/down for different stances) propagate correctly to the whole figure.

2. **Never drive animations from React state** — React re-renders are too slow for 60fps. Use `gsap.set()` and `gsap.to()` on refs. Only use state for tab/filter changes that swap which timeline is active.

3. **Lerp all pose angles** — never jump between keyframes. Every transition must go through GSAP's timeline interpolation to produce smooth motion.

4. **Impact flash is SVG, not DOM** — the starburst/shockwave on strike impact should be an `<polygon>` or `<path>` inside the SVG stage, opacity animated by GSAP. No CSS `@keyframes` for this — the timing must be synchronized with the limb reaching full extension.

5. **Technique data is pure data** — no JSX in keyframe files. The renderer is the only place that touches SVG markup. This makes it easy to add new techniques by just writing a new data file.

6. **Schedule data from Sanity** — never hardcode class times. Use `scheduleClass` documents with day, time, discipline, instructor ref, and room fields. The grid component maps over fetched data.

7. **Test the SVG math** — write unit tests for `computeSkeleton()` with known angles and assert approximate joint positions. Incorrect trig will produce broken figure poses that are hard to debug visually.