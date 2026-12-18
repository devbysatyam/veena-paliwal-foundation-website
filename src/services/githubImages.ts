import {
  GALLERY,
  IMAGES,
  INTRO_SLIDES,
  PROGRAMS,
  TESTIMONIALS,
  type Program,
  type Slide,
} from "../data/content";

export interface GalleryItem {
  src: string;
  tag: string;
  title: string;
  mediaType?: "image" | "video";
}

export interface VideoItem {
  src: string;
  tag: string;
  title: string;
}

export interface SlideWithMedia extends Slide {
  mediaType?: "image" | "video";
}

export interface ProgramWithMedia extends Program {
  videos: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface SiteSlots {
  homeAboutMain: string;
  homeAboutSecondary: string;
  aboutHero: string;
  aboutLeft: string;
  aboutRight: string;
  programsHero: string;
  galleryHero: string;
  contactHero: string;
  contactRegion: string;
  paymentQr: string;
}

export interface SiteMedia {
  images: typeof IMAGES;
  slots: SiteSlots;
  slides: SlideWithMedia[];
  programs: ProgramWithMedia[];
  gallery: GalleryItem[];
  videos: VideoItem[];
  testimonials: TestimonialItem[];
  uploadedCount: number;
}

interface GitHubTreeEntry {
  path: string;
  type: "blob" | "tree";
}

interface GitHubContentEntry {
  name: string;
  path: string;
  type: "file" | "dir";
}

const DEFAULT_REPO = "jainshubhi527-sudo/veena-paliwal-foundation-website";
const DEFAULT_BRANCH = "main";
const DEFAULT_IMAGES_DIR = "images";
const DEFAULT_VIDEOS_DIR = "videos";
const IMAGE_EXT_RE = /\.(jpg|jpeg|png|webp|gif|avif)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogv)$/i;
const MEDIA_EXT_RE = /\.(jpg|jpeg|png|webp|gif|avif|mp4|webm|mov|m4v|ogv)$/i;
const CACHE_KEY = "vpf_github_media_v2";
const FRESH_MS = 15_000;

const GALLERY_TAGS: Record<string, string> = {
  education: "Education",
  health: "Health",
  environment: "Environment",
  livelihood: "Livelihood",
  livelihoods: "Livelihood",
  community: "Community",
  legal: "Legal Aid",
  legalaid: "Legal Aid",
  "legal-aid": "Legal Aid",
  "legal aid": "Legal Aid",
};

const PROGRAM_IDS = ["health", "environment", "education", "legal", "livelihood"] as const;

export function getGitHubConfig() {
  const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  return {
    repo: env?.VITE_GITHUB_REPO?.trim() || DEFAULT_REPO,
    branch: env?.VITE_GITHUB_BRANCH?.trim() || DEFAULT_BRANCH,
    imagesDir: env?.VITE_GITHUB_IMAGES_DIR?.trim() || DEFAULT_IMAGES_DIR,
    videosDir: env?.VITE_GITHUB_VIDEOS_DIR?.trim() || DEFAULT_VIDEOS_DIR,
  };
}

export function buildRawGitHubUrl(repo: string, branch: string, filePath: string): string {
  const encoded = filePath
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  return `https://raw.githubusercontent.com/${repo}/${branch}/${encoded}`;
}

const CATEGORY_IMAGE_TITLES: Record<string, string[]> = {
  Education: [
    "Classroom & Learning Support",
    "Student Empowerment Drive",
    "Education & Skill Development",
  ],
  Health: [
    "Community Health & Wellness",
    "Preventive Health Outreach",
    "Community Care Initiative",
  ],
  Environment: [
    "Environmental Sustainability",
    "Green Neighbourhood Initiative",
    "Clean & Green Community Drive",
  ],
  Livelihood: [
    "Livelihoods & Microfinance",
    "Skill & Self-Reliance Drive",
    "Community Care & Empowerment",
  ],
  "Legal Aid": [
    "Legal Aid & Advocacy",
    "Rights & Welfare Awareness",
    "Community Legal Guidance",
  ],
  Community: [
    "Community Seva & Outreach",
    "Together for a Better Tomorrow",
    "Grassroots Community Care",
  ],
};

