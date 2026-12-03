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
      zh: "洞察 | GCM 网球学院",
      ja: "インサイト | GCM テニスアカデミー",
      it: "Insights | GCM Tennis Academy",
      fr: "Insights | GCM Tennis Academy",
      es: "Insights | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "WEF·NCAA·UTR 등 신뢰할 수 있는 기관의 자료로 읽는 테니스 교육의 가치와 글로벌 진로 근거.",
      en: "The value of tennis education and the evidence for global career paths, read through trusted institutions such as the WEF, NCAA, and UTR.",
      zh: "通过 WEF、NCAA、UTR 等可信机构的资料，解读网球教育的价值与全球进路的依据。",
      ja: "WEF・NCAA・UTRなど信頼できる機関の資料で読み解く、テニス教育の価値とグローバルな進路の根拠。",
      it: "Il valore dell'educazione tennistica e le basi per i percorsi professionali globali, letti attraverso istituzioni affidabili come WEF, NCAA e UTR.",
      fr: "La valeur de l'éducation par le tennis et les fondements des parcours professionnels mondiaux, à la lumière d'institutions fiables telles que le WEF, la NCAA et l'UTR.",
      es: "El valor de la educación a través del tenis y los fundamentos de las trayectorias profesionales globales, leídos a través de instituciones fiables como el WEF, la NCAA y el UTR.",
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
