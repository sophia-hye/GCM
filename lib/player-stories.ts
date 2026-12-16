import { toLocale, type Locale } from "@/lib/i18n-pick";

export type GalleryItem = {
  url: string;
  alt?: string | null;
  alt_en?: string | null;
  date?: string | null;
};

/** 선수 스토리의 한 섹션. eyebrow=영문 소제목 라벨, title=한글 헤딩, body=본문(문단). */
export type StorySection = {
  eyebrow?: string | null;
  eyebrow_en?: string | null;
  title?: string | null;
  title_en?: string | null;
  body: string;
  body_en?: string | null;
};

export type PlayerStory = {
  id: string;
  player_id: string | null;
  slug: string;
  name: string;
  name_en: string | null;
  seo_title: string | null;
  seo_title_en: string | null;
  seo_description: string | null;
  seo_description_en: string | null;
  keywords: string[];
  hero_image: string | null;
  headline: string | null;
  headline_en: string | null;
  tagline: string | null;
  tagline_en: string | null;
  parent_message: string | null;
  parent_message_en: string | null;
  sections: StorySection[];
  gallery: GalleryItem[];
  sort_order: number;
  published: boolean;
};

const TOP_EN: Record<string, keyof PlayerStory> = {
  name: "name_en",
  tagline: "tagline_en",
  headline: "headline_en",
  seo_title: "seo_title_en",
  seo_description: "seo_description_en",
  parent_message: "parent_message_en",
};

/** 로케일에 맞춰 스토리 표시 값을 선택. ko→원본, 그 외→*_en → 한국어 폴백. */
export function localizeStory(s: PlayerStory, loc: boolean | Locale): PlayerStory {
  const locale = toLocale(loc);
  if (locale === "ko") return s;
  const rec = s as unknown as Record<string, unknown>;
  const out: Record<string, unknown> = { ...s };
  for (const [base, en] of Object.entries(TOP_EN)) {
    out[base] = (rec[en as string] as string | null) || (rec[base] as string | null);
  }
  out.sections = (s.sections || []).map((sec) => ({
    ...sec,
    eyebrow: sec.eyebrow_en || sec.eyebrow,
    title: sec.title_en || sec.title,
    body: sec.body_en || sec.body,
  }));
  out.gallery = (s.gallery || []).map((g) => ({ ...g, alt: g.alt_en || g.alt }));
  return out as unknown as PlayerStory;
}

/** 본문이 있는 섹션만 반환 */
export function filledSections(s: PlayerStory): StorySection[] {
  return (s.sections || []).filter((sec) => (sec.body ?? "").trim().length > 0);
}
