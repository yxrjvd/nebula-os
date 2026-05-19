# Nebula OS

> Premium AI Agent Platform Template
> Built with Next.js 15, Tailwind, Framer Motion, GSAP, Lenis, and React Three Fiber.

A complete, production-ready marketing website template for AI agent startups, autonomous AI platforms, and modern SaaS products. Designed to match the visual language of Linear, Vercel, and Anthropic.

Ten fully designed pages. Cinematic scroll animations. Custom cursor. Bento grids. Smooth as silk.

---

## What's Inside

- 10 production-ready pages (Home, About, Product, Pricing, Blog, Blog Article, Contact, FAQ, Changelog, Terms, Privacy, 404)
- 25+ reusable components built with Framer Motion
- Custom magnetic cursor system
- Lenis smooth scroll integration
- Animated bento grid feature section
- Scroll-pinned interactive product demo
- Full responsive design (desktop, tablet, mobile)
- Dark mode native
- TypeScript throughout
- Tailwind design tokens documented
- SEO-ready metadata
- Lighthouse 95+ performance target

---

## Quick Start

You need Node.js 18.17 or later.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

That's it. Your site is live locally.

---

## Customize Your Site

### Step 1: Edit your content

Open `lib/content.ts`. Every piece of copy on the site lives here.

```typescript
export const SITE = {
  name: 'Your Brand',
  tagline: 'Your tagline',
  url: 'https://yourbrand.com',
  email: 'hello@yourbrand.com',
};

export const HERO = {
  eyebrow: 'Your launch badge',
  headline: 'Your hero headline',
  subhead: 'Your hero subhead',
  ...
};
```

Change these values and the entire site updates.

### Step 2: Swap your brand colors

Open `tailwind.config.ts` and edit the color tokens:

```typescript
colors: {
  void: '#08080B',      // Primary background
  graphite: '#111114',  // Card surfaces
  charcoal: '#1A1A1F',  // Elevated surfaces
  smoke: '#E8E8EC',     // Primary text
  fog: '#8B8B95',       // Secondary text
  violet: '#7C5CFF',    // Primary accent
  plasma: '#4DA8FF',    // Secondary accent
  acid: '#C5FF4A',      // Tertiary highlight
}
```

### Step 3: Replace assets

- Logo: Edit `components/layout/Navbar.tsx` and `components/layout/Footer.tsx`
- Images: Drop yours into `public/images/`
- Open graph image: Replace `public/images/og/og-default.jpg`
- Favicon: Replace `app/favicon.ico`

### Step 4: Update metadata

Open `app/layout.tsx` and update the metadata for SEO.

---

## Project Structure

```
nebula-os/
├── app/                  Pages (Next.js 15 App Router)
├── components/
│   ├── layout/           Navbar, Footer
│   ├── sections/         Full page sections
│   ├── shared/           Reusable parts
│   └── ui/               Atomic primitives
├── lib/
│   ├── content.ts        All site copy (edit this first)
│   ├── motion.ts         Framer Motion variants
│   └── utils.ts          Helper functions
├── public/               Static assets
├── styles/               (reserved for additional CSS)
├── tailwind.config.ts    Design tokens
└── DOCUMENTATION.md      Detailed customization guide
```

---

## Deployment

This template is optimized for Vercel.

### Deploy to Vercel (recommended)

```bash
# 1. Push your code to GitHub
# 2. Import the repo at vercel.com/new
# 3. Click Deploy
```

That's it.

### Deploy elsewhere

Run `npm run build` and serve the `.next` folder. The template works on any Next.js-compatible host (Netlify, Cloudflare Pages, AWS Amplify, self-hosted, etc.).

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 15 | Framework |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Component animations |
| GSAP | Advanced scroll animations |
| Lenis | Smooth scroll |
| React Three Fiber | 3D rendering |
| Lucide React | Icons |

---

## Browser Support

- Chrome / Edge: latest 2 versions
- Safari: latest 2 versions
- Firefox: latest 2 versions
- iOS Safari and Chrome Android

---

## License

This template comes with a commercial use license. You can:

- Use it for unlimited personal projects
- Use it for unlimited client projects
- Modify the code however you want

You cannot:

- Resell the template as is or with minor modifications
- Redistribute the template files

See `LICENSE.md` for full terms.

---

## Support

- Documentation: `DOCUMENTATION.md`
- Email: support@nebula-os.com
- Updates: Check Gumroad for new versions

---

## Credits

Built by a designer who has shipped sites for funded startups.
Inspired by the visual language of Linear, Vercel, and Anthropic.

Enjoy.
