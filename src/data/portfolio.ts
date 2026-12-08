/**
 * Central Portfolio Content & Asset Registry
 * ------------------------------------------------------------
 * To add or replace a portfolio item later:
 * 1. Drop your image into `public/portfolio/posts/`
 *    or your video + thumbnail into `public/portfolio/videos/` & `public/portfolio/thumbnails/`.
 * 2. Update the corresponding entry below (or append a new object).
 * 3. Missing files automatically display a labeled fallback card
 *    indicating the exact missing asset path.
 */

export interface SocialPostItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  platforms: string[];
  formatLabel: string;
  aspectClass: "square" | "portrait";
  width: number;
  height: number;
  imageSrc: string;
  sampleBadge: string;
  sourceConcept: string;
  deliverableNotes: string[];
}

export interface VideoEditItem {
  id: string;
  index: string;
  title: string;
  hookBanner: string;
  description: string;
  platforms: string[];
  duration: string;
  sourceSegment: string;
  sourceShow: string;
  aspectRatio: "9:16";
  videoSrc: string;
  thumbnailSrc: string;
  sampleBadge: string;
  editingHighlights: string[];
  openingTranscript: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  iconName: "linkedin" | "layers" | "film" | "compass";
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  outputLabel: string;
  iconName: "scan" | "sparkles" | "shuffle" | "penTool" | "sliders" | "send";
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
  iconName: "target" | "feather" | "eye" | "layout" | "repeat" | "globe";
}

export interface SocialLinkPlaceholder {
  id: string;
  label: string;
  handle: string;
  /**
   * Replace `null` with your real profile URL (e.g. "https://linkedin.com/in/your-handle")
   * when ready to link directly.
   */
  url: string | null;
  note: string;
}

export const SITE_CONFIG = {
  name: "Bikranta Dutta",
  monogram: "BD.",
  title: "Content Repurposing Specialist",
  email: "bulandutta5@gmail.com",
  location: "Kolkata, India",
  availability: "Available for Remote Collaboration — India & Global",
  mailtoHref:
    "mailto:bulandutta5@gmail.com?subject=Content%20Repurposing%20Inquiry%20%E2%80%94%20Portfolio",
} as const;

export const ABOUT_CAPABILITIES = [
  "Content Strategy",
  "Content Research",
  "Social Media Writing",
  "Carousel Design",
  "Short-Form Video Editing",
  "Multi-Platform Content Adaptation",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "LinkedIn Content",
    tagline: "Authority & clarity in the feed",
    description:
      "Turn podcast insights, founder notes, and long-form videos into structured LinkedIn posts built for clarity and conversation.",
    deliverables: [
      "Thought leadership posts",
      "Educational posts",
      "Personal storytelling",
      "Industry insights",
    ],
    iconName: "linkedin",
  },
  {
    number: "02",
    title: "Instagram Carousels",
    tagline: "Swipeable visual storytelling",
    description:
      "Distill dense ideas into clean, high-contrast slide sequences that guide readers from the first hook to a clear final takeaway.",
    deliverables: [
      "Educational carousels",
      "Storytelling slides",
      "Visual content design",
      "Engaging CTAs",
    ],
    iconName: "layers",
  },
  {
    number: "03",
    title: "Short-Form Video",
    tagline: "Retention-focused 9:16 vertical cuts",
    description:
      "Extract high-signal moments from podcasts and interviews, formatted for vertical feeds with punchy pacing and readable subtitles.",
    deliverables: [
      "Instagram Reels",
      "YouTube Shorts",
      "Captions and subtitles",
      "Video hooks and editing",
    ],
    iconName: "film",
  },
  {
    number: "04",
    title: "Content Strategy",
    tagline: "One core asset, structured output",
    description:
      "Map out how each long-form recording breaks down into platform-native angles so nothing valuable gets left on the cutting room floor.",
    deliverables: [
      "Content research",
      "Topic extraction",
      "Content planning",
      "Multi-platform distribution",
    ],
    iconName: "compass",
  },
];

