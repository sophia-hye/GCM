import { Link } from "@/components/i18n/Link";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminConfigured } from "@/lib/supabase/env";
import { MemberForm } from "@/components/admin/MemberForm";
import { setMemberApproved } from "@/app/admin/actions";
import { signupMethodLabel } from "@/lib/signup-method";
import { PROGRAM_LABEL_KO } from "@/lib/program";

export const metadata = { title: "회원 관리 | GCM Admin" };

const roleLabel: Record<string, string> = { student: "선수", parent: "학부모", amateur: "아마추어", coach: "코치", others: "기타" };

type AuthUserLite = {
  id: string;
  app_metadata?: { provider?: string };
  user_metadata?: { provider?: string };
};

/** 가입 경로 정확 판별: 네이버는 user_metadata, 그 외는 app_metadata 기준 */
function loginMethod(u: AuthUserLite): string {
  if (u.user_metadata?.provider === "naver") return "네이버";
  const p = u.app_metadata?.provider;
  if (p === "kakao") return "카카오";
  if (p === "google") return "구글";
  return "이메일";
}

export default async function MembersPage() {
  const supabase = await createClient();
  const { data: members } = await supabase
    .from("gcm_profiles")
    .select("id, name, phone, role, program, approved, created_at, source, signup_method")
    .neq("is_admin", true)
    .order("created_at", { ascending: false });

  // 관리자 계정(권한 부여/해제 관리용) — 별도 섹션에 노출
  const { data: admins } = await supabase
    .from("gcm_profiles")
    .select("id, name, phone, role")
    .eq("is_admin", true)
    .order("created_at", { ascending: true });

  // 로그인 수단 매핑 (service_role)
  const methodById: Record<string, string> = {};
  if (isAdminConfigured()) {
    const { data } = await createAdminClient().auth.admin.listUsers({ perPage: 1000 });
    for (const u of data?.users ?? []) {
      methodById[u.id] = loginMethod(u as AuthUserLite);
    }
  }

  const count = members?.length ?? 0;
  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">회원 관리</h1>
        <p className="mt-1 text-sm text-muted">
          회원가입한 회원 목록입니다. 이름을 누르면 상세·승인 관리로 이동합니다. (총 {count}명)
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[860px] border-collapse text-sm">
          <thead>
            <tr className="bg-card/60 text-left text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3 font-semibold">이름</th>
              <th className="px-4 py-3 font-semibold">전화번호</th>
              <th className="px-4 py-3 font-semibold">유형</th>
              <th className="px-4 py-3 font-semibold">프로그램</th>
              <th className="px-4 py-3 font-semibold">로그인</th>
              <th className="px-4 py-3 font-semibold">가입 경로</th>
              <th className="px-4 py-3 font-semibold">승인</th>
              <th className="px-4 py-3 font-semibold">가입일</th>
            </tr>
          </thead>
          <tbody>
            {members && members.length > 0 ? (
              members.map((m) => (
                <tr key={m.id} className="border-t border-line transition-colors hover:bg-base">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/members/${m.id}`}
                      className="font-semibold text-ink hover:text-court-bright"
                    >
                      {m.name || "-"}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted">{m.phone || "-"}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-court-bright">
                    {roleLabel[m.role] ?? m.role}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {m.program ? (
                      <span className="rounded-full bg-court/10 px-2.5 py-1 text-xs font-semibold text-court-bright">
                        {PROGRAM_LABEL_KO[m.program] ?? m.program}
                      </span>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted">
                    {m.signup_method ? signupMethodLabel(m.signup_method) : methodById[m.id] ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-muted">{m.source && m.source !== "gcm" ? m.source : "-"}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <form action={setMemberApproved} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={m.id} />
                      <input type="hidden" name="approved" value={m.approved ? "false" : "true"} />
                      <span className={m.approved ? "text-lime" : "text-muted"}>
                        {m.approved ? "승인됨" : "미승인"}
                      </span>
                      <button
                        type="submit"
                        className={`rounded-md border px-2 py-1 text-xs font-semibold transition-colors ${
                          m.approved
                            ? "border-line text-muted hover:border-danger hover:text-danger"
                            : "border-court text-court-bright hover:bg-court hover:text-white"
                        }`}
                      >
                        {m.approved ? "해제" : "승인"}
                      </button>
                    </form>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted">
                    {m.created_at ? fmtDate(m.created_at) : "-"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="border-t border-line px-4 py-8 text-center text-muted">
                  아직 가입한 회원이 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 관리자 계정 — 승격/해제는 각 계정 상세에서 */}
      <div className="rounded-2xl border border-court/30 bg-court/5 p-5">
        <h2 className="font-display text-lg font-bold">관리자 계정 ({admins?.length ?? 0})</h2>
        <p className="mt-1 text-sm text-muted">
          이름을 누르면 상세에서 관리자 해제를 할 수 있습니다. 일반 회원을 관리자로 올리려면 위 목록에서 해당 회원 상세로 들어가 “관리자로 승격”을 누르세요.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {admins && admins.length > 0 ? (
            admins.map((a) => (
              <Link
                key={a.id}
                href={`/admin/members/${a.id}`}
                className="rounded-full border border-court/40 bg-card px-4 py-2 text-sm font-semibold text-court-bright hover:border-court"
              >
                {a.name || "이름 미상"}
                {a.role ? (
                  <span className="ml-1.5 text-xs font-normal text-muted">({roleLabel[a.role] ?? a.role})</span>
                ) : null}
                {a.phone ? <span className="ml-2 text-xs font-normal text-muted">{a.phone}</span> : null}
              </Link>
            ))
          ) : (
            <p className="text-sm text-muted">관리자 계정이 없습니다.</p>
          )}
        </div>
      </div>

      {/* 수기 등록(오프라인 회원 등)은 보조 기능으로 접어둠 */}
      <details className="rounded-2xl border border-line bg-card/40 p-4">
        <summary className="cursor-pointer text-sm font-semibold text-muted">
          + 회원 직접 등록 (오프라인·수기 등록)
        </summary>
        <div className="mt-4">
          <MemberForm />
        </div>
      </details>
    </div>
  );
}
