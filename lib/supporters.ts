// GCM 공식 서포터즈 열람 권한 상태.
// 로그인 회원이 열람을 '요청' → 관리자가 '승인' 하면 /supporters 본문을 볼 수 있다.
// 관리자(is_admin)는 요청 없이도 열람 가능(미리보기).

import type { SupabaseClient } from "@supabase/supabase-js";

export type SupporterStatus = "none" | "pending" | "approved" | "rejected";

export type SupporterAccess = {
  status: SupporterStatus;
  note: string | null;
  /** 관리자 여부 — 요청 없이도 열람 가능 */
  isAdmin: boolean;
  /** 열람 가능 여부(승인됨 또는 관리자) */
  canView: boolean;
};

/**
 * 현재 로그인 사용자의 서포터즈 열람 상태를 조회한다.
 * user 가 없으면 status 'none', canView false.
 */
export async function getSupporterAccess(
  supabase: SupabaseClient,
  userId: string | null | undefined,
): Promise<SupporterAccess> {
  if (!userId) {
    return { status: "none", note: null, isAdmin: false, canView: false };
  }

  const { data: profile } = await supabase
    .from("gcm_profiles")
    .select("is_admin")
    .eq("id", userId)
    .maybeSingle();
  const isAdmin = profile?.is_admin === true;

  const { data } = await supabase
    .from("gcm_supporter_requests")
    .select("status, note")
    .eq("user_id", userId)
    .maybeSingle();

  const status = (data?.status as SupporterStatus) ?? "none";
  const note = data?.note ?? null;
  const canView = isAdmin || status === "approved";

  return { status, note, isAdmin, canView };
}