/**
 * CATEGORY A: SOCIAL MEDIA POSTS (4 actual uploaded samples)
 */
export const SOCIAL_POSTS: SocialPostItem[] = [
  {
    id: "post-01-daily-habits",
    index: "01",
    title: "5 Daily Habits That Make You More Productive",
    subtitle: "8-Slide Minimalist Carousel System",
    description:
      "A complete 8-slide educational carousel framework transforming evergreen productivity principles into clean visual blocks, numbered takeaways, and a recap checklist.",
    platforms: ["Instagram Carousel", "LinkedIn Document"],
    formatLabel: "8-Slide Carousel Overview (1:1)",
    aspectClass: "square",
    width: 1024,
    height: 1024,
    imageSrc: "/portfolio/posts/post-01-daily-habits-carousel.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    sourceConcept: "Long-form productivity notes -> 8-slide swipeable breakdown",
    deliverableNotes: [
      "Cohesive monochrome visual hierarchy across all 8 slides",
      "Scannable bullet callout boxes paired with custom focal objects",
      "Structured Slide 7 checklist recap and Slide 8 follow CTA",
    ],
  },
  {
    id: "post-02-zero-to-1m-hook",
    index: "02",
    title: "How to Go From $0 to $1M in 6 Months — Cover Slide",
    subtitle: "Podcast-to-Carousel Visual Hook (Slide 1/8)",
    description:
      "Opening carousel cover repurposed from a podcast interview segment — pairing bold numeric contrast in electric blue with minimal 3D growth-chart framing.",
    platforms: ["Instagram", "LinkedIn"],
    formatLabel: "Slide 1/8 Hook Cover (4:5)",
    aspectClass: "portrait",
    width: 818,
    height: 1024,
    imageSrc: "/portfolio/posts/post-02-zero-to-1m-hook.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    sourceConcept: "Jack Neel Podcast × Brez (47:50–48:49) -> Carousel Hook",
    deliverableNotes: [
      "High-contrast electric-blue dollar metric accent for instant scroll-stop",
      "Clear attribution eyebrow linking back to the long-form episode",
      "Swipe affordance positioned cleanly in the lower visual safe zone",
    ],
  },
  {
    id: "post-03-execution-recap",
    index: "03",
    title: "5-Step Execution Framework — Quick Recap",
    subtitle: "Podcast-to-Carousel Summary Slide (Slide 7/8)",
    description:
      "Action-oriented summary slide condensing a 58-second spoken blueprint into five concrete steps and a punchy pill anchor built to encourage saves.",
    platforms: ["LinkedIn", "Instagram Carousel"],
    formatLabel: "Slide 7/8 Recap Card (4:5)",
    aspectClass: "portrait",
    width: 818,
    height: 1024,
    imageSrc: "/portfolio/posts/post-03-execution-recap.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    sourceConcept: "Jack Neel Podcast × Brez -> Saveable Checklist Framework",
    deliverableNotes: [
      "Distilled spoken monologue into 5 concise, parallel action rows",
      "High-contrast white takeaway pill highlighting core premise",
      "Save prompt positioned for repeat reference behavior",
    ],
  },
  {
    id: "post-04-stop-waiting-cta",
    index: "04",
    title: "Stop Waiting. Start Dialing. — Closing CTA",
    subtitle: "Podcast-to-Carousel Conversion Slide (Slide 8/8)",
    description:
      "Editorial closing slide engineered to bridge short-form carousel readers back to the full long-form podcast episode with strong visual contrast.",
    platforms: ["Instagram", "LinkedIn"],
    formatLabel: "Slide 8/8 Closing CTA (4:5)",
    aspectClass: "portrait",
    width: 818,
    height: 1024,
    imageSrc: "/portfolio/posts/post-04-stop-waiting-cta.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    sourceConcept: "Jack Neel Podcast × Brez -> Episode Traffic Driver",
    deliverableNotes: [
      "Hand-drawn underline emphasis anchoring the two-line directive",
      "Monochrome mountain composition creating editorial breathing room",
      "Explicit cross-platform cue back to the full podcast breakdown",
    ],
  },
];

