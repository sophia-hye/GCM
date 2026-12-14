import { Section, SectionHeading } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

// 갤러리 "GCM 전용 코트장 시설"과 동일한 6장 — 순서 그대로, 잘림 없이 세로로.
// 설립배경(/about) 하단과 성인 전술반(/amateur)에서 함께 쓴다.
const IMAGES = [
  "/img/about-court/1.webp",
  "/img/about-court/2.webp",
  "/img/about-court/3.webp",
  "/img/about-court/4.webp",
  "/img/about-court/5.webp",
  "/img/about-court/6.webp",
];

export async function CourtFacility() {
  const locale = await getLocale();
  const title = pick(locale, {
    ko: "GCM 전용 코트장 시설",
    en: "GCM Dedicated Court Facility",
    zh: "GCM 专用球场设施",
    ja: "GCM 専用コート施設",
    it: "Struttura dei campi dedicati GCM",
    fr: "Installations des courts dédiés GCM",
    es: "Instalaciones de las pistas exclusivas GCM",
  });
  const lead = pick(locale, {
    ko: "선수의 성장을 위해 설계된 GCM 전용 코트장과 시설을 소개합니다.",
    en: "A look at the GCM dedicated courts and facilities designed for athlete growth.",
    zh: "介绍为选手成长而设计的 GCM 专用球场与设施。",
    ja: "選手の成長のために設計された GCM 専用コートと施設をご紹介します。",
    it: "Uno sguardo ai campi e alle strutture dedicate GCM progettati per la crescita degli atleti.",
    fr: "Découvrez les courts et installations dédiés GCM conçus pour la progression des joueurs.",
    es: "Un vistazo a las pistas e instalaciones exclusivas GCM diseñadas para el crecimiento de los jugadores.",
  });

  return (
    <Section id="court-facility">
      <SectionHeading eyebrow="Facility" title={title} lead={lead} />
      <div className="mx-auto mt-10 max-w-3xl space-y-6">
        {IMAGES.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`${title} ${i + 1}`}
            loading="lazy"
            className="w-full rounded-2xl border border-line bg-court-deep"
          />
        ))}
      </div>
    </Section>
  );
}