const CATEGORY_VIDEO_TITLES: Record<string, string[]> = {
  Education: ["Education & Learning in Action", "Classroom & Skill Highlights"],
  Health: ["Health & Wellness in Action", "Community Care Highlights"],
  Environment: ["Environmental Sustainability in Action", "Green Drive Highlights"],
  Livelihood: ["Livelihoods & Care in Action", "Community Empowerment Highlights"],
  "Legal Aid": ["Legal Aid & Awareness in Action", "Community Guidance Highlights"],
  Community: ["Community Seva in Action", "Field Moments Highlights"],
};

function getMediaDisplayTitle(
  tag: string,
  mediaType: "image" | "video",
  counts: Map<string, number>,
): string {
  const key = `${mediaType}:${tag}`;
  const idx = counts.get(key) ?? 0;
  counts.set(key, idx + 1);
  const pool =
    mediaType === "video"
      ? CATEGORY_VIDEO_TITLES[tag] || CATEGORY_VIDEO_TITLES.Community
      : CATEGORY_IMAGE_TITLES[tag] || CATEGORY_IMAGE_TITLES.Community;
  return pool[idx % pool.length];
}

function getStem(filename: string): string {
  return filename.replace(/\.[^.]+$/, "").toLowerCase().trim();
}

function normalizeGalleryTag(folderName: string): string | null {
  const key = folderName.toLowerCase().trim();
  if (GALLERY_TAGS[key]) return GALLERY_TAGS[key];
  const compact = key.replace(/[-_\s]+/g, "");
  return GALLERY_TAGS[compact] || null;
}

function isBannerName(stem: string): boolean {
  return stem === "banner" || stem === "hero" || stem === "cover";
}

