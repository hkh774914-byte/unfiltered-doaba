Technical Specification
Unfiltered Doaba Website

Document Version: 1.0
Project: Unfiltered Doaba
Environment: Google Antigravity
Design System: Google Stitch via MCP
Architecture: Static, frontend-first
Frontend: HTML5, CSS3, JavaScript (ES6+)
Backend: None for V1
Deployment: Static hosting compatible

1. Technical Objective

Build a production-quality, responsive, performance-focused website for Unfiltered Doaba based on the approved visual designs created through Google Stitch MCP.

The implementation must preserve the intended visual design rather than replacing it with generic frontend patterns.

The website should be:

Responsive
Fast
Accessible
SEO-friendly
Maintainable
Modular
Animation-rich but performance-conscious
Compatible with modern browsers
Easy to update with new content
2. Technology Stack
Required
HTML5

Use semantic HTML5 elements:

<header>
<nav>
<main>
<section>
<article>
<figure>
<footer>

Avoid unnecessary <div> nesting when semantic elements are appropriate.

CSS3

Use modern CSS features:

CSS custom properties
CSS Grid
Flexbox
backdrop-filter
CSS transforms
CSS transitions
CSS animations
clamp()
min()
max()
aspect-ratio
Container queries where beneficial
JavaScript

Use modern vanilla JavaScript:

ES6+
Modules where appropriate
Intersection Observer
RequestAnimationFrame where necessary
Event delegation
Lazy-loading logic where native browser functionality is insufficient

Do not introduce a large framework simply because the browser exists.

3. Project Architecture

Recommended structure:

unfiltered-doaba/
│
├── index.html
│
├── pages/
│   ├── stories.html
│   ├── promote.html
│   ├── work.html
│   ├── about.html
│   └── contact.html
│
├── assets/
│   ├── images/
│   ├── videos/
│   ├── icons/
│   ├── logo/
│   └── fonts/
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── base.css
│   ├── components.css
│   ├── layout.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── animations.js
│   ├── interactions.js
│   └── forms.js
│
└── README.md

The exact structure may be adjusted if Antigravity determines a better maintainable architecture, but the implementation must remain organized and understandable.

4. Design-to-Code Workflow

The development process must follow this sequence:

Phase 1: Design

Use the connected Google Stitch MCP to create the UI designs.

Phase 2: Design Validation

Review:

Desktop
Tablet
Mobile
Typography
Spacing
Components
Navigation
Glass effects
Animation intent
Image composition
Phase 3: Implementation

Implement the approved Stitch design in the Antigravity project.

Phase 4: Visual Comparison

Compare the implementation with the Stitch design.

Correct:

Spacing
Typography
Sizing
Alignment
Component proportions
Image cropping
Responsive behaviour
Phase 5: Polish

Add:

Motion
Hover states
Scroll interactions
Loading states
Accessibility
Performance optimization
5. Design Tokens

All major design values must be centralized using CSS variables.

Example:

:root {
  --color-navy: #002b55;
  --color-ivory: #f7f4ec;
  --color-wheat: #c7a15a;

  --text-primary: var(--color-navy);
  --text-light: var(--color-ivory);

  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 32px;

  --container-width: 1440px;

  --transition-fast: 180ms;
  --transition-medium: 400ms;
  --transition-slow: 800ms;
}

Exact values should be finalized based on the actual logo and Stitch design.

Do not scatter hardcoded colors throughout individual components.

6. Layout System

Use a consistent responsive container.

Example:

.container {
  width: min(100% - 40px, var(--container-width));
  margin-inline: auto;
}

Desktop layouts should use:

CSS Grid
Flexible columns
Asymmetric compositions

Avoid relying entirely on fixed pixel positioning.

7. Responsive Design

Required breakpoints should include:

Mobile

Approximately:

320px – 767px

Tablet

Approximately:

768px – 1023px

Desktop

Approximately:

1024px – 1439px

Large Desktop

1440px+

Exact breakpoints should be determined based on content rather than arbitrary device models.

Do not design only for a specific phone or laptop resolution.

8. Mobile Navigation

