import { createClient } from "@/lib/supabase/server";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { DEFAULT_WORKBOOK, type Workbook, type WorkbookStatus } from "@/lib/workbook";
import { RequestWorkbookButton } from "@/components/RequestWorkbookButton";

/**
 * 로그인 회원용 워크북 카드 — 다운로드 요청/승인 상태에 따라 버튼이 달라진다.
 * - 미요청/반려: '다운로드 요청' 버튼
 * - 승인 대기: '승인 대기 중' 표시
 * - 승인됨: '다운로드' 링크(/api/workbook/download 에서 서명 URL 로 리다이렉트)
 */
export async function WorkbookRequestCard({ workbook = DEFAULT_WORKBOOK }: { workbook?: Workbook }) {
  const locale = await getLocale();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let status: WorkbookStatus = "none";
  let note: string | null = null;
  if (user) {
    const { data } = await supabase
      .from("gcm_workbook_requests")
      .select("status, note")
      .eq("user_id", user.id)
      .eq("workbook_slug", workbook.slug)
      .maybeSingle();
    if (data) {
      status = data.status as WorkbookStatus;
      note = data.note ?? null;
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-court/10">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-court"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M4 5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
            <path d="M13 3v5h5" />
          </svg>
        </span>
        <div>
          <h3 className="break-keep font-display text-lg font-bold leading-snug text-ink">
            {pick(locale, { ko: "GCM 선수 전용 워크북", en: "GCM player-only workbook" })}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-muted">{pick(locale, workbook.title)}</p>
        </div>
      </div>

      <p className="mt-4 break-keep text-sm leading-relaxed text-ink/80">
        {pick(locale, workbook.desc)}
      </p>

      <div className="mt-5">
        {status === "approved" ? (
          <a
            href={`/api/workbook/download?slug=${workbook.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-court px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {pick(locale, { ko: "워크북 다운로드", en: "Download workbook" })}
            <span aria-hidden>↓</span>
          </a>
        ) : status === "pending" ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-court/40 bg-court/[0.06] px-5 py-2.5 text-sm font-semibold text-court">
            <span
              className="h-2 w-2 animate-pulse rounded-full bg-court"
              aria-hidden
            />
            {pick(locale, {
              ko: "승인 대기 중 — 관리자 승인 후 다운로드할 수 있습니다",
              en: "Awaiting approval — you can download once an admin approves",
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {status === "rejected" ? (
              <p className="break-keep text-sm text-red-600">
                {pick(locale, {
                  ko: "이전 요청이 반려되었습니다. 다시 요청하실 수 있습니다.",
                  en: "Your previous request was declined. You may request again.",
                })}
                {note ? ` (${note})` : ""}
              </p>
            ) : null}
            <RequestWorkbookButton
              slug={workbook.slug}
              label={pick(locale, { ko: "다운로드 요청", en: "Request download" })}
              pendingLabel={pick(locale, { ko: "요청 중...", en: "Requesting..." })}
            />
            <p className="break-keep text-xs leading-relaxed text-muted">
              {pick(locale, {
                ko: "요청하시면 관리자 승인 후 다운로드 버튼이 활성화됩니다.",
                en: "After you request, the download button activates once an admin approves.",
              })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