function naturalSort(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

function buildSiteMediaFromImages(images: typeof IMAGES): SiteMedia {
  const reverseKey = new Map<string, keyof typeof IMAGES>();
  for (const key of Object.keys(IMAGES) as (keyof typeof IMAGES)[]) {
    if (IMAGES[key]) {
      reverseKey.set(IMAGES[key], key);
    }
  }
  const mapUrl = (defaultUrl: string) => {
    if (!defaultUrl) return "";
    const key = reverseKey.get(defaultUrl);
    return key ? images[key] : defaultUrl;
  };

  return {
    images,
    slots: {
      homeAboutMain: images.childrenWalk,
      homeAboutSecondary: images.womenCelebration,
      aboutHero: images.mistyMorning,
      aboutLeft: images.ruralSchool,
      aboutRight: images.handsStack,
      programsHero: images.plantGroup,
      galleryHero: images.heroChildren,
      contactHero: images.handsUnity,
      contactRegion: images.mistyMorning,
      paymentQr: "",
    },
    slides: INTRO_SLIDES.map((s) => ({ ...s, image: mapUrl(s.image), mediaType: "image" })),
    programs: PROGRAMS.map((p) => ({
      ...p,
      image: mapUrl(p.image),
      gallery: p.gallery.map(mapUrl).filter(Boolean),
      videos: [],
    })),
    gallery: GALLERY.map((g) => ({ ...g, src: mapUrl(g.src), mediaType: "image" })),
    videos: [],
    testimonials: TESTIMONIALS.map((t) => ({ ...t, image: mapUrl(t.image) })),
    uploadedCount: 0,
  };
}

export function getDefaultSiteMedia(): SiteMedia {
  return buildSiteMediaFromImages({ ...IMAGES });
}

export function resolveSiteMediaFromPaths(
  paths: string[],
  repo = DEFAULT_REPO,
  branch = DEFAULT_BRANCH,
  imagesDir = DEFAULT_IMAGES_DIR,
  videosDir = DEFAULT_VIDEOS_DIR,
): SiteMedia {
  const imgPrefix = `${imagesDir.replace(/^\/+|\/+$/g, "")}/`;
  const vidPrefix = `${videosDir.replace(/^\/+|\/+$/g, "")}/`;

  const mediaPaths = paths
    .filter((p) => (p.startsWith(imgPrefix) || p.startsWith(vidPrefix)) && MEDIA_EXT_RE.test(p))
    .sort(naturalSort);

  if (mediaPaths.length === 0) {
    return getDefaultSiteMedia();
  }

  // First pass: allow exact IMAGES.* keys for root images (e.g. images/heroChildren.jpg)
  const images = { ...IMAGES };
  const imageKeyLookup = new Map<string, keyof typeof IMAGES>();
  for (const key of Object.keys(IMAGES) as (keyof typeof IMAGES)[]) {
    imageKeyLookup.set(key.toLowerCase(), key);
  }

  for (const fullPath of mediaPaths) {
    if (!fullPath.startsWith(imgPrefix) || !IMAGE_EXT_RE.test(fullPath)) continue;
    const rel = fullPath.slice(imgPrefix.length);
    if (rel.includes("/")) continue;
    const stem = getStem(rel);
    const directKey = imageKeyLookup.get(stem) || imageKeyLookup.get(stem.replace(/[-_]/g, ""));
    if (directKey) {
      images[directKey] = buildRawGitHubUrl(repo, branch, fullPath);
    }
  }

  const base = buildSiteMediaFromImages(images);
  const slots = { ...base.slots };
  const slides: SlideWithMedia[] = base.slides.map((s) => ({ ...s }));
  const testimonials = base.testimonials.map((t) => ({ ...t }));
  const programBuckets: Record<string, string[]> = {
    health: [],
    environment: [],
    education: [],
    legal: [],
    livelihood: [],
  };
  const programVideoBuckets: Record<string, string[]> = {
    health: [],
    environment: [],
    education: [],
    legal: [],
    livelihood: [],
  };
  const heroFolder: { url: string; mediaType: "image" | "video" }[] = [];
  const homeAboutFolder: string[] = [];
  const aboutFolder: string[] = [];
  const testimonialsFolder: string[] = [];
  const contactFolder: string[] = [];
  const uploadedGallery: GalleryItem[] = [];
  const uploadedVideos: VideoItem[] = [];
  const mediaTitleCounts = new Map<string, number>();

  for (const fullPath of mediaPaths) {
    const isVideo = VIDEO_EXT_RE.test(fullPath);
    const isFromVideosDir = fullPath.startsWith(vidPrefix);
    const rel = fullPath.slice(isFromVideosDir ? vidPrefix.length : imgPrefix.length);
    const parts = rel.split("/").filter(Boolean);
    if (parts.length === 0) continue;

    const url = buildRawGitHubUrl(repo, branch, fullPath);
    const filename = parts[parts.length - 1];
    const stem = getStem(filename);

    // Handle videos (whether uploaded in videos/ or images/)
    if (isVideo) {
      let tag = "Community";

      if (parts.length >= 2) {
        const topFolder = parts[0].toLowerCase();
        if (topFolder === "hero" || topFolder === "slides") {
          heroFolder.push({ url, mediaType: "video" });
        } else if (topFolder === "programs" || topFolder === "program") {
          const subFolder = parts.length >= 3 ? parts[1].toLowerCase() : "";
          const matchedProgram = PROGRAM_IDS.find((id) => subFolder === id || stem.startsWith(id));
          if (matchedProgram) {
            programVideoBuckets[matchedProgram].push(url);
            tag = GALLERY_TAGS[matchedProgram] || "Community";
          }
        } else if (topFolder === "gallery") {
          const subTag = parts.length >= 3 ? normalizeGalleryTag(parts[1]) : null;
          if (subTag) tag = subTag;
        } else {
          tag = normalizeGalleryTag(parts[0]) || "Community";
        }
      } else {
        const slideMatch = stem.match(/^(?:hero|slide)[-_]?([1-4])$/);
        if (slideMatch) {
          const idx = Number(slideMatch[1]) - 1;
          slides[idx].image = url;
          slides[idx].mediaType = "video";
        } else {
          for (const id of PROGRAM_IDS) {
            if (stem === `program-${id}` || stem.startsWith(`program-${id}-`) || stem === id) {
              programVideoBuckets[id].push(url);
              tag = GALLERY_TAGS[id] || "Community";
              break;
            }
          }
        }
      }

      const title = getMediaDisplayTitle(tag, "video", mediaTitleCounts);
      uploadedVideos.push({ src: url, tag, title });
      uploadedGallery.push({ src: url, tag, title, mediaType: "video" });
      continue;
    }

    // Handle images in subfolders: images/<section>/...
    if (parts.length >= 2) {
      const topFolder = parts[0].toLowerCase();

      if (topFolder === "hero" || topFolder === "slides") {
        heroFolder.push({ url, mediaType: "image" });
        continue;
      }
      if (topFolder === "home-about" || topFolder === "home_about" || topFolder === "story") {
        homeAboutFolder.push(url);
        continue;
      }
      if (topFolder === "about") {
        if (isBannerName(stem)) {
          slots.aboutHero = url;
        } else {
          aboutFolder.push(url);
        }
        continue;
      }
      if (topFolder === "testimonials" || topFolder === "testimonial") {
        testimonialsFolder.push(url);
        continue;
      }
      if (topFolder === "payment" || topFolder === "donate" || topFolder === "qr") {
        if (!slots.paymentQr || stem.includes("qr")) {
          slots.paymentQr = url;
        }
        continue;
      }
      if (topFolder === "contact") {
        if (isBannerName(stem)) {
          slots.contactHero = url;
        } else {
          contactFolder.push(url);
        }
        continue;
      }
      if (topFolder === "programs" || topFolder === "program") {
        if (parts.length === 2 && isBannerName(stem)) {
          slots.programsHero = url;
          continue;
        }
        const subFolder = parts.length >= 3 ? parts[1].toLowerCase() : "";
        const matchedProgram = PROGRAM_IDS.find((id) => subFolder === id || stem.startsWith(id));
        if (matchedProgram) {
          programBuckets[matchedProgram].push(url);
          continue;
        }
      }
      if (topFolder === "gallery") {
        if (parts.length === 2 && isBannerName(stem)) {
          slots.galleryHero = url;
          continue;
        }
        const subTag = parts.length >= 3 ? normalizeGalleryTag(parts[1]) : null;
        const tag = subTag || "Community";
        uploadedGallery.push({
          src: url,
          tag,
          title: getMediaDisplayTitle(tag, "image", mediaTitleCounts),
          mediaType: "image",
        });
        continue;
      }

      const directTag = normalizeGalleryTag(parts[0]);
      const tag = directTag || "Community";
      uploadedGallery.push({
        src: url,
        tag,
        title: getMediaDisplayTitle(tag, "image", mediaTitleCounts),
        mediaType: "image",
      });
      continue;
    }

    // Root-level named image files directly in images/<name>.<ext>
    let matched = Boolean(imageKeyLookup.get(stem) || imageKeyLookup.get(stem.replace(/[-_]/g, "")));

    const slideMatch = stem.match(/^(?:hero|slide)[-_]?([1-4])$/);
    if (slideMatch) {
      slides[Number(slideMatch[1]) - 1].image = url;
      slides[Number(slideMatch[1]) - 1].mediaType = "image";
      matched = true;
    } else if (stem === "hero") {
      slides[0].image = url;
      slides[0].mediaType = "image";
      matched = true;
    } else if (stem === "home-about-1" || stem === "home-about") {
      slots.homeAboutMain = url;
      matched = true;
    } else if (stem === "home-about-2") {
      slots.homeAboutSecondary = url;
      matched = true;
    } else if (stem === "about-hero" || stem === "about-banner") {
      slots.aboutHero = url;
      matched = true;
    } else if (stem === "about-1") {
      slots.aboutLeft = url;
      matched = true;
    } else if (stem === "payment-qr" || stem === "donate-qr" || stem === "upi-qr") {
      slots.paymentQr = url;
      matched = true;
    } else if (stem === "about-2") {
      slots.aboutRight = url;
      matched = true;
    } else if (stem === "programs-hero" || stem === "programs-banner") {
      slots.programsHero = url;
      matched = true;
    } else if (stem === "gallery-hero" || stem === "gallery-banner") {
      slots.galleryHero = url;
      matched = true;
    } else if (stem === "contact-hero" || stem === "contact-banner") {
      slots.contactHero = url;
      matched = true;
    } else if (stem === "contact-region" || stem === "contact-map") {
      slots.contactRegion = url;
      matched = true;
    } else {
      const testMatch = stem.match(/^testimonial[-_]?([1-3])$/);
      if (testMatch) {
        testimonials[Number(testMatch[1]) - 1].image = url;
        matched = true;
      } else {
        for (const id of PROGRAM_IDS) {
          if (stem === `program-${id}` || stem === `program-${id}-1` || stem === id) {
            programBuckets[id].unshift(url);
            matched = true;
            break;
          }
          if (stem.startsWith(`program-${id}-`)) {
            programBuckets[id].push(url);
            matched = true;
            break;
          }
        }
      }
    }

    if (!matched) {
      uploadedGallery.push({
        src: url,
        tag: "Community",
        title: getMediaDisplayTitle("Community", "image", mediaTitleCounts),
        mediaType: "image",
      });
    }
  }

  heroFolder.slice(0, slides.length).forEach((item, i) => {
    slides[i].image = item.url;
    slides[i].mediaType = item.mediaType;
  });
  if (homeAboutFolder[0]) slots.homeAboutMain = homeAboutFolder[0];
  if (homeAboutFolder[1]) slots.homeAboutSecondary = homeAboutFolder[1];
  if (aboutFolder[0]) slots.aboutLeft = aboutFolder[0];
  if (aboutFolder[1]) slots.aboutRight = aboutFolder[1];
  if (contactFolder[0]) slots.contactRegion = contactFolder[0];
  testimonialsFolder.slice(0, testimonials.length).forEach((url, i) => {
    testimonials[i].image = url;
  });

  const programs: ProgramWithMedia[] = base.programs.map((p) => {
    const bucket = programBuckets[p.id];
    const videos = programVideoBuckets[p.id];
    return {
      ...p,
      image: bucket.length > 0 ? bucket[0] : p.image,
      gallery: bucket.length > 0 ? bucket.slice(0, 3) : p.gallery,
      videos,
    };
  });

  return {
    images,
    slots,
    slides,
    programs,
    gallery: [...uploadedGallery, ...base.gallery],
    videos: uploadedVideos,
    testimonials,
    uploadedCount: mediaPaths.length,
  };
}

function readCachedPaths(): { paths: string[]; timestamp: number } | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { paths?: unknown; timestamp?: unknown };
    if (Array.isArray(parsed.paths) && typeof parsed.timestamp === "number") {
      return {
        paths: parsed.paths.filter((p): p is string => typeof p === "string"),
        timestamp: parsed.timestamp,
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCachedPaths(paths: string[]) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ paths, timestamp: Date.now() }));
  } catch {
    // ignore storage errors
  }
}

