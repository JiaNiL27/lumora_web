# Lumora — Landing Page Extension (Below the Hero)

This continues the original hero specification. **Nothing in the hero changes.** Everything below stacks beneath it and scrolls normally. The hero keeps its `100vh` no-scroll constraint; the sections here are the scrollable body.

Order below the hero:
**The Noise → Features → How It Works → Pricing → FAQ → Footer**

\---

## Shared Foundations (apply to all new sections)

### Palette (extends the hero)

```
--ink        #0A1520   /\* page background below hero — near-black navy \*/
--navy       #182C41   /\* deep navy, from the hero's Deep Woods mode  \*/
--panel      #1E3549   /\* slightly lifted surface behind glass        \*/
--gold       #E3B778   /\* warm Golden-Hour accent — highlights, active \*/
--gold-soft  #D9A566   /\* deeper gold for gradients/borders           \*/
--paper      #F5F3EF   /\* warm off-white for headings/primary text     \*/
--muted      rgba(245,243,239,0.65)  /\* body copy                     \*/
--faint      rgba(245,243,239,0.40)  /\* eyebrows, captions, dividers  \*/
```

The page background transitions from the hero's black into a subtle `--ink → --navy` vertical gradient so the body feels like the same world, not a separate page.

### Typography

* **Headings:** `Instrument Serif`. Keep the hero's signature move — italicize **one** emphasized word per heading (mirrors the italic "Lumora" logo).
* **Body / labels / buttons / stats:** `system-ui, sans-serif`.
* **Eyebrows:** system-ui, uppercase, `tracking-\[0.2em]`, `text-xs`, color `--faint` (or `--gold` when it should pull focus).

### Rhythm \& container

* Section padding: `py-24 md:py-32`.
* Container: `max-w-6xl mx-auto px-6`.
* Reuse the existing `.liquid-glass` class as the recurring surface. In body sections it now sits on a dark backdrop, so its blur/border read clearly.

### Scroll behavior \& anchors

* Add `scroll-behavior: smooth` to `html`.
* Give sections `id` + `scroll-mt-24`: `#features`, `#how-it-works`, `#pricing`. (Nav "Community" → point it at `#faq`, or drop it — see note at end.)

### Scroll-reveal micro-interaction (one shared util)

A single `IntersectionObserver` fades elements in: `opacity 0 → 1`, `translateY(20px) → 0`, `600ms cubic-bezier(0.4,0,0.2,1)`, staggered by child where noted. **Wrap in `prefers-reduced-motion: reduce` → no transform, instant opacity.** This is the only added motion beyond the hero; keep it restrained.

\---

## 1\. The Noise  (emotive intro bridge)

Purpose: exhale after the video. A quiet, almost editorial statement that names the pain from the hero subtext and pivots to the promise. Heavy negative space, centered.

* **Background:** `--ink`. Optional atmosphere — one slow-drifting radial gold glow (`opacity 0.06`, blurred, 20s float loop). No video here; let the hero own the motion.
* **Eyebrow:** `THE MODERN CONDITION`
* **Heading** (Instrument Serif, centered, `text-3xl sm:text-4xl md:text-6xl`, `leading-\[1.15]`, `max-w-3xl`):

> Your attention is the most \*contested\* space on earth.

* **Body** (system-ui, `--muted`, `max-w-xl`, `leading-relaxed`, `text-base md:text-lg`):

> Every app was built to win it. Notifications, feeds, and endless demands compete for the one thing you can never make more of. Lumora is the quiet answer — a place to take your attention back and spend it on purpose.

* **Three pain-chips** (row on desktop, stacked on mobile; each a small `.liquid-glass` pill with a muted Lucide icon + line):

  * `BellRing` — **94 pings a day** — the average interruption count
  * `Infinity` — **2.5 hours lost** — daily, to the infinite scroll
  * `Clock` — **0 minutes** — that were truly, deliberately yours
Icons at `--faint`; numbers in `--paper` (Instrument Serif); labels in `--muted` (system-ui text-xs).
* Reveal the heading first, then chips staggered (100/200/300ms).

\---

## 2\. Features  (`#features`)

