import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminConfigured } from "@/lib/supabase/env";
import { findWorkbook } from "@/lib/workbook";
import { approveWorkbookRequest, rejectWorkbookRequest } from "./actions";

export const metadata = { title: "워크북 요청 | GCM Admin" };

type RequestRow = {
  id: string;
  user_id: string;
  workbook_slug: string;
  status: "pending" | "approved" | "rejected";
  note: string | null;
  created_at: string;
  decided_at: string | null;
};

const STATUS_LABEL: Record<RequestRow["status"], string> = {
  pending: "승인 대기",
  approved: "승인됨",
  rejected: "반려됨",
};

const STATUS_ORDER: Record<RequestRow["status"], number> = {
  pending: 0,
  approved: 1,
  rejected: 2,
};

export default async function WorkbookRequestsPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("gcm_workbook_requests")
    .select("id, user_id, workbook_slug, status, note, created_at, decided_at")
    .order("created_at", { ascending: false });

  const requests = (rows ?? []) as RequestRow[];
  requests.sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);

  // 요청자 이름/연락처 (gcm_profiles) + 이메일 (auth, service_role)
  const userIds = Array.from(new Set(requests.map((r) => r.user_id)));
  const profileById: Record<string, { name: string | null; phone: string | null }> = {};
  if (userIds.length) {
    const { data: profiles } = await supabase
      .from("gcm_profiles")
      .select("id, name, phone")
      .in("id", userIds);
    for (const p of profiles ?? []) {
      profileById[p.id] = { name: p.name ?? null, phone: p.phone ?? null };
    }
  }

  const emailById: Record<string, string> = {};
  if (isAdminConfigured() && userIds.length) {
    const { data } = await createAdminClient().auth.admin.listUsers({ perPage: 1000 });
    for (const u of data?.users ?? []) emailById[u.id] = u.email ?? "";
  }

  const pendingCount = requests.filter((r) => r.status === "pending").length;
  const fmt = (iso: string | null) =>
    iso ? new Date(iso).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }) : "-";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">워크북 요청</h1>
        <p className="mt-1 text-sm text-muted">
          선수 전용 워크북 다운로드 요청입니다. 승인하면 해당 회원이 다운로드할 수 있습니다. (대기 {pendingCount}건)
        </p>
      </div>

      {requests.length === 0 ? (
        <div className="rounded-2xl border border-line bg-card/40 p-10 text-center text-sm text-muted">
          아직 요청이 없습니다.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[920px] border-collapse text-sm">
            <thead>
              <tr className="bg-card/60 text-left text-xs uppercase tracking-wide text-muted">
                <th className="px-4 py-3 font-semibold">요청자</th>
                <th className="px-4 py-3 font-semibold">연락처</th>
                <th className="px-4 py-3 font-semibold">워크북</th>
                <th className="px-4 py-3 font-semibold">상태</th>
                <th className="px-4 py-3 font-semibold">요청일</th>
                <th className="px-4 py-3 font-semibold">처리</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => {
                const prof = profileById[r.user_id];
                const wb = findWorkbook(r.workbook_slug);
                return (
                  <tr key={r.id} className="border-t border-line align-top">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-ink">{prof?.name || "-"}</div>
                      <div className="text-xs text-muted">{emailById[r.user_id] || ""}</div>
                    </td>
                    <td className="px-4 py-3 text-ink/85">{prof?.phone || "-"}</td>
                    <td className="px-4 py-3 text-ink/85">
                      {wb ? wb.title.ko : r.workbook_slug}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          r.status === "approved"
                            ? "bg-court/15 text-court"
                            : r.status === "pending"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {STATUS_LABEL[r.status]}
                      </span>
                      {r.note ? <div className="mt-1 text-xs text-muted">{r.note}</div> : null}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">
                      <div>요청 {fmt(r.created_at)}</div>
                      {r.decided_at ? <div>처리 {fmt(r.decided_at)}</div> : null}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-2">
                        {r.status !== "approved" ? (
                          <form action={approveWorkbookRequest}>
                            <input type="hidden" name="id" value={r.id} />
                            <button
                              type="submit"
                              className="rounded-lg bg-court px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                            >
                              승인
                            </button>
                          </form>
                        ) : null}
                        {r.status !== "rejected" ? (
                          <form action={rejectWorkbookRequest} className="flex items-center gap-2">
                            <input type="hidden" name="id" value={r.id} />
                            <input
                              type="text"
                              name="note"
                              placeholder="반려 사유(선택)"
                              className="w-32 rounded-lg border border-line bg-white px-2 py-1.5 text-xs outline-none focus:border-court-bright"
                            />
                            <button
                              type="submit"
                              className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:border-red-400 hover:text-red-600"
                            >
                              반려
                            </button>
                          </form>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
