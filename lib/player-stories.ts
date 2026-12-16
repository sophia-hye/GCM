import { toLocale, type Locale, type I18nText } from "@/lib/i18n-pick";

export type GalleryItem = {
  url: string;
  alt?: string | null;
  alt_en?: string | null;
  date?: string | null;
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
  tagline: string | null;
  tagline_en: string | null;
  // 섹션 본문 (빈 값이면 페이지에서 숨김). 빈 줄로 문단 구분, "..." 문단은 인용구.
  growth_story: string | null;
  growth_story_en: string | null;
  academics: string | null;
  academics_en: string | null;
  global_experience: string | null;
  global_experience_en: string | null;
  mental_character: string | null;
  mental_character_en: string | null;
  gcm_change: string | null;
  gcm_change_en: string | null;
  competitions: string | null;
  competitions_en: string | null;
  vision: string | null;
  vision_en: string | null;
  gallery: GalleryItem[];
  sort_order: number;
  published: boolean;
};

/** 페이지에 렌더되는 스토리 섹션 순서·라벨 (스펙의 3~9번 항목) */
export const STORY_SECTIONS: { key: keyof PlayerStory; label: I18nText }[] = [
  { key: "growth_story", label: { ko: "성장 스토리", en: "Growth Story" } },
  { key: "academics", label: { ko: "학업 및 코트 밖 활동", en: "Academics & Life Beyond the Court" } },
  { key: "global_experience", label: { ko: "글로벌 경험", en: "Global Experience" } },
  { key: "mental_character", label: { ko: "멘탈 및 인성 성장", en: "Mental & Character Growth" } },
  { key: "gcm_change", label: { ko: "GCM 합류 이후의 변화", en: "Growth Since Joining GCM" } },
  { key: "competitions", label: { ko: "대회 출전 및 경기 리뷰", en: "Tournaments & Match Reviews" } },
  { key: "vision", label: { ko: "미래 목표 및 비전", en: "Future Goals & Vision" } },
];

const EN_FIELD: Record<string, keyof PlayerStory> = {
  name: "name_en",
  tagline: "tagline_en",
  seo_title: "seo_title_en",
  seo_description: "seo_description_en",
  growth_story: "growth_story_en",
  academics: "academics_en",
  global_experience: "global_experience_en",
  mental_character: "mental_character_en",
  gcm_change: "gcm_change_en",
  competitions: "competitions_en",
  vision: "vision_en",
};

/** 로케일에 맞춰 스토리 표시 값을 선택. ko→원본, 그 외→*_en → 한국어 폴백. */
export function localizeStory(s: PlayerStory, loc: boolean | Locale): PlayerStory {
  const locale = toLocale(loc);
  if (locale === "ko") return s;
  const rec = s as unknown as Record<string, unknown>;
  const out: Record<string, unknown> = { ...s };
  for (const [base, en] of Object.entries(EN_FIELD)) {
    out[base] = (rec[en as string] as string | null) || (rec[base] as string | null);
  }
  out.gallery = s.gallery.map((g) => ({ ...g, alt: g.alt_en || g.alt }));
  return out as unknown as PlayerStory;
}

/** 본문이 있는 섹션만 반환 */
export function filledSections(
  s: PlayerStory,
): { key: string; label: I18nText; body: string }[] {
  const rec = s as unknown as Record<string, string | null>;
  return STORY_SECTIONS.map((sec) => ({
    key: sec.key as string,
    label: sec.label,
    body: (rec[sec.key as string] ?? "").trim(),
  })).filter((sec) => sec.body.length > 0);
}