* **Eyebrow:** `WHAT'S INSIDE`
* **Heading:** Everything you need to return to *yourself.*
* **Subtext** (`--muted`, `max-w-xl`): Six tools, one intention — protecting your presence so you can create without the pull of everything else.

**Grid:** `grid-cols-1 md:grid-cols-3 gap-4 md:gap-6`.

**Card anatomy:** `.liquid-glass rounded-3xl p-6 md:p-8`. Top-left icon in a `rounded-2xl` glass square (`size-11`, gold-tinted). Title in Instrument Serif `text-xl md:text-2xl` (`--paper`). Body system-ui `text-sm` (`--muted`). Hover: `translateY(-4px)`, faint gold border-glow, `300ms`.

|Lucide icon|Title|Copy|
|-|-|-|
|`Timer`|Focus Sessions|Deep-work timers that guard a block of time and hold the door shut.|
|`AudioLines`|Living Environments|Golden Hour, Still Water, Deep Woods, Quiet Dawn — cinematic scenes with matching soundscapes.|
|`Target`|Intention Setting|Name what you're here to do before you begin, so the session has a point.|
|`ShieldCheck`|Distraction Shield|Silence pings and hide the feeds automatically the moment a session starts.|
|`Flame`|Gentle Streaks|Progress that rewards showing up, not grinding — presence over pressure.|
|`Wind`|Guided Breathing|Reset your nervous system in ninety seconds, between sessions or whenever the noise creeps in.|

Cards reveal staggered by 80ms as the grid enters view.

\---

## 3\. How It Works  (`#how-it-works`)

A genuine four-step sequence, so numbering carries real meaning.

* **Eyebrow:** `THE PRACTICE`
* **Heading:** Four steps to a *quieter* mind.

**Layout:**

* Desktop: 4 columns. A thin gold gradient line runs horizontally *behind* the step numbers (`absolute`, `top` aligned to number center, `via-gold-soft`, low opacity), connecting them. Hidden on mobile.
* Mobile: vertical stack; the connector becomes a short vertical line between steps (or omit).

**Step anatomy:** Big outlined serif number (`01`–`04`, Instrument Serif, `text-5xl`, color `--gold`, sitting on a small `--ink` chip so it clears the connector line) → small Lucide icon → title (Instrument Serif `text-xl`) → copy (system-ui `text-sm`, `--muted`).

|No.|Lucide|Title|Copy|
|-|-|-|-|
|01|`Compass`|Set your intention|Choose what you're protecting this time for — a project, a page, a single clear thought.|
|02|`TreePine`|Choose your environment|Pick the scene that matches your mood. The room around you changes to match.|
|03|`Play`|Enter the session|The world goes quiet. Notifications wait. It's just you and the work.|
|04|`Sparkles`|Reflect \& track|Close the loop with a short note, and watch presence quietly become a habit.|

Steps reveal left-to-right, staggered 120ms.

\---

## 4\. Pricing  (`#pricing`)  — Free / Pro / Lifetime

* **Eyebrow:** `PRICING`
* **Heading:** Presence shouldn't *cost* the earth.
* **Subtext:** Start free. Upgrade when the practice sticks. Own it forever if it becomes yours.

**Grid:** `grid-cols-1 md:grid-cols-3 gap-4 md:gap-6`, items stretch to equal height. All three are `.liquid-glass rounded-3xl p-8`.

**Highlight the middle (Pro):** stronger gold gradient border (boost the `::before` gold stops), a soft gold glow, `md:-translate-y-4` lift, and a small `.liquid-glass` **"Most Popular"** pill (gold text) pinned to its top edge.

**Card anatomy:** tier name (Instrument Serif `text-2xl`) → price row (`text-5xl` serif number + small `--muted` period) → one-line descriptor (`--muted`) → divider → feature list (each row: `Check` Lucide in `--gold` + system-ui `text-sm`) → CTA button (full width).

### Free — **$0**

*For getting started.*

* 3 focus sessions per day
* 2 environments (Golden Hour, Quiet Dawn)
* Basic breathing exercises
* Streak tracking

CTA: **Start Free** — `.liquid-glass` button.

### Pro — **$8** /month  *(billed annually)*   `\[Most Popular]`

*For the daily practitioner.*

* Unlimited focus sessions
* All 4 environments + seasonal drops
* Full breathing \& soundscape library
* Distraction Shield
* Advanced insights \& session history

