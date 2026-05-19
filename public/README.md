# Public Folder

Drop your static assets here.

## Recommended structure

```
public/
├── favicon.ico                Your site favicon
├── images/
│   ├── og/
│   │   └── og-default.jpg     1200x630 social sharing card
│   ├── testimonials/          Customer headshots
│   ├── team/                  Team photos
│   └── blog/                  Article cover images
└── icons/                     Custom SVG icons
```

## Notes

- Use WebP or AVIF for raster images when possible (Next.js handles conversion automatically through next/image)
- Keep images under 300KB for fast loading
- Use SVG for logos and icons whenever possible
- Set explicit width and height on images for layout stability

## Open Graph Image

The Open Graph image at `images/og/og-default.jpg` is used for social media sharing previews. Replace with your own 1200x630 image. Tools like https://og-playground.vercel.app help you generate these.
