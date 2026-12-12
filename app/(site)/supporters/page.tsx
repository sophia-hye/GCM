import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getSupporterAccess } from "@/lib/supporters";
import { SupportersContent } from "@/components/sections/SupportersContent";
import { SupporterWatermark } from "@/components/SupporterWatermark";
import { RequestSupporterButton } from "@/components/RequestSupporterButton";
import { SupportersFunding } from "@/components/SupportersFunding";
import { getSupporterApplicationCount, SUPPORTER_CAPACITY } from "@/lib/supporters-apply";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const base = await pageMetadata({
    title: pick(locale, {
      ko: "Supporters | GCM 테니스 아카데미",
      en: "Supporters | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "GCM 공식 서포터즈 — 주니어 엘리트 선수를 응원하는 따뜻한 어른들의 동행. 로그인 후 관리자 승인을 받은 서포터즈에게만 공개됩니다.",
      en: "GCM Official Supporters — a members-only program. Visible to approved supporters after login.",
    }),
    path: "/supporters",
  });
  // 회원 전용 페이지: 검색엔진 색인 제외
  return { ...base, robots: { index: false, follow: false } };
}

/** 로그인/승인 전 공개 안내(티저) 래퍼 */
function Gate({
  children,
  count,
  applyHref,
  applyLabel,
  applyNote,
}: {
  children?: React.ReactNode;
  /** 신청 현황(펀딩 바). undefined면 표시하지 않음(백엔드 미설정 등) */
  count?: number;
  /** 서포터즈 신청 버튼 링크. 로그인 상태에 따라 가입 신청/로그인으로 분기 */
  applyHref?: string;
  /** 서포터즈 신청 버튼 문구(로그인 상태에 따라 분기) */
  applyLabel?: string;
  /** 버튼 아래 보조 안내 문구 */
  applyNote?: string;
}) {
  return (
    <div className="supporters-vip pt-16">
      <section className="relative overflow-hidden bg-[#0d0c0a]">
        {/* 배경 이미지: 분위기용으로 깊게 가라앉힘(기밀문서 톤) */}
        <Image
          src="/img/supporters-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none select-none object-cover object-center opacity-25 grayscale"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d0c0a]/85 via-[#0d0c0a]/70 to-[#0d0c0a]"
        />
        {/* 미세 그리드 — 암호/도큐먼트 질감 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #c9a877 1px, transparent 1px), linear-gradient(to bottom, #c9a877 1px, transparent 1px)",
            backgroundSize: "46px 46px",
          }}
        />
        <div className="relative mx-auto max-w-2xl px-5 py-28 text-center sm:px-8 sm:py-36">
          {/* 기밀 · 초대 전용 메타 */}
          <div className="mx-auto flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#c9a877]">
            <LockGlyph />
            <span>Members Only · 초대 전용</span>
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.35em] text-white/40">
            GCM Supporters · 전국 한정 {SUPPORTER_CAPACITY}석
          </p>
          <h1 className="mt-5 break-keep font-display text-3xl font-bold leading-tight text-white sm:text-[2.6rem]">
            초대받은 이들만의 자리
          </h1>
          <p className="mx-auto mt-5 max-w-xl break-keep leading-relaxed text-white/65">
            GCM 서포터즈는 추천과 검증을 거친 분들만 합류하는 전국 한정 {SUPPORTER_CAPACITY}인
            멤버십입니다. 안내는 <b className="font-semibold text-white/90">로그인 후 승인</b>된
            분에게만 공개됩니다.
          </p>
          {children ? <div className="mt-8">{children}</div> : null}

          {typeof count === "number" || (applyHref && applyLabel) ? (
            <div className="mt-12 space-y-6">
              {typeof count === "number" ? <SupportersFunding count={count} /> : null}
              {applyHref && applyLabel ? (
                <div>
                  <VipButton href={applyHref}>{applyLabel}</VipButton>
                  {applyNote ? (
                    <p className="mx-auto mt-3 max-w-md break-keep text-xs text-white/45">
                      {applyNote}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

/** 골드 초대장 CTA — 게이트/본문 공통 */
function VipButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a877] px-8 py-3.5 text-sm font-semibold text-[#1a1610] shadow-[0_8px_30px_-8px_rgba(201,168,119,0.5)] transition-colors hover:bg-[#d8bd8c]"
    >
      {children}
    </Link>
  );
}

/** 자물쇠 글리프 — 기밀/보안 느낌 */
function LockGlyph() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="text-[#c9a877]"
    >
      <rect x="4" y="10.5" width="16" height="10.5" rx="2" fill="currentColor" opacity="0.9" />
      <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default async function SupportersPage() {
  // 백엔드 미설정 환경(개발 placeholder) — 안내만 노출
  if (!isSupabaseConfigured()) {
    return (
      <Gate>
        <p className="text-sm text-white/70">서포터즈 안내는 로그인 연동 후 제공됩니다.</p>
      </Gate>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 서포터즈 가입 신청 버튼 — 로그인 상태에 따라 하나로 통일
  // 비로그인: 로그인 후 서포터즈 페이지로 복귀 / 로그인: 바로 신청 폼으로
  const loggedIn = Boolean(user);
  const applyHref = loggedIn ? "/supporters/apply" : "/login?next=/supporters";
  const applyLabel = loggedIn ? "GCM 서포터즈 가입 신청하기" : "로그인하고 서포터즈 신청하기";
  const applyNote = loggedIn
    ? "가입 신청 후 신청 현황을 확인하실 수 있어요."
    : "로그인 후 가입 신청서를 작성하실 수 있어요. 처음이시면 로그인 페이지에서 회원가입도 가능합니다.";

  // 1) 비로그인 → 로그인 유도(현황은 비공개)
  if (!user) {
    return (
      <Gate applyHref={applyHref} applyLabel={applyLabel} applyNote={applyNote} />
    );
  }

  // 신청 현황(금액·인원)은 '가입 신청서를 낸 사람'과 관리자에게만 공개한다.
  const { data: myApplication } = await supabase
    .from("gcm_supporter_applications")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();
  const hasApplied = Boolean(myApplication);

  const access = await getSupporterAccess(supabase, user.id);
  const showFunding = hasApplied || access.isAdmin;
  const fundingCount = showFunding
    ? await getSupporterApplicationCount(supabase)
    : undefined;

  // 2) 승인됨(또는 관리자) → 본문 + 워터마크
  if (access.canView) {
    const label = user.email || `회원 ${user.id.slice(0, 8)}`;
    return (
      <div className="supporters-vip relative pt-16">
        <SupporterWatermark label={label} />
        {/* 열람 고지 */}
        <div className="border-b border-line bg-court/[0.06]">
          <div className="mx-auto max-w-5xl px-5 py-3 sm:px-8">
            <p className="break-keep text-xs leading-relaxed text-court">
              이 페이지는 <b>승인된 서포터즈 전용</b>입니다. 화면에는 회원님의 식별 정보
              (<b>{label}</b>)가 표시되며, 캡처 후 외부로 유출될 경우 유포자를 추적할 수 있습니다.
              {access.isAdmin ? " (관리자 미리보기)" : ""}
            </p>
          </div>
        </div>
        <SupportersContent
          afterHero={
            showFunding ? (
              <div className="bg-base">
                <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
                  <SupportersFunding count={fundingCount ?? 0} />
                </div>
              </div>
            ) : undefined
          }
          ctaButton={<VipButton href={applyHref}>{applyLabel}</VipButton>}
        />
      </div>
    );
  }

  // 3) 승인 대기 중
  if (access.status === "pending") {
    return (
      <Gate
        count={fundingCount}
        applyHref={applyHref}
        applyLabel={applyLabel}
        applyNote={applyNote}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" aria-hidden />
          승인 대기 중 — 관리자 승인 후 열람할 수 있습니다
        </div>
        <p className="mt-4 text-sm text-white/70">
          신청이 접수되었습니다. 관리자가 승인하면 이 페이지에서 바로 안내를 확인하실 수 있습니다.
        </p>
      </Gate>
    );
  }

  // 4) 미신청 / 반려 → 열람 신청
  return (
    <Gate
      count={fundingCount}
      applyHref={applyHref}
      applyLabel={applyLabel}
      applyNote={applyNote}
    >
      {access.status === "rejected" ? (
        <p className="mb-4 break-keep text-sm text-white/80">
          이전 신청이 반려되었습니다. 다시 신청하실 수 있습니다.
          {access.note ? ` (${access.note})` : ""}
        </p>
      ) : null}
      <RequestSupporterButton label="서포터즈 열람 신청" pendingLabel="신청 중..." />
      <p className="mt-4 break-keep text-sm text-white/70">
        신청하시면 관리자 승인 후 서포터즈 안내 전체를 열람하실 수 있습니다.
      </p>
    </Gate>
  );
}
