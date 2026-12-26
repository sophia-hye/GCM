import { createClient } from "@/lib/supabase/server";
import { SUPPORTER_CAPACITY } from "@/lib/supporters-apply";
import {
  approveSupporterApplication,
  rejectSupporterApplication,
  resetSupporterApplication,
} from "./actions";

export const metadata = { title: "서포터즈 신청 | GCM Admin" };

type ApplicationRow = {
  id: string;
  created_at: string;
  name: string | null;
  contact: string | null;
  email: string | null;
  relation: string | null;
  relation_other: string | null;
  referrer: string | null;
  reason: string | null;
  interests: string[] | null;
  agree_fee: boolean | null;
  agree_start: boolean | null;
  agree_operation: boolean | null;
  agree_privacy: boolean | null;
  status: "pending" | "approved" | "rejected";
};

const STATUS_LABEL: Record<ApplicationRow["status"], string> = {
  pending: "승인 대기",
  approved: "승인됨",
  rejected: "반려됨",
};

const STATUS_ORDER: Record<ApplicationRow["status"], number> = {
  pending: 0,
  approved: 1,
  rejected: 2,
};

export default async function SupporterApplicationsPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("gcm_supporter_applications")
    .select(
      "id, created_at, name, contact, email, relation, relation_other, referrer, reason, interests, agree_fee, agree_start, agree_operation, agree_privacy, status",
    )
    .order("created_at", { ascending: false });

  const applications = (rows ?? []) as ApplicationRow[];
  applications.sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);

  const pendingCount = applications.filter((r) => r.status === "pending").length;
  const approvedCount = applications.filter((r) => r.status === "approved").length;
  const fmt = (iso: string | null) =>
    iso ? new Date(iso).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }) : "-";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">서포터즈 신청</h1>
        <p className="mt-1 text-sm text-muted">
          /supporters/apply 가입 신청서로 접수된 목록입니다. 정원 {SUPPORTER_CAPACITY}명 · 접수{" "}
          {applications.length}건 (대기 {pendingCount} · 승인 {approvedCount})
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="rounded-2xl border border-line bg-card/40 p-10 text-center text-sm text-muted">
          아직 신청서가 없습니다.
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((r) => (
            <div key={r.id} className="rounded-2xl border border-line bg-card/40 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-lg font-bold text-ink">
                      {r.name || "-"}
                    </span>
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
                  </div>
                  <div className="mt-1 text-xs text-muted">신청 {fmt(r.created_at)}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {r.status !== "approved" ? (
                    <form action={approveSupporterApplication}>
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
                    <form action={rejectSupporterApplication}>
                      <input type="hidden" name="id" value={r.id} />
                      <button
                        type="submit"
                        className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink hover:border-red-400 hover:text-red-600"
                      >
                        반려
                      </button>
                    </form>
                  ) : null}
                  {r.status !== "pending" ? (
                    <form action={resetSupporterApplication}>
                      <input type="hidden" name="id" value={r.id} />
                      <button
                        type="submit"
                        className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
                      >
                        대기로
                      </button>
                    </form>
                  ) : null}
                </div>
              </div>

              <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    연락처
                  </dt>
                  <dd className="text-ink/90">{r.contact || "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    이메일
                  </dt>
                  <dd className="text-ink/90">{r.email || "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    GCM과의 관계
                  </dt>
                  <dd className="text-ink/90">
                    {r.relation === "기타" ? r.relation_other || "기타" : r.relation || "-"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    추천인
                  </dt>
                  <dd className="text-ink/90">{r.referrer || "-"}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    관심 분야
                  </dt>
                  <dd className="text-ink/90">
                    {r.interests && r.interests.length ? r.interests.join(", ") : "-"}
                  </dd>
                </div>
                {r.reason ? (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      신청 사유
                    </dt>
                    <dd className="whitespace-pre-wrap text-ink/90">{r.reason}</dd>
                  </div>
                ) : null}
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    동의 항목
                  </dt>
                  <dd className="text-ink/90">
                    회비 {r.agree_fee ? "O" : "X"} · 시작 {r.agree_start ? "O" : "X"} · 운영{" "}
                    {r.agree_operation ? "O" : "X"} · 개인정보 {r.agree_privacy ? "O" : "X"}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
