# Bikranta Dutta — Content Repurposing Portfolio

Personal portfolio website for **Bikranta Dutta**, Content Repurposing Specialist based in Kolkata, India.

## Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Animation & 3D:** Framer Motion + Three.js (`AmbientSceneCanvas`)
- **Icons:** Lucide React

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Managing Portfolio Assets

All portfolio assets live in `public/portfolio/`:

- `public/portfolio/posts/` — Social media post & carousel artwork
- `public/portfolio/videos/` — Vertical 9:16 video edits (H.264 / AAC MP4)
- `public/portfolio/thumbnails/` — Matching 9:16 custom video thumbnails

Update or add entries in `src/data/portfolio.ts` along with your social profile links in `SOCIAL_LINKS`.
