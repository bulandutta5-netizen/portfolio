# Portfolio Asset Management

This folder contains the actual portfolio assets rendered by the website.

## Folder Structure

- `posts/` — Social media post & carousel images (`.jpg`, `.png`, `.webp`)
- `videos/` — Vertical 9:16 video edits (`.mp4`, H.264 + AAC recommended)
- `thumbnails/` — Vertical 9:16 custom preview thumbnails matching each video

## How to Replace or Add Samples

1. Drop your new image into `public/portfolio/posts/` or your new video + thumbnail into `public/portfolio/videos/` and `public/portfolio/thumbnails/`.
2. Open `src/data/portfolio.ts`.
3. Update an existing object's `imageSrc`, `videoSrc`, or `thumbnailSrc`, or append a new item to `SOCIAL_POSTS` or `VIDEO_EDITS`.
4. If an asset file is moved or missing, the portfolio automatically renders a clearly labeled missing-asset placeholder showing the exact expected file path.
