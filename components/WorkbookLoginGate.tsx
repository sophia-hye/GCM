import { Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, localePrefix } from "@/lib/i18n-pick";
import { DEFAULT_WORKBOOK, type Workbook } from "@/lib/workbook";

/**
 * 비회원용 워크북 게이트 — 윈터 트레이닝 전체 내용은 누구나 볼 수 있지만,
 * 워크북 다운로드는 로그인(비회원은 회원가입)해야 '요청'할 수 있다.
 * next 파라미터로 로그인/가입 후 다시 이 페이지로 복귀한다.
 */
export async function WorkbookLoginGate({ workbook = DEFAULT_WORKBOOK }: { workbook?: Workbook }) {
  const locale = await getLocale();

  const lp = localePrefix(locale);
  const here = `${lp}/elite-program/winter-training`;
  const signupHref = `/signup?next=${encodeURIComponent(here)}`;
  const loginHref = `/login?next=${encodeURIComponent(here)}`;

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

      <div className="mt-5 flex flex-col gap-3">
        <Button href={loginHref} variant="court">
          {pick(locale, {
            ko: "로그인하고 다운로드 요청하기",
            en: "Log in to request a download",
          })}
        </Button>
        <Button href={signupHref} variant="link">
          {pick(locale, {
            ko: "아직 회원이 아니신가요? 회원가입",
            en: "Not a member yet? Sign up",
          })}
        </Button>
        <p className="break-keep text-xs leading-relaxed text-muted">
          {pick(locale, {
            ko: "워크북은 로그인 후 다운로드를 요청하고, 관리자 승인을 받으면 내려받을 수 있습니다.",
            en: "After logging in you can request the workbook; it becomes downloadable once an admin approves.",
          })}
        </p>
      </div>
    </div>
  );
}
