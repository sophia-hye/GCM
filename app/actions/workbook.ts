"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { findWorkbook } from "@/lib/workbook";

export type WorkbookActionState = { ok?: boolean; error?: string };

/** 로그인 회원이 워크북 다운로드를 요청(pending 생성). 반려된 경우 재요청 허용. */
export async function requestWorkbook(
  _prev: WorkbookActionState,
  formData: FormData,
): Promise<WorkbookActionState> {
  const slug = String(formData.get("slug") ?? "");
  if (!findWorkbook(slug)) return { error: "잘못된 워크북 요청입니다." };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "로그인이 필요합니다." };

  const { data: existing } = await supabase
    .from("gcm_workbook_requests")
    .select("id, status")
    .eq("user_id", user.id)
    .eq("workbook_slug", slug)
    .maybeSingle();

  // 이미 대기 중이거나 승인된 경우 추가 작업 없음
  if (existing?.status === "pending" || existing?.status === "approved") {
    return { ok: true };
  }

  if (existing) {
    // 반려된 요청 재신청 → 다시 대기 상태로
    const { error } = await supabase
      .from("gcm_workbook_requests")
      .update({ status: "pending", note: null, decided_at: null, decided_by: null })
      .eq("id", existing.id);
    if (error) return { error: "요청 저장에 실패했습니다." };
  } else {
    const { error } = await supabase
      .from("gcm_workbook_requests")
      .insert({ user_id: user.id, workbook_slug: slug, status: "pending" });
    if (error) return { error: "요청 저장에 실패했습니다." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/elite-program/winter-training");
  return { ok: true };
}
