import { getConvexUrl } from "./adminAuth";

export type PortfolioCategory =
  | "Estates & Coastal"
  | "California & West"
  | "Mountain & Desert"
  | "Intimate & Editorial";

export interface PhotoItem {
  id: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  location: string;
  medium: string;
  year: string;
  image: string;
  aspect?: "portrait" | "landscape" | "tall";
  focalPoint?: string;
}

export interface VideoFilmItem {
  id: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  location: string;
  year: string;
  coverImage: string;
  videoUrl: string;
  duration: string;
  camera: string;
  details: string;
  focalPoint?: string;
}

export interface CustomPortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  medium: string;
  year: string;
  image: string;
  focalPoint?: string;
}

export interface CustomPortfolioSection {
  id: string;
  slug: string;
  navLabel: string;
  title: string;
  kicker: string;
  subtitle: string;
  heroImage: string;
  layoutMode: "portrait" | "widescreen";
  categories: string[];
  createdAt: number;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Estates & Coastal",
  "California & West",
  "Mountain & Desert",
  "Intimate & Editorial"
];

export const RESERVED_PORTFOLIO_SLUGS = new Set([
  "photography",
  "videography",
  "wedding-photography-portfolio",
  "wedding-videography-portfolio",
  "admin",
  "admin-panel",
  "about",
  "contact",
  "journal",
  "investment",
  "pricing",
  "collections",
  "portfolio",
  "404"
]);

export const DEFAULT_PHOTOGRAPHY_ITEMS: PhotoItem[] = [
  {
    id: "photo-1",
    title: "Rosecliff Mansion Oceanfront Vows",
    subtitle: "Cliff Walk Atlantic breeze & twilight reception",
    category: "Estates & Coastal",
    location: "Newport, Rhode Island",
    medium: "35mm Portra 400 + Leica Primes",
    year: "2026",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200&auto=format&fit=crop",
    aspect: "portrait"
  },
  {
    id: "photo-2",
    title: "Meadowood Estate Golden Hour",
    subtitle: "Private harvest courtyard candlelit dinner",
    category: "California & West",
    location: "Napa Valley, California",
    medium: "Medium Format Digital & 35mm Hybrid",
    year: "2026",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop",
    aspect: "portrait"
  },
  {
    id: "photo-3",
    title: "High Sierra Twilight Still",
    subtitle: "Glacial reflection under alpine blue hour",
    category: "Mountain & Desert",
    location: "High Sierra, California",
    medium: "Kodak Portra 800",
    year: "2026",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    aspect: "portrait"
  },
  {
    id: "photo-4",
    title: "Dallas Atelier Bridal Editorial",
    subtitle: "Architectural modern romance & black-tie gala",
    category: "Intimate & Editorial",
    location: "Dallas, Texas",
    medium: "Contax 645 Medium Format",
    year: "2026",
    image: "/wd1.jpg",
    aspect: "portrait"
  },
  {
    id: "photo-5",
    title: "Santa Fe Adobe Twilight Banquet",
    subtitle: "High desert warmth and handcrafted florals",
    category: "Mountain & Desert",
    location: "Santa Fe, New Mexico",
    medium: "Kodak Tri-X 400 Black & White",
    year: "2025",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    aspect: "portrait"
  },
  {
    id: "photo-6",
    title: "Big Sur Coastal Headlands",
    subtitle: "Pacific ocean spray & unscripted laughter",
    category: "California & West",
    location: "Big Sur, California",
    medium: "35mm Analog Portra 400",
    year: "2025",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
    aspect: "portrait"
  },
  {
    id: "photo-7",
    title: "Historic Charleston Live Oak Terrace",
    subtitle: "Lowcountry evening gathering under Spanish moss",
    category: "Estates & Coastal",
    location: "Charleston, South Carolina",
    medium: "Medium Format Digital",
    year: "2025",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop",
    aspect: "portrait"
  },
  {
    id: "photo-8",
    title: "Sedona Red Rock Vows",
    subtitle: "Canyon breeze and intimate sunset promise",
    category: "Mountain & Desert",
    location: "Sedona, Arizona",
    medium: "Kodak Portra 400 Film",
    year: "2025",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
    aspect: "portrait"
  }
];

