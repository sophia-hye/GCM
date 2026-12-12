// GCM 서포터즈 온라인 가입 신청 — 상수/펀딩 계산/카운트 조회.
// 신청 폼은 로그인 필요, 신청 현황(펀딩 바)은 '가입 신청서를 낸 사람'과 관리자에게만 공개.

import type { SupabaseClient } from "@supabase/supabase-js";

/** 월 정기 회비(원) — 신청서/안내 문구용(현황 바에는 노출하지 않음) */
export const SUPPORTER_MONTHLY_FEE = 30_000;

/**
 * 서포터즈 '정원'(한정 인원). 추천·검증을 거친 분들만 함께하는 소수 정예 멤버십.
 * 정원을 바꾸려면 이 값만 수정하면 됩니다. (금액은 현황에 노출하지 않음)
 */
export const SUPPORTER_CAPACITY = 50;

/** 활동 시작일(안내 문구용) */
export const SUPPORTER_START_DATE = "2027년 2월 1일";

/** GCM과의 관계 — 객관식 */
export const RELATION_OPTIONS = [
  "GCM 아카데미 회원",
  "선수 학부모",
  "테니스 동호인",
  "테니스 관계자",
  "기타",
] as const;

/** 관심 있는 활동 분야 — 복수 선택 */
export const INTEREST_OPTIONS = [
  "GCM 소속 선수 응원 및 후원",
  "선수 훈련 환경 개선",
  "국내외 대회 참가 및 투어 지원",
  "서포터즈 행사 및 친목 활동",
  "GCM 굿즈 및 단체 활동",
  "기타",
] as const;

export type SupporterRoster = {
  /** 현재 합류 인원 */
  count: number;
  /** 정원(한정 인원) */
  capacity: number;
  /** 잔여 석(0 미만 방지) */
  remaining: number;
  /** 정원 대비 채움 비율(0~100으로 클램프) */
  percent: number;
  /** 정원 마감 여부 */
  full: boolean;
};

/** 현재 인원으로 정원 현황(잔여석)을 계산한다. */
export function computeRoster(count: number): SupporterRoster {
  const capacity = SUPPORTER_CAPACITY;
  const safeCount = Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
  const remaining = Math.max(capacity - safeCount, 0);
  const percent =
    capacity > 0 ? Math.min(Math.round((safeCount / capacity) * 100), 100) : 0;
  return { count: safeCount, capacity, remaining, percent, full: safeCount >= capacity };
}

/** 금액 포맷(원). */
export function formatWon(n: number): string {
  return "₩" + Math.round(n).toLocaleString("ko-KR");
}

/**
 * 공개 신청 인원 조회 — PII를 노출하지 않는 SECURITY DEFINER RPC 사용.
 * 실패 시 0을 반환해 UI가 깨지지 않게 한다.
 */
export async function getSupporterApplicationCount(
  supabase: SupabaseClient,
): Promise<number> {
  try {
    const { data, error } = await supabase.rpc("gcm_supporter_application_count");
    if (error || data == null) return 0;
    return Number(data) || 0;
  } catch {
    return 0;
  }
}