Desktop navigation:

Logo
Navigation links
CTA

Mobile navigation:

Logo
Menu button
Full-screen or floating navigation panel

The mobile menu must:

Be keyboard accessible
Prevent accidental background scrolling when open
Animate smoothly
Close when a navigation item is selected
Close when the appropriate close control is activated
9. Hero Implementation

The homepage hero should support:

Option A

Full-screen background video.

Option B

High-resolution image fallback.

Video requirements:

muted
autoplay
loop
playsinline

Example:

<video
  autoplay
  muted
  loop
  playsinline
  poster="assets/images/hero-poster.webp">
</video>

Do not depend exclusively on autoplay video.

Provide a poster image fallback.

10. Video Optimization

Videos must be optimized before deployment.

Recommended:

WebM where appropriate
MP4 fallback
Compressed resolution
Short looping hero clips
Poster images

Avoid serving unnecessarily large 4K videos to mobile devices.

Where possible:

<video preload="metadata">

rather than loading large videos immediately.

11. Image Optimization

Images should use:

WebP
AVIF where practical
Responsive image sizes

Use:

<img
  src="image.webp"
  alt="Descriptive text"
  loading="lazy"
  decoding="async">

Hero images may use eager loading when they are immediately visible.

12. Image Art Direction

Images should preserve the intended crop across screen sizes.

Use:

object-fit: cover;

where appropriate.

Do not allow important subjects to be unintentionally cropped on mobile.

Use <picture> or responsive image sources when different crops are required.

13. Liquid Glass System

Create a reusable glass component system rather than individually styling every glass element.

Example conceptual class:

.glass {
  background: rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

Exact values must follow the Stitch design.

Glass components should support:

Light background
Dark background
Hover state
Active state
Mobile state
14. Glass Performance

backdrop-filter can be expensive.

Therefore:

Do not apply it to huge page-wide elements unnecessarily.
Avoid dozens of simultaneous glass layers.
Avoid excessive blur radius.
Test on mobile devices.
Provide graceful fallback where unsupported.

Example:

@supports not (backdrop-filter: blur(20px)) {
  .glass {
    background: rgba(0, 43, 85, 0.92);
  }
}
15. Animation Architecture

Animations should be centralized.

Use:

animations.css

for CSS-driven animations and:

animations.js

for scroll/interaction-driven animation.

Avoid inline JavaScript animations scattered throughout the project.

16. Scroll Animations

Use Intersection Observer for reveal animations where possible.

Example concept:

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.15 }
);

Do not continuously calculate scroll position for every element unless necessary.

17. Motion Performance

Prefer:

transform
opacity

for animations.

Avoid animating:

Width
Height
Top
Left
Box-shadow excessively
Large blur values continuously

Use requestAnimationFrame for custom pointer or scroll effects that genuinely require JavaScript.

18. Reduced Motion

Respect:

@media (prefers-reduced-motion: reduce)

When enabled:

Disable parallax
Reduce transitions
Disable decorative motion
Keep essential interactions functional

Accessibility should not be sacrificed because a designer discovered scrolling.

19. Cursor Interaction

Desktop may include subtle custom cursor interactions.

Possible behaviours:

Cursor expands over links
Soft visual response over interactive images
Subtle liquid distortion

Requirements:

Never block normal interaction
Disable or simplify on touch devices
Never replace standard cursor functionality unnecessarily
20. Typography Implementation

Use locally hosted or properly licensed fonts where possible.

Typography should use responsive sizing.

Example:

.hero-title {
  font-size: clamp(4rem, 10vw, 11rem);
}

Avoid excessive fixed font sizes.

Typography must remain readable at:

320px mobile
Tablet
Desktop
Large desktop
21. Punjabi / Gurmukhi Support

The website must properly support Unicode Punjabi text.

Ensure:

<meta charset="UTF-8">

Use a suitable Gurmukhi font.

Do not use image-based Punjabi text for normal content.

Punjabi text must remain:

Selectable
Searchable
Accessible
Responsive
22. Component System

Reusable components should be created for:

