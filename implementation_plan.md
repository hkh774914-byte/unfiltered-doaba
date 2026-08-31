# Implementation Plan: Unfiltered Doaba Digital Media & Commercial Platform

Build a luxury, editorial-grade website for **Unfiltered Doaba**, capturing the exact composition, visual hierarchy, typography, liquid-glass surfaces, and color palette shown in the reference design image and defined across the PRD, UI/UX, and Technical specifications.

---

## User Review Required

> [!IMPORTANT]
> **Key Design & Architecture Decisions:**
> 1. **Visual Language**: Strict alignment with the reference image — Deep Navy (`#00203f` / `#091e3a`), Warm Ivory (`#f7f4ec`), and Subtle Wheat Gold (`#c7a15a` / `#d4af37`), featuring selective liquid glass cards (backdrop-filter blur, fine borders, ambient light reflection).
> 2. **Multi-Page + Interactive Experience**: In addition to the rich, fully responsive Homepage matching the reference layout, the website includes dedicated sub-pages (`pages/stories.html`, `pages/promote.html`, `pages/work.html`, `pages/about.html`, `pages/contact.html`) linked seamlessly via sticky glass navigation.
> 3. **Interactive Features**:
>    - **Cinematic Reel Player Modal**: High-definition video modal with playable reels and custom controls.
>    - **Interactive Business Package Estimator**: Service package cards with instant WhatsApp enquiry generator.
>    - **WhatsApp & Contact Integration**: Pre-filled query generator and client briefing form.
>    - **Category Filtering & Instagram Live-Look Feed**: Story and portfolio filtering with authentic regional previews.

---

## Proposed Architecture & File Structure

```
c:/Users/hkh77/Downloads/Unfilted Doaba/
├── index.html                   # Homepage matching the design reference
├── pages/
│   ├── stories.html             # Stories & Discover Doaba Archive
│   ├── promote.html             # Commercial Promotion & Packages
│   ├── work.html                # Portfolio & Case Studies
│   ├── about.html               # About Unfiltered Doaba
│   └── contact.html             # Enquiry & Contact Page
├── assets/
│   ├── images/                  # High-resolution generated photography & assets
│   ├── icons/                   # SVG icons (socials, wheat motif, services)
│   ├── logo/                    # Vector Unfiltered Doaba logo
│   └── videos/                  # Video poster frames & preview assets
├── css/
│   ├── variables.css            # Design tokens (colors, typography, glass effects, spacing)
│   ├── reset.css                # Modern CSS reset & base accessibility
│   ├── base.css                 # Typography, container, global styles
│   ├── components.css           # Glass panels, buttons, cards, modal, badges
│   ├── layout.css               # Header/Nav, Hero, Sections 01-08, Footer
│   ├── animations.css           # Smooth micro-interactions & reduced-motion queries
│   └── responsive.css           # Mobile, tablet, desktop breakpoint rules
└── js/
    ├── main.js                  # App initialization, dynamic data, state
    ├── navigation.js            # Sticky header transition & mobile glass menu
    ├── modal.js                 # Video reel & media lightbox player
    ├── filter.js                # Category filtering for stories and portfolio
    └── forms.js                 # Contact validation & WhatsApp message builder
```

---

## Key Sections & Reference Alignment

### 1. Header & Navigation
- **Left**: Unfiltered Doaba brand logo with wheat stalk emblem.
- **Center**: Navigation items (`HOME`, `STORIES`, `PROMOTE`, `OUR WORK`, `ABOUT`, `CONTACT`) with animated active indicators.
- **Right**: Primary CTA button `WORK WITH US ->` in deep navy.
- **Behavior**: Translucent on load; transitions into a frosted glass bar (`backdrop-filter: blur(16px)`) upon scrolling.

### 2. Hero Section (Exact Reference Layout)
- **Background**: Cinematic golden-hour iron girder bridge over river Sutlej / Doaba landscape.
- **Top Badge**: Frosted glass pill button `(> PLAY REEL` that opens the video reel modal.
- **Headline**: Massive editorial display typography `UNFILTERED DOABA`.
- **Subtitles**:
  - `Real People. Real Stories. Real Doaba.`
  - `ਜਿੱਥੇ ਕਹਾਣੀਆਂ ਫ਼ਿਲਟਰ ਨਹੀਂ ਹੁੰਦੀਆਂ 🌾` (Authentic Gurmukhi typography).
- **Actions**:
  - Primary button: `EXPLORE STORIES ->` (Deep Navy)
  - Secondary button: `PROMOTE YOUR BUSINESS ->` (Warm Ivory / Frosted Glass)
- **Floating Liquid Glass Stats Panel**:
  - `50K+` FOLLOWERS | `5M+` REACH
  - `100+` VIDEOS | `DOABA` BASED
- **Vertical Sidebar**: Social links (Instagram, YouTube, Facebook) and `SCROLL DOWN` indicator.

### 3. Section 01: "WHAT WE DO" (Story Discovery on Warm Ivory)
- **Left Column**: Number badge `01`, `WHAT WE DO 🌾` tag, heading `WE TELL STORIES THAT MATTER TO DOABA.`, description, and `EXPLORE MORE ->` link.
- **Right Column**: 4 rich visual cards:
  1. `PEOPLE OF DOABA` (Cinematic portrait)
  2. `PLACES & CULTURE` (Historic haveli / architecture)
  3. `FOOD STORIES` (Authentic Punjabi culinary arts)
  4. `LOCAL BUSINESSES` (Artisans and markets)

### 4. Section 02: "PROMOTE WITH US" (Commercial Services on Deep Navy)
- **Left Column**: Number badge `02`, `PROMOTE WITH US 🌾` tag, heading `GROW YOUR BUSINESS WITH UNFILTERED DOABA.`, description, and `VIEW PACKAGES ->` link.
- **Right Column**: 4 Liquid Glass Cards with glowing borders and service descriptions:
  1. `RESTAURANTS` - Food Shoots, Reels, Stories & Promotions `->`
  2. `BUSINESSES` - Product Shoots, Brand Videos & Reels `->`
  3. `EVENTS` - Event Coverage, Reels & Highlights `->`
  4. `REAL ESTATE` - Property Videos, Walkthroughs & Reels `->`

### 5. Section 03: Featured Stories & Video Reel Showcase
- Interactive editorial stories grid with video badges and quick-preview modal triggers.

### 6. Section 04: Our Work / Portfolio
- Case studies across restaurant campaigns, local heritage spotlight, property tours, and brand features.

### 7. Section 05: Promotion Packages
- 4 tiers: **Starter**, **Business**, **Premium (Featured)**, and **Custom** with direct WhatsApp enquiry buttons.

### 8. Section 06: From the Doaba Feed (Instagram Grid)
- High-fidelity grid with live-feel video thumbnails, play indicators, and `@unfiltereddoaba` CTA.

### 9. Section 07: Business Enquiry & Contact Form
- Interactive form with category selector, budget range, and instant WhatsApp / Email dispatch.

### 10. Footer & Floating WhatsApp Trigger
- Region badge (Jalandhar • Hoshiarpur • Kapurthala • Nawanshahr), brand signature, and floating WhatsApp contact button.

---

## Verification Plan

### Automated / Browser Verification
- Launch local static server and test with browser agent.
- Validate desktop (1440px), tablet (768px), and mobile (390px) responsive layouts.
- Test modal reel player open/close, navigation drawer, category filters, and form validation.
- Verify zero JavaScript console errors, zero broken asset links, and proper contrast ratios.
