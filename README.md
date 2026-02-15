# Crystal Wood — Author Site

A static, professional website for Crystal Wood: ghostwriter, editor, audiobook narrator, and author web designer.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Static export (Netlify-ready)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Output goes to the `out/` folder for static deployment.

## Image Setup

Images are automatically copied from `crystal_author_site_images/` to `public/images/` when you run `npm run build` or `npm run copy-images`. Expected source files:

- `duskwalker_cover.jpeg`
- `hearts_of_the_fallen_cover.jpg`
- `hero_pic.jpg`
- `quest_cover_1.jpg` through `quest_cover_5.jpg`

Missing images show a text fallback and do not break the build.

## Netlify Deployment

1. Connect the repo to Netlify.
2. Build command: `npm run build`
3. Publish directory: `out`
4. Enable Netlify Forms for the contact form (form name: `contact`).

## Color Palette

- Phantom Violet: `#46434D`
- Blueberry: `#4B6CB7`
- Indigo: `#4B0082`
- Orchid: `#DA70D6`
- Steel Blue: `#4682B4`
