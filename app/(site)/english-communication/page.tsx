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
      ko: "English & Communication | GCM 테니스 아카데미",
      en: "English & Communication | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "자체 영어 워크북, 실전 회화, 발표, 자기소개, 인터뷰와 글로벌 커뮤니케이션.",
      en: "GCM's own English workbook, practical conversation, presentations, self-introductions, interviews and global communication.",
    }),
    path: "/english-communication",
  });
}

export default async function EnglishCommunicationPage() {
  const locale = await getLocale();
  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, { ko: "English & Communication", en: "English & Communication" })}
        path="/english-communication"
      />

      {/* HERO */}
      <Section tone="court">
        <div className="max-w-4xl">
          <SectionHeading
            onCourt
            eyebrow="English & Communication"
            title={pick(locale, { ko: "영어와 글로벌 커뮤니케이션", en: "English & Global Communication" })}
            lead={pick(locale, {
              ko: "자체 영어 워크북, 실전 회화, 발표, 자기소개, 인터뷰와 글로벌 커뮤니케이션.",
              en: "GCM's own English workbook, practical conversation, presentations, self-introductions, interviews and global communication.",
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
