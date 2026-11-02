# Zackten.me — Brand Identity & Design System

A minimalist, high-impact design system marrying Scandinavian gallery-white minimalism with dark-mode developer ergonomics.

---

## 1. Design Concept & Philosophy

The **Zackten.me** digital identity is a hybrid experience built from two distinct aesthetic poles:

1. **Light Editorial Hero (Minimalism & Personality):**  
   Inspired by personal creator portfolios like *chrisraroque.com*. Pure white canvas (`#ffffff`), stark high-contrast typography, playful inline iconography, status indicators, and micro-pill platform badges that communicate instant approachability and credibility.
   
2. **Dark Categorized Grid (Utility & Depth):**  
   Inspired by developer/founder index sites like *Duraan Ali*. Deep charcoal canvas (`#0f0f14`), structured two-column modular card grids, squircle icon tiles, and clear actionable affordances (`→`) that showcase ventures, side tools, and community initiatives without cognitive clutter.

3. **Curved Seamless Transition:**  
   The two halves connect via an organic SVG curved boundary that smoothly flows from the pristine light hero down into the rich dark grid with zero visual seam or harsh line.

---

## 2. Color Palette

All colors adhere to WCAG AAA/AA accessibility standards. In alignment with the brand constraints, **no drop shadows are used**; visual depth and hierarchy are achieved exclusively through subtle border contrasts and tint fills.

### Core Swatches

| Role | Color Name | Hex Code | RGB / HSL | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas Light** | White | `#ffffff` | `rgb(255, 255, 255)` | Light hero background |
| **Canvas Dark** | Void Dark | `#0f0f14` | `rgb(15, 15, 20)` | Main dark grid & footer background |
| **Card Surface** | Deep Navy Surface | `#1a1a2e` | `rgb(26, 26, 46)` | Grid card resting state |
| **Card Hover** | Elevated Slate | `#22223c` | `rgb(34, 34, 60)` | Grid card hover state |
| **Card Border** | Muted Navy Border | `#2a2a3e` | `rgb(42, 42, 62)` | Default card border |
| **Brand Accent** | Electric Indigo | `#6366f1` | `rgb(99, 102, 241)` | Interactive highlights, links, active borders |
| **Accent Hover** | Deep Indigo | `#4f46e5` | `rgb(79, 70, 229)` | Accent hover / pressed state |
| **Accent Light** | Lavender Indigo | `#818cf8` | `rgb(129, 140, 248)` | Subtitles, card arrows on hover |
| **Ink Heavy** | Charcoal Ink | `#141414` | `rgb(20, 20, 20)` | Hero primary headings & branding |
| **Ink Soft** | Carbon | `#262626` | `rgb(38, 38, 38)` | Hero statement body text |
| **Text Dark** | Off White | `#f8fafc` | `rgb(248, 250, 252)` | Dark mode headers & primary card text |
| **Muted Dark** | Cool Slate | `#94a3b8` | `rgb(148, 163, 184)` | Dark mode descriptions & subtitles |

### Accent & Badge Palettes

| Badge Type | Surface Fill | Border Color | Text Color | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **NEW** | `rgba(99, 102, 241, 0.15)` | `rgba(99, 102, 241, 0.35)` | `#a5b4fc` | Fresh releases & newly launched products |
| **HOT** | `rgba(244, 63, 94, 0.15)` | `rgba(244, 63, 94, 0.35)` | `#fda4af` | Popular ventures, featured tools & viral content |
| **STATUS (Active)**| `#ecfdf5` | `#d1fae5` | `#059669` | Real-time availability indicator pill |

---

## 3. Typography Scale

The brand uses **Inter**, configured as a variable sans-serif font across weights `300` through `800`.

| Role | Font Weight | Desktop Size | Mobile Size | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Greeting** | `800` (ExtraBold) | `4.2rem` (67px) | `2.5rem` (40px) | `1.1` | `-0.04em` |
| **Hero Statement**| `500` (Medium) | `2.3rem` (36px) | `1.4rem` (22px) | `1.45` | `-0.025em` |
| **Section Title** | `700` (Bold) | `1.6rem` (25px) | `1.25rem` (20px)| `1.2` | `-0.025em` |
| **Card Title** | `600` (SemiBold) | `15.5px` | `15px` | `1.3` | `-0.015em` |
| **Card Body** | `400` (Regular) | `13.5px` | `13px` | `1.4` | `0` |
| **Pill Text** | `600` (SemiBold) | `14px` | `13px` | `1.2` | `-0.01em` |
| **Badge Micro** | `700` (Bold) | `10px` | `9.5px` | `1.2` | `+0.06em (Caps)`|
| **Footer Joke** | `500` (Mono/Regular)| `13.5px` | `12.5px` | `1.4` | `0` |

