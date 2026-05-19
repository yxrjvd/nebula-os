# Documentation

Welcome to Nebula OS. This guide walks you through every part of the template so you can ship your site fast.

---

## Table of Contents

1. [Installation](#installation)
2. [Project Structure](#project-structure)
3. [Customizing Content](#customizing-content)
4. [Customizing Design](#customizing-design)
5. [Components Reference](#components-reference)
6. [Animations](#animations)
7. [Adding Pages](#adding-pages)
8. [Adding Blog Posts](#adding-blog-posts)
9. [SEO and Metadata](#seo-and-metadata)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)

---

## Installation

### Prerequisites

- Node.js 18.17 or higher
- npm, yarn, or pnpm

### Setup

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open http://localhost:3000 in your browser.

### Build for production

```bash
npm run build
npm run start
```

---

## Project Structure

```
nebula-os/
├── app/                          Next.js 15 App Router
│   ├── about/
│   ├── blog/
│   │   └── [slug]/               Dynamic blog article route
│   ├── changelog/
│   ├── contact/
│   ├── faq/
│   ├── pricing/
│   ├── privacy/
│   ├── product/
│   ├── terms/
│   ├── globals.css               Global styles and design tokens
│   ├── layout.tsx                Root layout with fonts
│   ├── not-found.tsx             404 page
│   └── page.tsx                  Homepage
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/                 Reusable page sections
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── Features.tsx
│   │   ├── ProductDemo.tsx
│   │   ├── UseCases.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── FAQSection.tsx
│   │   ├── FinalCTA.tsx
│   │   └── LogoMarquee.tsx
│   └── shared/                   Smaller reusable components
│       ├── AnimatedText.tsx
│       ├── AuroraBackground.tsx
│       ├── CustomCursor.tsx
│       ├── LegalPage.tsx
│       ├── MagneticButton.tsx
│       ├── SectionTitle.tsx
│       └── SmoothScroll.tsx
├── lib/
│   ├── content.ts                All site copy
│   ├── motion.ts                 Framer Motion variants
│   └── utils.ts                  Helper functions
├── public/                       Static assets
├── tailwind.config.ts            Design tokens
├── tsconfig.json                 TypeScript config
└── next.config.mjs               Next.js config
```

---

## Customizing Content

All content lives in one file: `lib/content.ts`. Edit this file to change everything visible on the site.

### Site info

```typescript
export const SITE = {
  name: 'Your Brand',
  tagline: 'Your tagline',
  url: 'https://yourbrand.com',
  email: 'hello@yourbrand.com',
};
```

### Navigation

```typescript
export const NAV_LINKS = [
  { label: 'Product', href: '/product' },
  { label: 'Pricing', href: '/pricing' },
  // Add or remove as needed
];
```

### Hero section

```typescript
export const HERO = {
  eyebrow: 'Now in private beta',
  headline: 'Your\nmulti-line\nheadline.',  // Use \n for line breaks
  subhead: 'Your supporting subhead.',
  primaryCta: { label: 'Get started', href: '/signup' },
  secondaryCta: { label: 'Watch demo', href: '#demo' },
};
```

### Stats

```typescript
export const STATS = [
  { value: '2.3M', label: 'Tasks completed' },
  { value: '47%', label: 'Time saved' },
  // The counter animation auto-detects numbers and suffixes
];
```

### Features

```typescript
export const FEATURES = [
  {
    title: 'Your feature name',
    description: 'What it does.',
    size: 'large',  // 'large', 'wide', or 'square'
    icon: 'network', // Choose from: network, cpu, brain, plug, shield, eye
  },
];
```

Sizes determine the bento grid layout:
- `large` = 2 columns x 2 rows
- `wide` = 2 columns x 1 row
- `square` = 1 column x 1 row

### Testimonials

```typescript
export const TESTIMONIALS = [
  {
    quote: 'What they said.',
    name: 'Their name',
    role: 'Their role',
    company: 'Their company',
    avatar: '/images/testimonials/photo.jpg',
  },
];
```

### Pricing

```typescript
export const PRICING = [
  {
    name: 'Starter',
    price: 49,           // Number or null for custom pricing
    description: 'Plan description.',
    features: ['Feature 1', 'Feature 2'],
    cta: 'Start free trial',
    highlighted: false,  // true for the popular plan
  },
];
```

### FAQ

```typescript
export const FAQ = [
  {
    question: 'Your question?',
    answer: 'Your answer.',
  },
];
```

### Blog posts

```typescript
export const BLOG_POSTS = [
  {
    slug: 'url-friendly-slug',
    title: 'Post title',
    excerpt: 'Short summary',
    category: 'Engineering',
    date: 'Mar 12, 2026',
    readTime: '8 min read',
    cover: '/images/blog/cover.jpg',
    author: { name: 'Author name', avatar: '/images/team/photo.jpg' },
  },
];
```

To add the actual article content, edit `app/blog/[slug]/page.tsx`. For a real production site you would convert this to MDX or connect a CMS.

### Changelog

```typescript
export const CHANGELOG = [
  {
    version: 'v2.4.0',
    date: 'Mar 18, 2026',
    title: 'Release title',
    items: ['What changed 1', 'What changed 2'],
    type: 'major',  // 'major' or 'patch'
  },
];
```

---

## Customizing Design

### Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  void: '#08080B',       // Primary background
  graphite: '#111114',   // Card surfaces
  charcoal: '#1A1A1F',   // Elevated surfaces
  smoke: '#E8E8EC',      // Primary text
  fog: '#8B8B95',        // Secondary text
  violet: '#7C5CFF',     // Primary accent
  plasma: '#4DA8FF',     // Secondary accent
  acid: '#C5FF4A',       // Tertiary highlight
}
```

When you change a color, search the codebase for the old token and replace it. Most places already use the Tailwind class so they update automatically.

### Fonts

Fonts are loaded in `app/layout.tsx` using `next/font/google`. To change them:

```typescript
import { YourFont } from 'next/font/google';

const yourFont = YourFont({
  subsets: ['latin'],
  variable: '--font-body',
});
```

Then update the CSS variables in `app/globals.css`:

```css
:root {
  --font-display: 'Your Font', sans-serif;
  --font-body: 'Your Font', sans-serif;
  --font-mono: 'Your Mono Font', monospace;
}
```

### Spacing and sizing

The template uses an 8px base grid. Container max-width is 1280px. To change, edit `tailwind.config.ts` or the `.container-premium` class in `app/globals.css`.

### Border radius

Buttons use 10px, cards use 20px. Search for `rounded-` classes to update.

---

## Components Reference

### Button styles

Three button classes available globally in `app/globals.css`:

```html
<button class="btn-primary">Primary action</button>
<button class="btn-secondary">Secondary action</button>
```

For a magnetic effect:

```tsx
import MagneticButton from '@/components/shared/MagneticButton';

<MagneticButton href="/path" className="btn-primary">
  Click me
</MagneticButton>
```

### Card styles

```html
<div class="card-bento">
  <!-- Content with spotlight hover effect -->
</div>

<div class="glass">
  <!-- Glassmorphism card -->
</div>

<div class="glass-strong">
  <!-- Stronger glassmorphism -->
</div>
```

### Eyebrow label

```html
<span class="eyebrow">Your label</span>
```

### Section title

```tsx
import SectionTitle from '@/components/shared/SectionTitle';

<SectionTitle
  eyebrow="01 · Section"
  title="Your section title"
  description="Optional description"
  align="center"  // 'left' or 'center'
/>
```

### Animated text

```tsx
import AnimatedText from '@/components/shared/AnimatedText';

<AnimatedText
  text="Your text"
  as="h1"
  className="font-display text-display-lg"
  delay={0.2}
  stagger={0.06}
/>
```

### Aurora background

```tsx
import AuroraBackground from '@/components/shared/AuroraBackground';

<section className="relative">
  <AuroraBackground intensity="medium" />
  <div className="relative z-10">Your content</div>
</section>
```

Intensity options: `subtle`, `medium`, `strong`.

---

## Animations

### Framer Motion variants

Reusable variants live in `lib/motion.ts`:

```typescript
import { fadeUp, staggerContainer, scaleIn } from '@/lib/motion';

<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={staggerContainer}
>
  <motion.div variants={fadeUp}>Content</motion.div>
</motion.div>
```

### Custom easing

```typescript
import { EASE_PREMIUM, EASE_SNAP } from '@/lib/motion';

transition={{ duration: 0.8, ease: EASE_PREMIUM }}
```

### Disabling smooth scroll

If you prefer native scroll, remove this line from `app/layout.tsx`:

```tsx
<SmoothScroll />
```

### Disabling custom cursor

Remove this line from `app/layout.tsx`:

```tsx
<CustomCursor />
```

---

## Adding Pages

Create a new file in the `app` folder:

```bash
app/your-page/page.tsx
```

Basic page template:

```tsx
'use client';

import { motion } from 'framer-motion';
import AuroraBackground from '@/components/shared/AuroraBackground';

export default function YourPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 overflow-hidden">
        <AuroraBackground intensity="subtle" />
        <div className="container-premium relative z-10">
          <span className="eyebrow mb-6 inline-flex">Eyebrow</span>
          <h1 className="font-display text-display-lg font-semibold text-smoke mb-6">
            Your page title
          </h1>
          <p className="text-fog text-lg max-w-xl">Your description.</p>
        </div>
      </section>
    </>
  );
}
```

Add the page to navigation in `lib/content.ts`:

```typescript
export const NAV_LINKS = [
  // ...
  { label: 'Your Page', href: '/your-page' },
];
```

---

## Adding Blog Posts

1. Add the post metadata to `BLOG_POSTS` in `lib/content.ts`.
2. The dynamic route at `app/blog/[slug]/page.tsx` handles rendering.
3. For real content management, integrate MDX (`@next/mdx`) or a headless CMS like Sanity, Contentful, or Notion.

---

## SEO and Metadata

Default metadata is set in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your title',
  description: 'Your description',
  openGraph: { /* ... */ },
  twitter: { /* ... */ },
};
```

Per-page metadata: add a `metadata` export at the top of each `page.tsx`:

```typescript
export const metadata = {
  title: 'Page title',
  description: 'Page description',
};
```

Replace `public/images/og/og-default.jpg` with your own 1200x630 social card image.

---

## Deployment

### Vercel

Easiest option. Push to GitHub, import at vercel.com/new, click deploy.

### Other platforms

The template works with any Next.js host:

- Netlify
- Cloudflare Pages
- AWS Amplify
- Railway
- Self-hosted

Build command: `npm run build`
Output: `.next` directory
Node version: 18.17 or higher

### Environment variables

The base template has no required env vars. If you add them (analytics, CMS, etc.), create `.env.local` and document them.

---

## Troubleshooting

### Dev server won't start

Check Node version:

```bash
node --version  # Should be 18.17 or higher
```

Clear the cache:

```bash
rm -rf .next node_modules
npm install
npm run dev
```

### Fonts look wrong

The template uses Google Fonts via `next/font/google`. If you're offline or behind a strict firewall, the fonts won't load. Switch to local fonts or system fonts in `app/layout.tsx`.

### Animations feel laggy

Check `prefers-reduced-motion` is not enabled in your OS. Animations are GPU-accelerated but can stutter on older devices. You can disable Lenis smooth scroll in `app/layout.tsx`.

### Custom cursor not visible

The cursor is automatically hidden on touch devices. On desktop, it appears once you move your mouse. If it doesn't show, check for browser extensions that override cursor styles.

### Build fails

Most common causes:
- TypeScript errors: run `npm run lint`
- Missing dependencies: run `npm install`
- Outdated Node version: upgrade to 18.17+

---

## Need More Help?

- Email: support@nebula-os.com
- Documentation updates: Check Gumroad for the latest version

Happy building.