Navigation
Buttons
Glass panels
Story cards
Project cards
Service cards
Section headers
Image galleries
Video cards
CTA sections
Footer
Contact form

Do not duplicate identical markup and styling unnecessarily.

23. Button System

Create consistent button variants:

Primary

Navy background / ivory text.

Secondary

Transparent or glass.

Text Button

Minimal editorial arrow interaction.

Buttons should have:

Hover
Focus
Active
Disabled states where applicable

Touch targets should be sufficiently large for mobile.

24. Story Content

Story objects should conceptually contain:

{
  title: "",
  category: "",
  image: "",
  description: "",
  url: ""
}

Do not hardcode content into complex UI logic unnecessarily.

This makes future content replacement easier.

25. Portfolio Content

Portfolio/project objects may contain:

{
  client: "",
  category: "",
  title: "",
  description: "",
  thumbnail: "",
  video: "",
  results: "",
  instagramUrl: ""
}

Only display results when real data is available.

26. Contact Form

V1 does not require a backend.

The form must:

Validate required fields
Validate email format
Provide clear error states
Prevent empty submissions
Provide a success state
Work properly on mobile

Possible V1 submission mechanisms:

WhatsApp
Email
mailto
External form service if later configured

Do not implement a fake backend.

27. WhatsApp Integration

Create a centralized WhatsApp configuration:

const WHATSAPP_NUMBER = '';

The actual number must be supplied by the project owner.

Generate a properly encoded message using:

encodeURIComponent()

Never expose unrelated credentials or private information.

28. Instagram Integration

V1 may use:

Instagram profile link
Selected static post/reel previews
External links to Instagram

Avoid implementing fragile unofficial scraping mechanisms.

If an official or supported embed method is later chosen, isolate it as a separate component.

29. External Links

External links should:

Use valid URLs
Open appropriately
Have accessible labels
Not use fake destinations

Instagram links must point to the official Unfiltered Doaba profile once provided.

30. Accessibility Requirements

The website must target strong practical accessibility.

Requirements:

Semantic HTML
Keyboard navigation
Visible focus states
Alt text
Accessible labels
Proper contrast
Logical heading hierarchy
ARIA only where necessary
Reduced-motion support

Interactive elements must not be implemented as clickable <div> elements when a <button> or <a> is appropriate.

31. SEO Technical Implementation

Every page must have:

<title></title>
<meta name="description">
<meta property="og:title">
<meta property="og:description">
<meta property="og:image">

Use canonical URLs once the production domain is known.

Add structured data where appropriate, particularly for:

Organization
Local business/media organization where applicable
Articles/stories if the content model later supports them

Do not fabricate business information for structured data.

32. Favicon & Social Metadata

Create:

Favicon
Apple touch icon
Open Graph image
Twitter/X social image metadata where appropriate

Use the actual Unfiltered Doaba branding.

33. Performance Targets

The implementation should aim for strong Core Web Vitals.

Priority:

LCP

Optimize:

Hero image
Hero video poster
Fonts
Above-the-fold content
CLS

Reserve:

Image dimensions
Video dimensions
Dynamic content space
INP

Avoid:

Heavy JavaScript
Excessive event listeners
Long main-thread tasks
34. JavaScript Requirements

JavaScript should enhance the experience, not become a dependency for basic content.

The website should remain readable if JavaScript fails.

Core content should exist in HTML.

Avoid:

Massive bundled libraries
Unnecessary animation frameworks
Blocking scripts
Polling loops
Excessive DOM manipulation
35. Browser Support

Support current versions of:

Chrome
Edge
Firefox
Safari

Include graceful fallbacks for:

backdrop-filter
advanced CSS effects
autoplay restrictions
unsupported animation features
36. Error Handling

The application must handle:

Missing images
Failed video loading
Invalid form input
Missing optional portfolio data
Broken external content

Do not allow missing media to destroy layout.

Use fallback states.

37. Content Placeholders

Until actual content is provided, use clearly marked placeholders.

Examples:

[HERO VIDEO]
[INSTAGRAM URL]
[WHATSAPP NUMBER]
[BUSINESS NAME]
[PROJECT IMAGE]
[PROJECT DESCRIPTION]

