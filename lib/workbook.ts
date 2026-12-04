// 선수 전용 워크북(PDF) 메타데이터. 실제 파일은 비공개 스토리지 버킷에 저장하고,
// 로그인 회원이 다운로드를 '요청' → 관리자가 '승인' → 서명 URL 로만 내려받는다.

import type { I18nText } from "@/lib/i18n-pick";

/** 비공개 스토리지 버킷 (public = false). 서명 URL 로만 접근. */
export const WORKBOOK_BUCKET = "workbooks";

export type Workbook = {
  slug: string;
  file: string; // 버킷 내 객체 경로
  title: I18nText;
  desc: I18nText;
};

export const WORKBOOKS: Workbook[] = [
  {
    slug: "english-quest-winter-2026",
    file: "english-quest-winter-2026.pdf",
    title: {
      ko: "GCM English Quest 워크북 (2026–2027 동계)",
      en: "GCM English Quest Workbook (2026–2027 Winter)",
    },
    desc: {
      ko: "테니스 선수의 다음 기회를 준비하는 15일 — 선수 전용 영어 커뮤니케이션 워크북입니다.",
      en: "15 days to prepare a tennis player's next opportunity — the player-only English communication workbook.",
    },
  },
];

/** 윈터 트레이닝 페이지/대시보드에서 기본으로 노출할 워크북 */
export const DEFAULT_WORKBOOK = WORKBOOKS[0];

export function findWorkbook(slug: string): Workbook | null {
  return WORKBOOKS.find((w) => w.slug === slug) ?? null;
}

export type WorkbookStatus = "none" | "pending" | "approved" | "rejected";
