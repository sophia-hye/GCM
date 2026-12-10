import Image from "next/image";
import { Link } from "@/components/i18n/Link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "lime" | "court" | "outline" | "outline-light" | "white" | "link";
  className?: string;
};

export function Button({
  children,
  href,
  variant = "lime",
  className = "",
}: ButtonProps) {
  // 외부 링크(http/https)는 새 탭으로 연다.
  const ext = /^https?:\/\//.test(href)
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
  if (variant === "link") {
    return (
      <Link
        href={href}
        {...ext}
        className={`group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-court ${className}`}
      >
        <span className="link-underline pb-0.5">{children}</span>
        <span className="transition-transform group-hover:translate-x-0.5">→</span>
      </Link>
    );
  }

  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-[transform,box-shadow,background-color,filter,border-color] duration-200 hover:-translate-y-0.5";
  const variants: Record<string, string> = {
    lime: "bg-lime text-white shadow-[0_12px_30px_-18px_rgba(156,58,32,0.75)] hover:shadow-[0_18px_38px_-18px_rgba(156,58,32,0.8)] hover:brightness-105",
    court:
      "bg-court text-white shadow-[0_12px_30px_-18px_rgba(156,58,32,0.75)] hover:shadow-[0_18px_38px_-18px_rgba(156,58,32,0.8)] hover:bg-court-deep",
    outline: "border border-line text-ink hover:border-court hover:text-court",
    "outline-light": "border border-white/40 text-white hover:bg-white/10",
    // 어두운/court 배경 위 1차 CTA — 흰 pill 로 확실한 대비
    white: "bg-white text-court shadow-[0_12px_30px_-18px_rgba(0,0,0,0.55)] hover:bg-white/90",
  };
  return (
    <Link href={href} {...ext} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-court/50 bg-court/10 px-3 py-1 text-xs font-semibold text-court-bright">
      {children}
    </span>
  );
}

export function Eyebrow({
  children,
  onDark = false,
  rule = false,
  plain = false,
}: {
  children: ReactNode;
  onDark?: boolean;
  /** 앞에 에디토리얼 헤어라인을 둔다(좌측 정렬 헤딩 전용). */
  rule?: boolean;
  /** 대문자 변환(uppercase)을 끄고 원문 대소문자를 그대로 둔다. */
  plain?: boolean;
}) {
  const cls = `font-display text-xs font-bold tracking-[0.25em] ${
    plain ? "" : "uppercase "
  }${onDark ? "text-white/75" : "text-court-bright"}`;
  if (rule) {
    return (
      <p className={`flex items-center gap-3 ${cls}`}>
        <span
          aria-hidden
          className={`h-px w-7 shrink-0 ${onDark ? "bg-white/40" : "bg-court/50"}`}
        />
        {children}
      </p>
    );
  }
  return <p className={cls}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = false,
  nowrap = false,
  wideLead = false,
  onCourt = false,
  plainEyebrow = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  center?: boolean;
  /** 데스크탑(lg+)에서 제목을 한 줄로 유지 */
  nowrap?: boolean;
  /** 설명(lead)의 폭 제한(max-w-2xl)을 풀어 넓은 화면에서 한 줄로 유지 */
  wideLead?: boolean;
  /** 어두운 court 배경 위에 놓일 때 eyebrow/lead 색을 밝게 전환 */
  onCourt?: boolean;
  /** eyebrow 대문자 변환을 끄고 원문 대소문자를 유지 */
  plainEyebrow?: boolean;
}) {
  return (
    <div className={center ? "mx-auto text-center" : ""}>
      {eyebrow ? (
        <Eyebrow onDark={onCourt} rule={!center} plain={plainEyebrow}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={`mt-4 break-keep font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl ${
          nowrap ? "lg:whitespace-nowrap" : ""
        }`}
      >
        {typeof title === "string" ? <SplitText text={title} /> : title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 whitespace-pre-line break-keep text-lg leading-relaxed ${
            onCourt ? "text-white/85" : "text-muted"
          } ${wideLead ? "" : "max-w-2xl"} ${center ? "mx-auto" : ""}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
  tone = "default",
  lines = false,
  reveal = true,
  bgImage,
  bgImageAlt = "",
  compact = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "court";
  lines?: boolean;
  reveal?: boolean;
  /** 섹션 전체를 덮는 배경 이미지(풀블리드). 설정 시 좌→우 스크림으로 글자 가독성을 확보한다. */
  bgImage?: string;
  bgImageAlt?: string;
  /** 섹션 상하 여백을 줄인다(섹션 간 간격 축소). */
  compact?: boolean;
}) {
  const toneCls =
    tone === "muted"
      ? "bg-card/40"
      : tone === "court"
        ? "bg-court-gradient text-white"
        : "";

  const padY = compact ? "py-16 sm:py-24" : "py-24 sm:py-36";

  const linesColor = tone === "court" ? "text-white/10" : "text-court/[0.06]";

  return (
    <section
      id={id}
      className={`relative scroll-mt-20 overflow-hidden ${padY} ${toneCls} ${className}`}
    >
      {bgImage ? (
        <>
          <Image
            src={bgImage}
            alt={bgImageAlt}
            fill
            priority
            sizes="100vw"
            className="pointer-events-none select-none object-cover"
          />
          {/* 좌→우 스크림: 왼쪽 텍스트 영역을 어둡게, 오른쪽 이미지는 살린다 */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
          />
        </>
      ) : null}
      {lines ? (
        <CourtLines
          className={`pointer-events-none absolute -right-16 top-0 h-full w-2/3 ${linesColor}`}
        />
      ) : null}
      <Container className="relative">
        {reveal ? <Reveal>{children}</Reveal> : children}
      </Container>
    </section>
  );
}

/** 테니스 코트 라인 SVG — 배경 장식 */
export function CourtLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="40" y="30" width="320" height="540" />
      <line x1="40" y1="300" x2="360" y2="300" />
      <rect x="40" y="150" width="320" height="300" />
      <line x1="200" y1="150" x2="200" y2="450" />
      <line x1="200" y1="30" x2="200" y2="60" />
      <line x1="200" y1="540" x2="200" y2="570" />
    </svg>
  );
}
