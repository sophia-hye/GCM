import { Button } from "@/components/ui";

/**
 * 비로그인 사용자에게 보여줄 "회원 전용" 잠금 패널.
 * 로그인 후 공개되는 콘텐츠 자리에 노출한다.
 */
export function LockedPanel({
  title,
  desc,
  items,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  desc: string;
  /** 자물쇠 아래로 흐릿하게 미리 보일 항목 라벨들. */
  items?: string[];
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-court/30 bg-court/5 p-8 sm:p-10">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-court/10 text-court">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>
        <h3 className="mt-5 break-keep font-display text-xl font-bold text-court-bright">{title}</h3>
        <p className="mt-3 break-keep text-sm leading-relaxed text-muted">{desc}</p>

        {items && items.length > 0 ? (
          <ul className="mt-6 w-full space-y-2.5 text-left" aria-hidden="true">
            {items.map((it) => (
              <li
                key={it}
                className="flex items-center gap-2.5 rounded-lg border border-line bg-base/50 px-4 py-3 text-sm text-ink/70"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-muted"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span className="blur-[3px] select-none">{it}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-7">
          <Button href={ctaHref} variant="court">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