CTA: **Go Pro** — solid button (white or `--gold`).

### Lifetime — **$149** once

*Pay once. Present forever.*

* Everything in Pro, forever
* Every future environment \& feature
* Founding-member badge
* Priority support

CTA: **Get Lifetime** — `.liquid-glass` button with a gold accent border.

**Footnote** (centered, `--faint`, `text-xs`): Every plan includes a 14-day free trial. Cancel in a tap.

*(Optional: a monthly/annual toggle for Pro. Omitted by default since Lifetime makes a global toggle awkward — the "billed annually" note covers it more cleanly.)*

\---

## 5\. FAQ  (`#faq`)

* **Eyebrow:** `QUESTIONS`
* **Heading:** Answered, *gently.*
* **Layout:** `max-w-3xl mx-auto`, vertical stack of accordion items.

**Item anatomy:** each item is a `.liquid-glass rounded-2xl` row. Header is a full-width button: question (Instrument Serif `text-lg`, `--paper`) on the left, a `ChevronDown` Lucide on the right that rotates `180deg` when open (`300ms`). Answer panel (system-ui `text-sm`, `--muted`) animates open via `max-height` + `opacity` (`300ms ease`). State: `openIndex` (independent toggle is fine; single-open is also acceptable).

1. **Do I need to be online?** — Focus sessions and breathing work fully offline. Environments download once, then live on your device.
2. **Which platforms is it on?** — iOS, Android, macOS, and Windows, with your progress synced across all of them.
3. **How is this different from a meditation app?** — Lumora is built for doing focused work, not only resting — intention, environment, and a shield around real sessions.
4. **Can I cancel anytime?** — Yes. Monthly and annual plans cancel in one tap, and you keep access until the period ends.
5. **What does Lifetime actually include?** — A single payment for everything in Pro, plus every future feature and environment — forever.
6. **Is my data private?** — Your sessions and reflections stay yours. Nothing is sold or shared, and anything sensitive stays on-device.

\---

## 6\. Footer

Full-width, background `--navy`, thin top border (gold gradient at low opacity, or `--faint` hairline).

**Top zone** (`grid` — brand block left, link columns right; stacks on mobile):

* **Brand block:** "Lumora" in Instrument Serif italic (`text-2xl`, `--paper`) + tagline (`--muted`, `text-sm`): *Clarity in an endlessly noisy universe.* Below it, a small `.liquid-glass` newsletter pill: text input ("Your email") + `ArrowRight` Lucide button.
* **Link columns** (headings `--faint` uppercase `text-xs`; links `--muted` → hover `--paper`, `text-sm`):

  * **Product:** Features · How It Works · Pricing · Download
  * **Company:** About · Manifesto · Careers · Press
  * **Resources:** Blog · Guides · Help Center · Community
  * **Legal:** Privacy · Terms · Cookies
* Columns collapse to a 2-col grid on mobile; newsletter goes full width.

**Social row:** small `.liquid-glass` icon buttons — Lucide `Instagram`, `Twitter`, `Youtube`, `Linkedin`. Hover: gold tint.

**Bottom bar** (divider above; `--faint`, `text-xs`, space-between):

* Left: © 2026 Lumora. Made with intention.
* Right: **Back to top** link — smooth-scrolls to the hero.

\---

## Integration Notes

* **Section wrapper:** the original spec's black `<section>` becomes the hero (still `100vh`, no scroll). Wrap the whole page in a parent with the `--ink → --navy` background so the hero sits at top and these sections follow.
* **Nav "Community":** you built no Community section — either remap that nav link to `#faq`, drop it, or repurpose it to the footer's community link. Recommended: remap to `#faq`.
* **Sticky nav (optional):** the hero nav currently scrolls away with the hero. If you want persistent navigation across the new sections, lift the nav into a `sticky top-0 z-40` bar with a `.liquid-glass` background that fades in after the hero. Not required.
* **Dark-mode hero interaction is untouched:** the "Deep Woods" light-content behavior stays scoped to the hero only.
* **Consistency motif:** one italicized word per heading, `.liquid-glass` as the only surface, gold used sparingly for emphasis and active states. Spend boldness on the hero video + glass; keep the body disciplined and quiet.

