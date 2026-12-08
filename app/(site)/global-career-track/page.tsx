import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { SITE_URL } from "@/lib/site-url";
import { PageJsonLd } from "@/components/PageJsonLd";
import { GlobalCareerTrackFull } from "@/components/sections/GlobalCareerTrackFull";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "GCM 글로벌 커리어 트랙 — One Journey. Every Stage. | GCM 테니스 아카데미",
      en: "GCM Global Career Track — One Journey. Every Stage. | GCM Tennis Academy",
      zh: "GCM 全球职业路径 — One Journey. Every Stage. | GCM Tennis Academy",
      ja: "GCM グローバル・キャリア・トラック — One Journey. Every Stage. | GCM Tennis Academy",
      it: "GCM Global Career Track — One Journey. Every Stage. | GCM Tennis Academy",
      fr: "GCM Global Career Track — One Journey. Every Stage. | GCM Tennis Academy",
      es: "GCM Global Career Track — One Journey. Every Stage. | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "만 6세 유소년부터 대학생·현역 선수까지, 연령이 아니라 성장 단계에서 출발하는 GCM의 전 생애 성장·진로 지원 체계. 경기력·학업·언어·국제 경험과 미래 진로를 연결합니다.",
      en: "GCM's lifelong growth and career system — starting from a player's stage, not their age. From juniors aged six to university students and current players, connecting performance, academics, language, international experience, and future direction.",
      zh: "从六岁的少儿到大学生与现役选手，GCM 的全生涯成长与发展支持体系以成长阶段而非年龄为起点，连接竞技、学业、语言、国际经验与未来方向。",
      ja: "6歳の子どもから大学生・現役選手まで。年齢ではなく成長段階から始まるGCMの生涯にわたる成長・キャリア支援体系。競技力・学業・言語・国際経験と将来の方向をつなぎます。",
      it: "Dai bambini di sei anni agli universitari e ai giocatori in attività: il sistema di crescita e carriera per tutta la vita di GCM parte dalla fase, non dall'età, e collega rendimento, studio, lingua, esperienza internazionale e direzione futura.",
      fr: "Des enfants de six ans aux étudiants et joueurs en activité : le système de développement et de carrière tout au long de la vie de GCM part de l'étape, non de l'âge, et relie performance, études, langue, expérience internationale et orientation future.",
      es: "Desde niños de seis años hasta universitarios y jugadores en activo: el sistema de crecimiento y carrera para toda la vida de GCM parte de la etapa, no de la edad, y conecta rendimiento, estudios, idioma, experiencia internacional y dirección futura.",
    }),
    path: "/global-career-track",
  });
}

export default async function GlobalCareerTrackPage() {
  const locale = await getLocale();

  // AEO: 프로그램 자체를 구조화 데이터로 선언 (학력/입학 보장 표현은 배제).
  const programLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    name: pick(locale, {
      ko: "GCM 글로벌 커리어 트랙",
      en: "GCM Global Career Track",
      zh: "GCM 全球职业路径",
      ja: "GCM グローバル・キャリア・トラック",
      it: "GCM Global Career Track",
      fr: "GCM Global Career Track",
      es: "GCM Global Career Track",
    }),
    alternateName: "One Journey. Every Stage.",
    url: `${SITE_URL}/global-career-track`,
    description: pick(locale, {
      ko: "만 6세 유소년부터 대학생·현역 선수까지, 연령이 아니라 성장 단계에서 출발하는 GCM의 전 생애 성장·진로 지원 체계. 경기력·학업·언어·국제 경험과 미래 진로를 연결한다.",
      en: "GCM's lifelong growth and career system that starts from a player's stage rather than their age — from juniors aged six to university students and current players — connecting performance, academics, language, international experience, and future direction.",
      zh: "从六岁的少儿到大学生与现役选手，GCM 以成长阶段而非年龄为起点的全生涯成长与发展支持体系，连接竞技、学业、语言、国际经验与未来方向。",
      ja: "6歳の子どもから大学生・現役選手まで、年齢ではなく成長段階から始まるGCMの生涯にわたる成長・キャリア支援体系。競技力・学業・言語・国際経験と将来の方向をつなぐ。",
      it: "Il sistema di crescita e carriera per tutta la vita di GCM, che parte dalla fase e non dall'età — dai bambini di sei anni agli universitari e ai giocatori in attività — collegando rendimento, studio, lingua, esperienza internazionale e direzione futura.",
      fr: "Le système de développement et de carrière tout au long de la vie de GCM, qui part de l'étape et non de l'âge — des enfants de six ans aux étudiants et joueurs en activité — reliant performance, études, langue, expérience internationale et orientation future.",
      es: "El sistema de crecimiento y carrera para toda la vida de GCM, que parte de la etapa y no de la edad —desde niños de seis años hasta universitarios y jugadores en activo— conectando rendimiento, estudios, idioma, experiencia internacional y dirección futura.",
    }),
    provider: {
      "@type": "EducationalOrganization",
      name: "GCM 테니스 아카데미",
      url: SITE_URL,
    },
    typicalAgeRange: "6-",
    occupationalCategory: [
      "Professional tennis player",
      "Collegiate student-athlete",
      "Sports industry professional",
      "Tennis coach",
    ],
  };

  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, {
          ko: "글로벌 커리어 트랙",
          en: "Global Career Track",
          zh: "全球职业路径",
          ja: "グローバル・キャリア・トラック",
          it: "Global Career Track",
          fr: "Global Career Track",
          es: "Global Career Track",
        })}
        path="/global-career-track"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(programLd) }}
      />
      <GlobalCareerTrackFull />
    </div>
  );
}