Never use fabricated statistics or testimonials.

38. Security Requirements

Since the website is primarily static:

No secrets in frontend code
No API keys committed to the repository
No unnecessary third-party scripts
Sanitize/validate user-generated form data where applicable
Use HTTPS in production
Avoid insecure external resources
39. Code Quality

Code must be:

Modular
Readable
Consistently formatted
Properly commented where complexity requires explanation
Free from unnecessary duplication

Comments should explain why, not narrate obvious code.

Bad:

// Add class
element.classList.add('active');

Good:

// Lock background scrolling while the mobile menu is open.
document.body.classList.add('menu-open');
40. Development Workflow in Antigravity

The agent should work in this order:

Stage 1

Inspect the existing project.

Stage 2

Inspect the supplied Unfiltered Doaba logo/assets.

Stage 3

Use Google Stitch MCP to establish:

Design system
Homepage
Responsive layout
Components
Stage 4

Implement the homepage.

Stage 5

Verify against Stitch.

Stage 6

Implement remaining pages.

Stage 7

Add interactions and animations.

Stage 8

Optimize performance.

Stage 9

Run accessibility checks.

Stage 10

Run final responsive testing.

41. Do Not Make Unnecessary Technical Changes

The agent must not:

Replace the entire stack without justification
Add React/Next.js/etc. without requirement
Install large UI libraries unnecessarily
Add a backend
Add a database
Add authentication
Add CMS infrastructure for V1
Add unnecessary APIs

The goal is a high-quality static website, not an accidental software company.

42. Design Fidelity Requirement

The Stitch design is the source of truth for visual implementation once approved.

The implementation should preserve:

Typography scale
Spacing
Component hierarchy
Image ratios
Navigation structure
Glass treatment
Animation intent
Color relationships

If implementation limitations require a deviation, choose the closest technically appropriate alternative without degrading the design language.

43. Anti-Generic Design Requirement

The implementation must actively avoid generic AI design patterns.

Do not automatically create:

Hero
↓
Three Cards
↓
Statistics
↓
Testimonials
↓
Pricing
↓
CTA

unless the actual product requirement calls for those elements.

Layouts should be driven by Unfiltered Doaba's content and brand, not by common website templates.

44. Authentic Content Priority

When real Unfiltered Doaba assets are available, prioritize them over decorative design elements.

Priority order:

Real video/photo

↓

Brand typography

↓

Editorial composition

↓

Liquid glass interaction

↓

Decorative effects

The effects must never become more important than the content.

45. Testing Checklist

Before completion, test:

Desktop
Navigation
Hero
Sections
Video
Portfolio
Forms
Footer
Mobile
Navigation
Typography
Images
Video
Buttons
Forms
Horizontal overflow
Functional
All internal links
Instagram links
WhatsApp
Contact form
Navigation menu
Scroll interactions
Visual
Logo quality
Color consistency
Typography
Spacing
Glass effects
Animation timing
Image cropping
Technical
Console errors
Broken assets
Accessibility
Performance
SEO metadata
46. Definition of Technical Completion

The technical implementation is complete when:

The approved Stitch design has been accurately implemented.
All required pages work.
Desktop and mobile layouts are responsive.
Real assets can easily replace placeholders.
Animations are smooth and performant.
Liquid-glass effects have graceful fallbacks.
No unnecessary frameworks or backend systems are introduced.
No console errors remain.
Navigation and CTAs work.
Contact/WhatsApp functionality works once real contact details are supplied.
SEO metadata is implemented.
Accessibility basics are satisfied.
Performance has been optimized for a media-heavy site.
47. Final Technical Principle

Build the simplest technical architecture capable of delivering the intended experience.

The website should use technology to support:

Authentic content + premium design + smooth interaction + business conversion

It should not use technology merely because it is available.

The final implementation should feel technically sophisticated to the visitor while remaining relatively simple and maintainable underneath. That's generally the sweet spot, assuming we can resist the ancient human urge to turn a six-page website into a distributed microservice architecture.