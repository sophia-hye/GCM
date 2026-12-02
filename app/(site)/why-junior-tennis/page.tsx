import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { WhyJuniorTennis } from "@/components/sections/WhyJuniorTennis";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "왜 유소년에게 테니스인가 — AI 시대의 실전 역량 | GCM 테니스 아카데미",
      en: "Why Junior Tennis — Work Intelligence for the AI Era | GCM Tennis Academy",
      zh: "为什么青少年要打网球 — AI 时代的实战素养 | GCM Tennis Academy",
      ja: "なぜ、ジュニアにテニスなのか — AI時代の実践力 | GCM Tennis Academy",
      it: "Perché il tennis giovanile — competenze reali per l'era dell'IA | GCM Tennis Academy",
      fr: "Pourquoi le tennis junior — des compétences réelles pour l'ère de l'IA | GCM Tennis Academy",
      es: "Por qué el tenis juvenil — competencias reales para la era de la IA | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "AI 시대, 선수를 만들기 위해서가 아니라 스스로 판단하고 결과에 승복하는 실전 역량(Work Intelligence)을 기르기 위해 아이에게 테니스를 권하는 이유.",
      en: "In the AI era, why we guide children to tennis — not to make players, but to build the Work Intelligence to judge for themselves and accept the outcome.",
      zh: "在 AI 时代，我们引导孩子打网球，不是为了培养选手，而是为了培养独立判断、坦然接受结果的实战素养（Work Intelligence）。",
      ja: "AI時代に、選手にするためではなく、自ら判断し結果を受け入れる実践力（Work Intelligence）を育むために、子どもにテニスを勧める理由。",
      it: "Nell'era dell'IA, perché guidiamo i bambini al tennis: non per formare atleti, ma per costruire la Work Intelligence che permette di decidere da sé e accettare l'esito.",
      fr: "À l'ère de l'IA, pourquoi nous orientons les enfants vers le tennis : non pour en faire des joueurs, mais pour développer la Work Intelligence qui permet de décider par soi-même et d'accepter le résultat.",
      es: "En la era de la IA, por qué guiamos a los niños al tenis: no para formar jugadores, sino para desarrollar la Work Intelligence de decidir por sí mismos y aceptar el resultado.",
    }),
    path: "/why-junior-tennis",
  });
}

export default function WhyJuniorTennisPage() {
  return (
    <div className="pt-16">
      <WhyJuniorTennis />
    </div>
  );
}