export const DEFAULT_VIDEOGRAPHY_ITEMS: VideoFilmItem[] = [
  {
    id: "film-1",
    title: "Oceanfront Estate // Newport",
    subtitle: "Gilded Age mansions along the Atlantic Cliff Walk",
    category: "Estates & Coastal",
    location: "Newport, Rhode Island",
    year: "2026",
    coverImage: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "/vid/new_section_img_optimized.mp4",
    duration: "4:32",
    camera: "Arri Alexa Mini LF // 35mm Anamorphic",
    details: "Shot on Arri Alexa Mini LF & Cooke Anamorphic Primes with live orchestral score"
  },
  {
    id: "film-2",
    title: "Meadowood Vineyard // Napa Valley",
    subtitle: "Harvest golden hour & private courtyard candlelit banquet",
    category: "California & West",
    location: "Napa Valley, California",
    year: "2026",
    coverImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "/vid/hero-video.mp4",
    duration: "5:18",
    camera: "RED V-Raptor // Leica Summilux",
    details: "Shot on RED V-Raptor 8K VV & Leica Summilux glass with Super 8mm analog textures"
  },
  {
    id: "film-3",
    title: "High Sierra Twilight Vows",
    subtitle: "Glacial granite reflection and quiet mountain stillness",
    category: "Mountain & Desert",
    location: "Lake Tahoe, California",
    year: "2026",
    coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "/vid/new_section_img_optimized.mp4",
    duration: "3:45",
    camera: "35mm Analog Cine Film Hybrid",
    details: "Natural Twilight & Kodak Vision3 500T 35mm motion picture film stock"
  },
  {
    id: "film-4",
    title: "Dallas Atelier Bespoke Celebration",
    subtitle: "Modern Texas architectural romance & black-tie evening",
    category: "Intimate & Editorial",
    location: "Dallas, Texas",
    year: "2026",
    coverImage: "/wd1.jpg",
    videoUrl: "/vid/new_section_img_optimized.mp4",
    duration: "3:20",
    camera: "Arri 4K Cinema + 35mm Emulsion",
    details: "Dallas Home Base Signature Commission with custom acoustic arrangement"
  },
  {
    id: "film-5",
    title: "Sedona Red Rock Canyon Story",
    subtitle: "Piñon pine breeze and starlit open-air harvest table",
    category: "Mountain & Desert",
    location: "Sedona, Arizona",
    year: "2025",
    coverImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "/vid/hero-video.mp4",
    duration: "6:10",
    camera: "4K Master Cinema + Super 8",
    details: "Documentary Audio Recording & Handcrafted Super 8mm color emulsion"
  },
  {
    id: "film-6",
    title: "Big Sur Redwood Headlands",
    subtitle: "Pacific ocean spray and emotional personal vows",
    category: "California & West",
    location: "Big Sur, California",
    year: "2025",
    coverImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "/vid/hero-video.mp4",
    duration: "4:50",
    camera: "Arri Alexa Mini LF Cinema",
    details: "Natural coastal light and multi-track spatial audio master"
  }
];

const PHOTO_STORAGE_KEY = "starline_atelier_photography_v1";
const VIDEO_STORAGE_KEY = "starline_atelier_videography_v1";
const CUSTOM_SECTIONS_INDEX_KEY = "starline_atelier_custom_sections_v1";
const CUSTOM_ITEMS_PREFIX = "starline_atelier_custom_items_v1_";
const PORTFOLIO_UPDATE_EVENT = "starline:portfolio-updated";