---

## 4. Component Specifications

### 4.1. Inline Pills (Hero Text)
- **Geometry:** `border-radius: 9999px` (Stadium pill)
- **Padding:** `4px 14px`
- **Background:** `#f4f4f5` with `1px solid #e4e4e7` border
- **Hover State:** Background shifts to `#eaeaea`, border shifts to `#d4d4d8`
- **Iconography:** Inline emoji or 16px micro vector aligned vertically with text baseline.

### 4.2. Social Platform Pills
- **Geometry:** `border-radius: 9999px`
- **Padding:** `9px 18px`
- **Background:** `#f8fafc` resting, `#f1f5f9` hover, `#e2e8f0` active
- **Border:** `1px solid #e2e8f0`, darkens to `#cbd5e1` on hover
- **Icon:** 17x17px SVG path with `fill: currentColor`. Scales to `1.1x` smoothly on hover.

### 4.3. Dark Grid Cards
- **Geometry:** `border-radius: 16px`
- **Padding:** `18px 20px`
- **Grid Layout:** 2 columns on screens `> 680px`, 1 column on screens `≤ 680px`
- **Resting Surface:** `#1a1a2e` with `1px solid #2a2a3e` border
- **Hover Surface:** Background shifts to `#22223c`, border shifts to `#6366f1`
- **Elevation Mechanism:** **Zero box shadows**. Depth is created purely through border color activation and surface value step-up.
- **Card Icon:** 48x48px squircle (`border-radius: 12px`), background `rgba(255, 255, 255, 0.05)`, border `1px solid rgba(255, 255, 255, 0.08)`. Scales `1.05x` on hover.
- **Affordance Arrow:** Placed at far right (`margin-left: auto`). Shifts `translateX(4px)` and shifts color to `#818cf8` on hover.

### 4.4. Section Headers
- **Prefix Icon:** Colored emoji (`📌`, `🔧`, `🌐`, `📩`) reflecting category context.
- **Subtitle:** Clean 14px muted description (`#94a3b8`) explaining the section scope.

### 4.5. Footer
- **Geometry:** Top corners rounded at `32px` (`border-top-left-radius: 32px`, `border-top-right-radius: 32px`).
- **Border:** `1px solid #232336` top rule.
- **Dev Joke:** Monospaced pill element (`// fact: ...`) centered with subtle pill background.

---

## 5. Logo & Wordmark Guidelines

### Primary Mark
- **Monogram Squircle:** A 32x32px squircle (`border-radius: 9px`) filled with near-black `#141414` containing a bold white letter `"Z"`.
- **Wordmark:** `zackten.me` rendered in `17px`, weight `700`, tracking `-0.02em`.
- **Clear Space:** Minimum 16px clearance on all sides.

```
+----+
|  Z |   zackten.me
+----+
```

---

## 6. Design Do's & Don'ts

### DO:
- **Do** maintain the clean white background on the hero section for instant readability and warmth.
- **Do** keep card layouts strictly 2 columns on desktop and 1 column on mobile.
- **Do** use subtle border color transitions and background tint shifts to signify hover states.
- **Do** keep the transition curve SVG scalable with `preserveAspectRatio="none"`.
- **Do** ensure all interactive elements have visible focus rings (`:focus-visible`) for accessibility.

### DON'T:
- **Never** add drop shadows (`box-shadow: 0 4px ...`) to cards, buttons, or hero elements.
- **Never** use high-saturation backgrounds on cards; keep the dark canvas grounded in deep charcoal (`#0f0f14` / `#1a1a2e`).
- **Never** introduce heavy client-side JavaScript frameworks or CSS utility builds — the website is 100% vanilla and dependency-free.
- **Never** allow cards to wrap descriptions past 1 line on desktop to maintain balanced visual cadence.

---

## 7. Token Reference Cheat Sheet

```css
:root {
  --color-canvas-light: #ffffff;
  --color-canvas-dark:  #0f0f14;
  --color-card-bg:      #1a1a2e;
  --color-card-border:  #2a2a3e;
  --color-card-hover:   #22223c;
  --color-accent:       #6366f1;
  --color-accent-hover: #4f46e5;
  --radius-pill:        9999px;
  --radius-card:        16px;
  --radius-icon:        12px;
}
```
