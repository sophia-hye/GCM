import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { Section, SectionHeading } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "Student-Athlete Balance | GCM 테니스 아카데미",
      en: "Student-Athlete Balance | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "훈련과 학업의 병행, 일정 관리, 학습 습관 및 개인별 준비 계획.",
      en: "Balancing training and study — schedule management, learning habits and a personalized preparation plan.",
    }),
    path: "/student-athlete-balance",
  });
}

export default async function StudentAthleteBalancePage() {
  const locale = await getLocale();
  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, { ko: "Student-Athlete Balance", en: "Student-Athlete Balance" })}
        path="/student-athlete-balance"
      />

      {/* HERO */}
      <Section tone="court">
        <div className="max-w-4xl">
          <SectionHeading
            onCourt
            eyebrow="Student-Athlete Balance"
            title={pick(locale, { ko: "훈련과 학업의 균형", en: "Student-Athlete Balance" })}
            lead={pick(locale, {
              ko: "훈련과 학업의 병행, 일정 관리, 학습 습관 및 개인별 준비 계획.",
              en: "Balancing training and study — schedule management, learning habits and a personalized preparation plan.",
            })}
            wideLead
          />
        </div>
      </Section>

      {/* TODO: 상세 콘텐츠 추가 예정 */}
      <Section tone="muted">
        <p className="text-muted">{pick(locale, { ko: "상세 내용은 곧 공개됩니다.", en: "Details coming soon." })}</p>
      </Section>
    </div>
  );
}