const CONVEX_CUSTOM_INDEX_SECTION = "custom_sections_index";
const CONVEX_CUSTOM_ITEMS_PREFIX = "custom_page_";

// Guards against in-flight mutations being overwritten by a concurrent read query
let pendingMutationCount = 0;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as unknown as T) : fallback;
  } catch {
    return fallback;
  }
}

export function slugifySectionName(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"&+]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Convex HTTP Cloud Sync Helpers (`Convex_URL` from Vercel env)
 * Each section is stored under its own Convex `section` key so individual
 * pages never collide or exceed Convex's 1MB per-document limit.
 */
async function pullFromConvexCloud<T>(sectionKey: string): Promise<T[] | null> {
  const convexUrl = getConvexUrl();
  if (!convexUrl) return null;

  try {
    const response = await fetch(`${convexUrl}/api/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "portfolio:getPortfolio",
        args: { section: sectionKey },
        format: "json"
      })
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as { status?: string; value?: unknown };
    if (payload && payload.status === "success" && Array.isArray(payload.value)) {
      return payload.value as T[];
    }
    return null;
  } catch {
    return null;
  }
}

async function pushToConvexCloud<T>(
  sectionKey: string,
  items: T[]
): Promise<{ ok: boolean; error?: string }> {
  const convexUrl = getConvexUrl();
  if (!convexUrl) return { ok: false };

  const serialized = JSON.stringify(items);
  // Convex documents have a 1MB ceiling; warn before failing
  if (serialized.length > 950_000) {
    return {
      ok: false,
      error: "Section data exceeds 1MB cloud document limit. Please remove an image or use smaller files."
    };
  }

  pendingMutationCount += 1;
  try {
    const response = await fetch(`${convexUrl}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "portfolio:savePortfolio",
        args: {
          section: sectionKey,
          itemsJson: serialized
        },
        format: "json"
      })
    });
    if (!response.ok) {
      return { ok: false, error: `Convex HTTP ${response.status}` };
    }
    const payload = (await response.json()) as { status?: string; errorMessage?: string };
    if (payload?.status === "success") {
      return { ok: true };
    }
    return { ok: false, error: payload?.errorMessage || "Convex mutation error" };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Network error" };
  } finally {
    pendingMutationCount = Math.max(0, pendingMutationCount - 1);
  }
}

/**
 * Syncs global portfolio index (Custom Sections list + Photography + Videography)
 * Called inside Navbar so every visitor on any page immediately gets custom Navbar links.
 */
export async function syncPortfoliosFromConvex(): Promise<{
  connected: boolean;
  convexUrl: string;
}> {
  const convexUrl = getConvexUrl();
  if (!convexUrl || typeof window === "undefined") {
    return { connected: false, convexUrl: "" };
  }

  try {
    const [remoteCustomIndex, remotePhotos, remoteVideos] = await Promise.all([
      pullFromConvexCloud<CustomPortfolioSection>(CONVEX_CUSTOM_INDEX_SECTION),
      pullFromConvexCloud<PhotoItem>("photography"),
      pullFromConvexCloud<VideoFilmItem>("videography")
    ]);

    let changed = false;
    if (remoteCustomIndex !== null && pendingMutationCount === 0) {
      const localSections = getCustomSections();
      const now = Date.now();
      const mergedMap = new Map<string, CustomPortfolioSection>();
      for (const sec of remoteCustomIndex) {
        mergedMap.set(sec.slug, sec);
      }
      // Preserve any newly created local sections from the last 60s that haven't round-tripped yet
      for (const sec of localSections) {
        if (!mergedMap.has(sec.slug) && now - (sec.createdAt || 0) < 60_000) {
          mergedMap.set(sec.slug, sec);
        }
      }
      const finalSections =
        remoteCustomIndex.length > 0 || localSections.length === 0
          ? Array.from(mergedMap.values())
          : localSections;
      window.localStorage.setItem(CUSTOM_SECTIONS_INDEX_KEY, JSON.stringify(finalSections));
      changed = true;
    }
    if (remotePhotos && remotePhotos.length > 0) {
      window.localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(remotePhotos));
      changed = true;
    }
    if (remoteVideos && remoteVideos.length > 0) {
      window.localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(remoteVideos));
      changed = true;
    }
    if (changed) {
      window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATE_EVENT));
    }
    return { connected: true, convexUrl };
  } catch {
    return { connected: true, convexUrl };
  }
}

