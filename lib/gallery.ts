// 갤러리 글의 "구간(블록)" 모델 — 소제목 + 문단 + 사진 여러 장을 한 구간으로 묶어
// 글과 사진을 번갈아 배치하는 블로그형 레이아웃을 지원한다.
// 레거시(body + images)만 있는 글은 postToBlocks 로 한 구간으로 변환해 그대로 보여준다.

export type GalleryBlock = {
  /** 구간 소제목 (선택) */
  heading?: string;
  /** 구간 본문 (선택, 줄바꿈 보존) */
  text?: string;
  /** 구간 사진 공개 URL 목록 (순서 유지) */
  images: string[];
};

export type GalleryRecord = {
  id: string;
  title: string;
  body: string | null;
  images: string[];
  blocks: GalleryBlock[] | null;
  created_at: string;
};

/** 블록이 비어 있으면 레거시(body + images)를 한 구간으로 변환해 돌려준다. */
export function postToBlocks(post: {
  body: string | null;
  images: string[];
  blocks?: GalleryBlock[] | null;
}): GalleryBlock[] {
  if (post.blocks && post.blocks.length > 0) {
    return post.blocks.filter(
      (b) => (b.heading && b.heading.trim()) || (b.text && b.text.trim()) || (b.images?.length ?? 0) > 0,
    );
  }
  const text = post.body?.trim() || undefined;
  const images = post.images ?? [];
  if (!text && images.length === 0) return [];
  return [{ text, images }];
}

/** 모든 구간의 사진을 순서대로 펼친다 (썸네일·저장용). */
export function flattenBlockImages(blocks: GalleryBlock[]): string[] {
  return blocks.flatMap((b) => b.images ?? []);
}