/**
 * CATEGORY B: VIDEO EDITING (4 actual vertical shorts from D:\JackNeel_Brez_Shorts)
 */
export const VIDEO_EDITS: VideoEditItem[] = [
  {
    id: "video-01-meme-coins",
    index: "01",
    title: "How He Lost $400,000 on Meme Coins",
    hookBanner: "HOW HE LOST $400,000 ON MEME COINS",
    description:
      "Tight 42-second narrative cut from a 60+ minute podcast interview — framed with an immediate hook banner, crisp speaker crop, and dynamic word-by-word captions.",
    platforms: ["YouTube Shorts", "Instagram Reels"],
    duration: "0:42",
    sourceSegment: "60:47 – 61:30",
    sourceShow: "Jack Neel Podcast × Brez",
    aspectRatio: "9:16",
    videoSrc: "/portfolio/videos/short-01-lost-400k-meme-coins.mp4",
    thumbnailSrc: "/portfolio/thumbnails/short-01-thumb.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    editingHighlights: [
      "1080×1920 vertical reframe keeping subject centered",
      "Top hook banner framing the $400K stakes in second 0",
      "High-contrast yellow/white active captioning for silent autoplay",
    ],
    openingTranscript:
      "[JACK] Bitcoin or meme coins? [BREZ] Meme coins. [JACK] How much money have you made with meme coins this year?",
  },
  {
    id: "video-02-zero-to-1m",
    index: "02",
    title: "$0 to $1 Million in 6 Months",
    hookBanner: "$0 TO $1 MILLION IN 6 MONTHS",
    description:
      "Structured 58-second tactical breakdown extracted from a multi-topic interview — paired directly with the matching Carousel sample to demonstrate multi-format repurposing.",
    platforms: ["YouTube Shorts", "Instagram Reels"],
    duration: "0:58",
    sourceSegment: "47:50 – 48:49",
    sourceShow: "Jack Neel Podcast × Brez",
    aspectRatio: "9:16",
    videoSrc: "/portfolio/videos/short-02-zero-to-1m-6-months.mp4",
    thumbnailSrc: "/portfolio/thumbnails/short-02-thumb.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    editingHighlights: [
      "Preserves clear Step 1 → Step 2 → Step 3 narrative flow",
      "Direct companion cut to the $0 to $1M carousel sample",
      "Paced 60fps vertical delivery with legible safe-zone subtitles",
    ],
    openingTranscript:
      "[JACK] If you had to go from zero to a million dollars in six months, how would you do it? [BREZ] Step one. I would pick any sort of skill set...",
  },
  {
    id: "video-03-clipping-strategy",
    index: "03",
    title: "Why He Pays Clippers $50,000/Month",
    hookBanner: "WHY HE PAYS CLIPPERS $50,000/MONTH",
    description:
      "51-second industry insight cut exploring short-form distribution vs. long-form depth — balanced framing across wide studio angle and tight dialogue pacing.",
    platforms: ["YouTube Shorts", "Instagram Reels"],
    duration: "0:51",
    sourceSegment: "15:14 – 16:05",
    sourceShow: "Jack Neel Podcast × Brez",
    aspectRatio: "9:16",
    videoSrc: "/portfolio/videos/short-03-50k-clipping-strategy.mp4",
    thumbnailSrc: "/portfolio/thumbnails/short-03-thumb.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    editingHighlights: [
      "Curated topic relevant to creator economy & distribution strategy",
      "Natural breath-trimming while preserving authentic delivery",
      "Clean bold subtitle hierarchy positioned above platform UI zones",
    ],
    openingTranscript:
      "[JACK] Was clipping a big part of that, you think? [BREZ] Clipping wasn't implemented until two years ago...",
  },
  {
    id: "video-04-own-fault",
    index: "04",
    title: "Is It Your Fault If You're Poor?",
    hookBanner: "IS IT YOUR FAULT IF YOU'RE POOR?",
    description:
      "50-second debate-driven clip built around a polarizing hook question — structured to spark thoughtful comments while retaining full conversational context.",
    platforms: ["YouTube Shorts", "Instagram Reels"],
    duration: "0:50",
    sourceSegment: "69:01 – 69:52",
    sourceShow: "Jack Neel Podcast × Brez",
    aspectRatio: "9:16",
    videoSrc: "/portfolio/videos/short-04-own-fault-poor.mp4",
    thumbnailSrc: "/portfolio/thumbnails/short-04-thumb.jpg",
    sampleBadge: "Self-Initiated Sample Project",
    editingHighlights: [
      "Question-led hook headline driving immediate viewer curiosity",
      "Tight back-and-forth pacing from prompt to mindset reframing",
      "Consistent typography and visual cadence matching the series",
    ],
    openingTranscript:
      "[JACK] In your nine to five video, a lot of the people you were debating with were implying... do you think it's your own fault if you're poor?",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Analyze",
    description: "Understand the original content.",
    outputLabel: "Context & audience angle",
    iconName: "scan",
  },
  {
    step: "02",
    title: "Extract",
    description: "Identify important ideas and insights.",
    outputLabel: "Core hooks & timestamps",
    iconName: "sparkles",
  },
  {
    step: "03",
    title: "Repurpose",
    description: "Adapt content for different platforms.",
    outputLabel: "Format & channel mapping",
    iconName: "shuffle",
  },
  {
    step: "04",
    title: "Create",
    description: "Write, design and edit.",
    outputLabel: "Posts, carousels & 9:16 cuts",
    iconName: "penTool",
  },
  {
    step: "05",
    title: "Optimize",
    description: "Improve hooks, captions and presentation.",
    outputLabel: "Clarity & retention polish",
    iconName: "sliders",
  },
  {
    step: "06",
    title: "Deliver",
    description: "Provide platform-ready content.",
    outputLabel: "Organized export bundle",
    iconName: "send",
  },
];