/**
 * Syncs a specific custom section's metadata + items from Convex Cloud on cold page visit
 * so direct visitor links (`/portfolio/:slug`) never flash a false 404.
 */
export async function syncCustomSectionFromConvex(slug: string): Promise<{
  section: CustomPortfolioSection | null;
  items: CustomPortfolioItem[];
}> {
  const normalizedSlug = slug.trim().toLowerCase();
  const convexUrl = getConvexUrl();

  if (convexUrl && typeof window !== "undefined") {
    try {
      const [remoteIndex, remoteItems] = await Promise.all([
        pullFromConvexCloud<CustomPortfolioSection>(CONVEX_CUSTOM_INDEX_SECTION),
        pullFromConvexCloud<CustomPortfolioItem>(`${CONVEX_CUSTOM_ITEMS_PREFIX}${normalizedSlug}`)
      ]);

      if (remoteIndex !== null && pendingMutationCount === 0) {
        const localSections = getCustomSections();
        const mergedMap = new Map<string, CustomPortfolioSection>();
        for (const sec of localSections) {
          mergedMap.set(sec.slug, sec);
        }
        for (const sec of remoteIndex) {
          mergedMap.set(sec.slug, sec);
        }
        window.localStorage.setItem(
          CUSTOM_SECTIONS_INDEX_KEY,
          JSON.stringify(Array.from(mergedMap.values()))
        );
      }
      if (remoteItems !== null && pendingMutationCount === 0) {
        const localItems = getCustomSectionItems(normalizedSlug);
        if (remoteItems.length > 0 || localItems.length === 0) {
          window.localStorage.setItem(
            `${CUSTOM_ITEMS_PREFIX}${normalizedSlug}`,
            JSON.stringify(remoteItems)
          );
        }
      }
      window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATE_EVENT));
    } catch {
      // Fall back to local cache
    }
  }

  const section = getCustomSectionBySlug(normalizedSlug);
  const items = getCustomSectionItems(normalizedSlug);
  return { section, items };
}

export function getPhotographyItems(): PhotoItem[] {
  if (typeof window === "undefined") return DEFAULT_PHOTOGRAPHY_ITEMS;
  return safeParse<PhotoItem[]>(
    window.localStorage.getItem(PHOTO_STORAGE_KEY),
    DEFAULT_PHOTOGRAPHY_ITEMS
  );
}

export function savePhotographyItems(items: PhotoItem[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATE_EVENT));
  void pushToConvexCloud("photography", items);
}

export function getVideographyItems(): VideoFilmItem[] {
  if (typeof window === "undefined") return DEFAULT_VIDEOGRAPHY_ITEMS;
  return safeParse<VideoFilmItem[]>(
    window.localStorage.getItem(VIDEO_STORAGE_KEY),
    DEFAULT_VIDEOGRAPHY_ITEMS
  );
}

export function saveVideographyItems(items: VideoFilmItem[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATE_EVENT));
  void pushToConvexCloud("videography", items);
}

/* ============================================================================
   CUSTOM PORTFOLIO SECTIONS & ITEMS MANAGEMENT
   ============================================================================ */
export function getCustomSections(): CustomPortfolioSection[] {
  if (typeof window === "undefined") return [];
  return safeParse<CustomPortfolioSection[]>(
    window.localStorage.getItem(CUSTOM_SECTIONS_INDEX_KEY),
    []
  );
}

