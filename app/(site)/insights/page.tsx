import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { Insights } from "@/components/sections/Insights";

export async function generateMetadata(): Promise<import("next").Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "인사이트 | GCM 테니스 아카데미",
      en: "Insights | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "WEF·NCAA·UTR 등 신뢰할 수 있는 기관의 자료로 읽는 테니스 교육의 가치와 글로벌 진로 근거.",
      en: "The value of tennis education and the evidence for global career paths, read through trusted institutions such as the WEF, NCAA, and UTR.",
    }),
    path: "/insights",
  });
}

export default function InsightsPage() {
  return (
    <div className="pt-16">
      <Insights />
    </div>
  );
}
