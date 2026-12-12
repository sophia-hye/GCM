import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { pageMetadata } from "@/lib/page-metadata";
import { Container } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SupporterApplyForm } from "@/components/SupporterApplyForm";
import {
  SUPPORTER_MONTHLY_FEE,
  SUPPORTER_START_DATE,
  SUPPORTER_CAPACITY,
  formatWon,
} from "@/lib/supporters-apply";

export async function generateMetadata(): Promise<Metadata> {
  const base = await pageMetadata({
    title: "GCM 서포터즈 온라인 가입 신청서 | GCM 테니스 아카데미",
    description:
      "GCM 서포터즈 — 선수들의 꿈과 도전을 응원하고, 더 나은 성장 환경을 함께 만들어가는 공동체. 온라인 가입 신청서입니다.",
    path: "/supporters/apply",
  });
  return { ...base, robots: { index: false, follow: false } };
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="supporters-vip min-h-screen pt-16">
      <Container className="py-14 sm:py-20">
        <div className="mx-auto max-w-2xl">{children}</div>
      </Container>
    </div>
  );
}

/** 골드 초대장 CTA */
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

/** 상단 안내 카드 — 신청서 머리말 */
function IntroCard() {
  return (
    <div className="mb-8 overflow-hidden rounded-2xl border border-line bg-card/50">
      <div className="bg-court-gradient px-6 py-7 text-white">
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-white/80">
          GCM Supporters
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold">GCM 서포터즈 온라인 가입 신청서</h1>
        <p className="mt-1 text-sm font-semibold text-white/90">Global Champions Makers</p>
      </div>
      <div className="px-6 py-6">
        <p className="break-keep text-sm leading-relaxed text-ink/85">
          선수들의 꿈과 도전을 응원하고, 더 나은 성장 환경을 함께 만들어가는 GCM 서포터즈입니다.
        </p>
        <p className="mt-3 break-keep rounded-lg border border-court/20 bg-court/[0.04] px-4 py-3 text-xs leading-relaxed text-court">
          GCM 서포터즈는 추천과 검증을 거친 분들만 함께하는 <b>정원 {SUPPORTER_CAPACITY}명 한정</b>{" "}
          소수 정예 멤버십입니다. 신청해 주시면 확인 후 개별적으로 안내드리겠습니다.
        </p>
        <ul className="mt-4 space-y-1.5 text-sm text-ink/85">
          <li>
            · <b className="text-ink">월 정기 회비:</b> {formatWon(SUPPORTER_MONTHLY_FEE)}
          </li>
          <li>
            · <b className="text-ink">활동 시작일:</b> {SUPPORTER_START_DATE}
          </li>
          <li>
            · <b className="text-ink">운영 방향:</b> 선수 지원 및 훈련 환경 개선
          </li>
          <li>
            · <b className="text-ink">회계 운영:</b> 회원 중 회계 담당자를 선출하여 투명하게 관리
          </li>
        </ul>
      </div>
    </div>
  );
}

export default async function SupporterApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string }>;
}) {
  const { submitted } = await searchParams;

  if (!isSupabaseConfigured()) {
    return (
      <Shell>
        <p className="text-sm text-muted">가입 신청은 로그인 연동 후 제공됩니다.</p>
      </Shell>
    );
  }

  // 완료 안내 — 제출 직후(로그인 유지)
  if (submitted === "1") {
    return (
      <Shell>
        <div className="rounded-2xl border border-lime/40 bg-lime/10 p-8 text-center">
          <p className="font-display text-xl font-bold text-ink">
            GCM SUPPORTERS 가입 신청이 완료되었습니다!
          </p>
          <div className="mx-auto mt-5 max-w-md space-y-4 break-keep text-left text-sm leading-relaxed text-ink/85">
            <p>GCM 서포터즈는 단순한 후원 모임이 아닙니다.</p>
            <p>선수들이 꿈을 향해 도전하는 과정에 함께하고, 그들의 성장을 응원하는 공동체입니다.</p>
            <p>여러분의 작은 관심과 참여가 선수들에게는 큰 힘이 됩니다.</p>
            <p>가입 신청 확인 후 회비 납부 방법을 개별적으로 안내해 드리겠습니다.</p>
            <p className="font-semibold text-ink">
              활동 시작일: {SUPPORTER_START_DATE}
              <br />월 정기 회비: {formatWon(SUPPORTER_MONTHLY_FEE)}
            </p>
            <p>함께 응원하고, 함께 성장하겠습니다.</p>
            <p className="font-display font-bold text-court">GCM SUPPORTERS</p>
          </div>
          <div className="mt-7">
            <VipButton href="/supporters">서포터즈 페이지로</VipButton>
          </div>
        </div>
      </Shell>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 로그인 필요 — 신청 폼은 회원 전용
  if (!user) {
    redirect("/login?next=/supporters/apply");
  }

  // 1인 1신청 — 이미 신청한 경우 안내
  const { data: existing } = await supabase
    .from("gcm_supporter_applications")
    .select("id, status, created_at")
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    return (
      <Shell>
        <div className="rounded-2xl border border-line bg-card/50 p-8 text-center">
          <p className="font-display text-xl font-bold text-ink">
            이미 가입 신청을 하셨습니다
          </p>
          <p className="mx-auto mt-3 max-w-md break-keep text-sm leading-relaxed text-ink/80">
            신청이 정상적으로 접수되었습니다. 확인 후 회비 납부 방법을 개별적으로 안내해
            드리겠습니다. 함께해 주셔서 감사합니다.
          </p>
          <div className="mt-7">
            <VipButton href="/supporters">서포터즈 페이지로</VipButton>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <IntroCard />
      <SupporterApplyForm defaultEmail={user.email ?? ""} />
    </Shell>
  );
}