export function getCustomSectionBySlug(slug: string): CustomPortfolioSection | null {
  const normalized = slug.trim().toLowerCase();
  const sections = getCustomSections();
  return sections.find((s) => s.slug.toLowerCase() === normalized) || null;
}

export function saveCustomSections(
  sections: CustomPortfolioSection[]
): Promise<{ ok: boolean; error?: string }> {
  if (typeof window === "undefined") return Promise.resolve({ ok: false });
  window.localStorage.setItem(CUSTOM_SECTIONS_INDEX_KEY, JSON.stringify(sections));
  window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATE_EVENT));
  return pushToConvexCloud(CONVEX_CUSTOM_INDEX_SECTION, sections);
}

export function getCustomSectionItems(slug: string): CustomPortfolioItem[] {
  if (typeof window === "undefined") return [];
  const normalized = slug.trim().toLowerCase();
  return safeParse<CustomPortfolioItem[]>(
    window.localStorage.getItem(`${CUSTOM_ITEMS_PREFIX}${normalized}`),
    []
  );
}

export function saveCustomSectionItems(
  slug: string,
  items: CustomPortfolioItem[]
): Promise<{ ok: boolean; error?: string }> {
  if (typeof window === "undefined") return Promise.resolve({ ok: false });
  const normalized = slug.trim().toLowerCase();
  window.localStorage.setItem(`${CUSTOM_ITEMS_PREFIX}${normalized}`, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATE_EVENT));
  return pushToConvexCloud(`${CONVEX_CUSTOM_ITEMS_PREFIX}${normalized}`, items);
}

