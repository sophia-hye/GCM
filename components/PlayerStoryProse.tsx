import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import { team } from "@/lib/site-data";
import { pick, type Locale } from "@/lib/i18n-pick";

/**
 * 스토리 본문 렌더러.
 * - 문단은 빈 줄로 구분.
 * - ">>" 로 시작하는 문단 → GCM 교육 가치/차별점 콜아웃(디자인 강조).
 * - "..." 로 감싼 문단 → 인용구.
 * - "[[logo:/경로|alt]]" 단독 문단 → 스폰서/브랜드 로고 배지.
 * - GCM 코치진 이름·호칭("코치님", "선생님" 등)은 본문 어디에 나와도 자동 강조.
 */

function buildCoachPattern(): RegExp {
  const names = (team as ReadonlyArray<{ name?: string; nameEn?: string }>)
    .flatMap((m) => [m.name, m.nameEn])
    .filter((x): x is string => !!x);
  const honorifics = ["코치님들", "코치님", "코치진", "코치", "선생님들", "선생님"];
  const tokens = [...names, ...honorifics]
    .map((t) => t.trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`(${tokens.join("|")})`, "g");
}

const COACH_RE = buildCoachPattern();

/** 코치진 이름·호칭을 강조 span 으로 감싼 노드 배열 반환 (split 캡처: 홀수 인덱스가 매치) */
function emphasizeCoaches(text: string): ReactNode[] {
  return text.split(COACH_RE).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-court">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function PlayerStoryProse({ text, locale }: { text: string; locale: Locale }) {
  const paras = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const calloutLabel = pick(locale, { ko: "GCM이 믿는 것", en: "What GCM Believes" });

  return (
    <div className="mt-5 space-y-5">
      {paras.map((p, i) => {
        if (p.startsWith("[[logo:") && p.endsWith("]]")) {
          const inner = p.slice("[[logo:".length, -2);
          const [src, alt] = inner.split("|").map((s) => s.trim());
          return (
            <figure key={i} className="flex flex-col gap-2.5">
              <figcaption className="font-display text-xs font-bold uppercase tracking-[0.2em] text-court-bright">
                {pick(locale, { ko: "스폰서십", en: "Sponsorship" })}
              </figcaption>
              <span className="flex w-full items-center justify-center rounded-2xl border border-line bg-white px-10 py-4">
                <Image
                  src={src}
                  alt={alt || "Sponsor"}
                  width={640}
                  height={288}
                  className="h-auto w-full max-w-[200px]"
                />
              </span>
            </figure>
          );
        }

        if (p.startsWith(">>")) {
          const body = p.replace(/^>>\s?/, "");
          return (
            <aside
              key={i}
              className="rounded-2xl border-l-4 border-court bg-court/[0.06] px-6 py-5"
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-court-bright">
                {calloutLabel}
              </p>
              <p className="mt-2 break-keep font-display text-lg font-semibold leading-relaxed text-ink">
                {emphasizeCoaches(body)}
              </p>
            </aside>
          );
        }

        const isQuote =
          (p.startsWith('"') || p.startsWith("“")) && (p.endsWith('"') || p.endsWith("”"));
        if (isQuote) {
          return (
            <blockquote
              key={i}
              className="break-keep border-l-4 border-court pl-5 font-display text-lg font-semibold leading-relaxed text-ink"
            >
              {emphasizeCoaches(p)}
            </blockquote>
          );
        }

        return (
          <p
            key={i}
            className="whitespace-pre-line break-keep text-base leading-loose text-ink/85"
          >
            {emphasizeCoaches(p)}
          </p>
        );
      })}
    </div>
  );
}