export const WHY_WORK_WITH_ME: StrengthItem[] = [
  {
    id: "platform-specific",
    title: "Platform-Specific Content",
    description:
      "Every piece is shaped around how people actually read LinkedIn feeds, swipe Instagram carousels, and watch vertical video — never one-size-fits-all copy-pasting.",
    iconName: "target",
  },
  {
    id: "creative-storytelling",
    title: "Creative Storytelling",
    description:
      "Long recordings often bury the strongest insight twenty minutes in. I structure hooks, transitions, and payoffs so the core story lands quickly.",
    iconName: "feather",
  },
  {
    id: "attention-to-detail",
    title: "Attention to Detail",
    description:
      "From safe-zone caption margins and clean typography hierarchy to pacing cuts cleanly around natural breaths, small visual details build credibility.",
    iconName: "eye",
  },
  {
    id: "visual-communication",
    title: "Visual Communication",
    description:
      "Complex ideas become scannable checklists, structured frameworks, and crisp vertical edits that feel cohesive with your brand identity.",
    iconName: "layout",
  },
  {
    id: "consistent-workflow",
    title: "Consistent Workflow",
    description:
      "A clear, repeatable six-step process from raw source review to organized, platform-ready files — keeping revisions straightforward and predictable.",
    iconName: "repeat",
  },
  {
    id: "remote-collaboration",
    title: "Remote Collaboration",
    description:
      "Based in Kolkata, India and built for async remote workflows with creators, founders, and teams across Indian and international time zones.",
    iconName: "globe",
  },
];

/**
 * Editable Social Links
 * Set `url` to your actual profile URL whenever ready.
 */
export const SOCIAL_LINKS: SocialLinkPlaceholder[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Add LinkedIn URL",
    url: null,
    note: "Editable placeholder in src/data/portfolio.ts",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "Add Instagram URL",
    url: null,
    note: "Editable placeholder in src/data/portfolio.ts",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "Add YouTube URL",
    url: null,
    note: "Editable placeholder in src/data/portfolio.ts",
  },
];