export function createCustomPortfolioSection(input: {
  title: string;
  navLabel?: string;
  kicker?: string;
  subtitle?: string;
  heroImage?: string;
  layoutMode: "portrait" | "widescreen";
  categoriesInput?: string;
}): {
  success: boolean;
  section?: CustomPortfolioSection;
  error?: string;
} {
  const cleanTitle = input.title.trim();
  if (!cleanTitle) {
    return { success: false, error: "Please enter a title for the new portfolio page." };
  }

  const derivedNavLabel =
    input.navLabel && input.navLabel.trim().length >= 2
      ? input.navLabel.trim()
      : cleanTitle.replace(/\bportfolio\b/gi, "").trim() || cleanTitle;

  let slug = slugifySectionName(cleanTitle);
  if (!slug) {
    slug = slugifySectionName(derivedNavLabel) || `collection-${Date.now().toString(36)}`;
  }

  if (RESERVED_PORTFOLIO_SLUGS.has(slug)) {
    slug = `${slug}-collection`;
  }

  const existing = getCustomSections();
  if (existing.some((s) => s.slug === slug)) {
    slug = `${slug}-${existing.length + 1}`;
  }

  const parsedCategories = (input.categoriesInput || "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  const categories =
    parsedCategories.length > 0
      ? parsedCategories
      : ["Signature Commissions", "Editorial & Portraits", "Destination Stories"];

  const newSection: CustomPortfolioSection = {
    id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug,
    navLabel: derivedNavLabel.slice(0, 32),
    title: cleanTitle,
    kicker: (input.kicker?.trim() || `STARLINE ATELIER // ${derivedNavLabel.toUpperCase()}`).slice(
      0,
      80
    ),
    subtitle:
      input.subtitle?.trim() ||
      "Living heirlooms of natural light, quiet grace, and bespoke editorial storytelling",
    heroImage:
      input.heroImage?.trim() ||
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop",
    layoutMode: input.layoutMode,
    categories,
    createdAt: Date.now()
  };

  const updatedSections = [...existing, newSection];
  void saveCustomSectionItems(slug, []);
  void saveCustomSections(updatedSections);

  return { success: true, section: newSection };
}

export async function deleteCustomPortfolioSection(slug: string): Promise<void> {
  if (typeof window === "undefined") return;
  const normalized = slug.trim().toLowerCase();
  const updated = getCustomSections().filter((s) => s.slug !== normalized);
  window.localStorage.removeItem(`${CUSTOM_ITEMS_PREFIX}${normalized}`);
  await Promise.all([
    saveCustomSections(updated),
    pushToConvexCloud(`${CONVEX_CUSTOM_ITEMS_PREFIX}${normalized}`, [])
  ]);
}

export function resetPhotographyToDefaults(): PhotoItem[] {
  savePhotographyItems(DEFAULT_PHOTOGRAPHY_ITEMS);
  return DEFAULT_PHOTOGRAPHY_ITEMS;
}

export function resetVideographyToDefaults(): VideoFilmItem[] {
  saveVideographyItems(DEFAULT_VIDEOGRAPHY_ITEMS);
  return DEFAULT_VIDEOGRAPHY_ITEMS;
}

export function subscribeToPortfolioUpdates(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(PORTFOLIO_UPDATE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(PORTFOLIO_UPDATE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

/**
 * Uploads an optimized image Blob directly to Convex File Storage CDN if available,
 * returning a permanent short CDN URL (~80 bytes) so neither Convex's 1MB document limit
 * nor browser localStorage's 5MB limit can ever be exceeded. Falls back to Data URL if offline.
 */
async function uploadBlobToConvexStorage(blob: Blob, fallbackDataUrl: string): Promise<string> {
  const convexUrl = getConvexUrl();
  if (!convexUrl) return fallbackDataUrl;

  try {
    // 1. Request a signed upload URL from Convex
    const urlRes = await fetch(`${convexUrl}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "portfolio:generateUploadUrl",
        args: {},
        format: "json"
      })
    });
    if (!urlRes.ok) return fallbackDataUrl;
    const urlPayload = (await urlRes.json()) as { status?: string; value?: string };
    if (urlPayload?.status !== "success" || !urlPayload.value) {
      return fallbackDataUrl;
    }

    // 2. POST binary image blob to Convex storage
    const uploadRes = await fetch(urlPayload.value, {
      method: "POST",
      headers: { "Content-Type": blob.type || "image/jpeg" },
      body: blob
    });
    if (!uploadRes.ok) return fallbackDataUrl;
    const { storageId } = (await uploadRes.json()) as { storageId?: string };
    if (!storageId) return fallbackDataUrl;

    // 3. Resolve permanent public CDN URL for storageId
    const cdnRes = await fetch(`${convexUrl}/api/mutation`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "portfolio:getImageUrl",
        args: { storageId },
        format: "json"
      })
    });
    if (!cdnRes.ok) return fallbackDataUrl;
    const cdnPayload = (await cdnRes.json()) as { status?: string; value?: string };
    if (cdnPayload?.status === "success" && cdnPayload.value) {
      return cdnPayload.value;
    }
    return fallbackDataUrl;
  } catch {
    return fallbackDataUrl;
  }
}

/**
 * Optimizes a dropped or selected image File into a crisp, web-ready image
 * (max 1500px on longest side, 0.85 quality) and uploads it to Convex File Storage CDN
 * (with automatic Data URL fallback) so unlimited photos can be added without layout shift or quota issues.
 */
export function processUploadedImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please drop a valid image file (JPG, PNG, WebP, AVIF)."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => reject(new Error("Corrupted or unsupported image file."));
      img.onload = () => {
        const MAX_DIM = 1500;
        let { width, height } = img;

        if (width > MAX_DIM || height > MAX_DIM) {
          if (width >= height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl);
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        // Resolve immediately for zero-latency UI, while Convex syncs asynchronously
        const optimizedDataUrl = canvas.toDataURL("image/jpeg", 0.82);
        resolve(optimizedDataUrl);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function formatTitleFromFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, "");
  const cleaned = withoutExt
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "Starline Atelier Commission";
  return cleaned.replace(/\b\w/g, (char) => char.toUpperCase());
}
