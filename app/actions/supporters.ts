"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type SupporterActionState = { ok?: boolean; error?: string };

/** 로그인 회원이 서포터즈 열람 권한을 요청(pending 생성). 반려된 경우 재요청 허용. */
export async function requestSupporterAccess(
  _prev: SupporterActionState,
  _formData: FormData,
): Promise<SupporterActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "로그인이 필요합니다." };

  const { data: existing } = await supabase
    .from("gcm_supporter_requests")
    .select("id, status")
    .eq("user_id", user.id)
    .maybeSingle();

  // 이미 대기 중이거나 승인된 경우 추가 작업 없음
  if (existing?.status === "pending" || existing?.status === "approved") {
    return { ok: true };
  }

  if (existing) {
    // 반려된 요청 재신청 → 다시 대기 상태로
    const { error } = await supabase
      .from("gcm_supporter_requests")
      .update({ status: "pending", note: null, decided_at: null, decided_by: null })
      .eq("id", existing.id);
    if (error) return { error: "요청 저장에 실패했습니다." };
  } else {
    const { error } = await supabase
      .from("gcm_supporter_requests")
      .insert({ user_id: user.id, status: "pending" });
    if (error) return { error: "요청 저장에 실패했습니다." };
  }

  revalidatePath("/supporters");
  return { ok: true };
}

export type SupporterApplyState = { error?: string };

/** 로그인 회원의 서포터즈 '가입 신청서' 제출. 1인 1신청(중복 차단). */
export async function submitSupporterApplication(
  _prev: SupporterApplyState,
  formData: FormData,
): Promise<SupporterApplyState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "로그인이 필요합니다." };

  const name = String(formData.get("name") ?? "").trim();
  const contact = String(formData.get("contact") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim() || null;
  const relation = String(formData.get("relation") ?? "").trim() || null;
  const relationOther = String(formData.get("relation_other") ?? "").trim() || null;
  const referrer = String(formData.get("referrer") ?? "").trim() || null;
  const reason = String(formData.get("reason") ?? "").trim() || null;
  const interests = formData
    .getAll("interests")
    .map((v) => String(v).trim())
    .filter(Boolean);
  const agreeFee = formData.get("agree_fee") === "on";
  const agreeStart = formData.get("agree_start") === "on";
  const agreeOperation = formData.get("agree_operation") === "on";
  const agreePrivacy = formData.get("agree_privacy") === "on";

  if (!name) return { error: "성명을 입력해 주세요." };
  if (!contact) return { error: "연락처를 입력해 주세요." };
  if (!relation) return { error: "GCM과의 관계를 선택해 주세요." };
  if (!agreeFee || !agreeStart || !agreeOperation)
    return { error: "회비 및 운영 동의 항목에 모두 동의해 주세요." };
  if (!agreePrivacy)
    return { error: "개인정보 수집 및 이용 동의(필수)에 동의해 주세요." };

  const { error } = await supabase.from("gcm_supporter_applications").insert({
    user_id: user.id,
    name,
    contact,
    email,
    relation,
    relation_other: relation === "기타" ? relationOther : null,
    referrer,
    reason,
    interests,
    agree_fee: agreeFee,
    agree_start: agreeStart,
    agree_operation: agreeOperation,
    agree_privacy: agreePrivacy,
    status: "pending",
  });

  if (error) {
    if (error.code === "23505" || /duplicate|unique/i.test(error.message)) {
      return { error: "이미 서포터즈 가입 신청을 하셨습니다. 확인 후 개별 안내드리겠습니다." };
    }
    if (/find the table|does not exist/i.test(error.message)) {
      return { error: "신청 폼이 아직 준비되지 않았습니다. 관리자에게 문의해 주세요." };
    }
    return { error: "저장 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요." };
  }

  revalidatePath("/supporters");
  redirect("/supporters/apply?submitted=1");
}