async function fetchFolderContentsFallback(
  repo: string,
  branch: string,
  dir: string,
): Promise<string[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/contents/${encodeURIComponent(dir)}?ref=${encodeURIComponent(branch)}`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) return [];
    const items = (await res.json()) as GitHubContentEntry[];
    if (!Array.isArray(items)) return [];
    return items
      .filter((item) => item.type === "file" && MEDIA_EXT_RE.test(item.name))
      .map((item) => item.path);
  } catch {
    return [];
  }
}

export async function fetchGitHubImagePaths(): Promise<string[]> {
  const { repo, branch, imagesDir, videosDir } = getGitHubConfig();
  const cached = readCachedPaths();
  if (cached && Date.now() - cached.timestamp < FRESH_MS) {
    return cached.paths;
  }

  try {
    const treeRes = await fetch(
      `https://api.github.com/repos/${repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`,
      { headers: { Accept: "application/vnd.github+json" } },
    );

    if (treeRes.ok) {
      const data = (await treeRes.json()) as { tree?: GitHubTreeEntry[] };
      if (Array.isArray(data.tree)) {
        const imgPrefix = `${imagesDir.replace(/^\/+|\/+$/g, "")}/`;
        const vidPrefix = `${videosDir.replace(/^\/+|\/+$/g, "")}/`;
        const paths = data.tree
          .filter(
            (entry) =>
              entry.type === "blob" &&
              (entry.path.startsWith(imgPrefix) || entry.path.startsWith(vidPrefix)) &&
              MEDIA_EXT_RE.test(entry.path),
          )
          .map((entry) => entry.path);
        writeCachedPaths(paths);
        return paths;
      }
    }

    const [imgItems, vidItems] = await Promise.all([
      fetchFolderContentsFallback(repo, branch, imagesDir),
      fetchFolderContentsFallback(repo, branch, videosDir),
    ]);
    const combined = [...imgItems, ...vidItems];
    if (combined.length > 0) {
      writeCachedPaths(combined);
      return combined;
    }
  } catch {
    // Network or rate-limit failure falls back to last cached paths below
  }

  return cached?.paths || [];
}

export async function loadGitHubSiteMedia(): Promise<SiteMedia> {
  const { repo, branch, imagesDir, videosDir } = getGitHubConfig();
  const paths = await fetchGitHubImagePaths();
  return resolveSiteMediaFromPaths(paths, repo, branch, imagesDir, videosDir);
}
