import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { GlobalCareerTrackFull } from "@/components/sections/GlobalCareerTrackFull";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "GCM 글로벌 커리어 트랙 — One Journey. Every Stage. | GCM 테니스 아카데미",
      en: "GCM Global Career Track — One Journey. Every Stage. | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "만 6세 유소년부터 대학생·현역 선수까지, 연령이 아니라 성장 단계에서 출발하는 GCM의 전 생애 성장·진로 지원 체계. 경기력·학업·언어·국제 경험과 미래 진로를 연결합니다.",
      en: "GCM's lifelong growth and career system — starting from a player's stage, not their age. From juniors aged six to university students and current players, connecting performance, academics, language, international experience, and future direction.",
    }),
    path: "/global-career-track",
  });
}

export default function GlobalCareerTrackPage() {
  return (
    <div className="pt-16">
      <GlobalCareerTrackFull />
    </div>
  );
}
