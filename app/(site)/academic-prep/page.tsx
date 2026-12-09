import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { AcademicPrep } from "@/components/sections/AcademicPrep";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "GCM Academic Prep — 학업·진학 설계 | GCM 테니스 아카데미",
      en: "GCM Academic Prep — Academic & Admissions Planning | GCM Tennis Academy",
      zh: "GCM Academic Prep — 学业与升学规划 | GCM Tennis Academy",
      ja: "GCM Academic Prep — 学業・進学設計 | GCM Tennis Academy",
      it: "GCM Academic Prep — Pianificazione accademica e di ammissione | GCM Tennis Academy",
      fr: "GCM Academic Prep — Planification scolaire et d'admission | GCM Tennis Academy",
      es: "GCM Academic Prep — Planificación académica y de admisión | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "입단 선수의 학업·언어 역량을 정밀 진단하고, 1:1 영어 코칭과 미국·영국·캐나다 온라인 고교 졸업장·대학 진학, 국내 검정고시·미국 GED까지 훈련·대회 일정에 맞춰 설계합니다.",
      en: "We precisely diagnose each player's academic and language ability and design — around training and competition schedules — 1:1 English coaching, online high-school diplomas and university pathways in the U.S., U.K. and Canada, and prep for Korea's qualification exam and the U.S. GED.",
      zh: "精准诊断入队选手的学业与语言能力，围绕训练与赛事日程，设计 1:1 英语辅导、美国·英国·加拿大在线高中文凭与升学课程，以及检定考试·GED 备考。",
      ja: "入団選手の学業・言語能力を精密に診断し、トレーニング・大会日程に合わせて 1:1 英語コーチング、米国・英国・カナダのオンライン高校卒業資格・大学進学課程、検定試験・GED 対策まで設計します。",
      it: "Diagnostichiamo con precisione le competenze accademiche e linguistiche di ogni atleta e progettiamo — intorno agli impegni di allenamento e gara — coaching di inglese 1:1, diplomi di scuola superiore online e percorsi universitari in USA, Regno Unito e Canada, oltre alla preparazione per l'esame di qualifica coreano e il GED statunitense.",
      fr: "Nous diagnostiquons précisément les compétences scolaires et linguistiques de chaque joueur et concevons — autour des entraînements et des compétitions — un coaching d'anglais individuel, des diplômes de lycée en ligne et des parcours universitaires aux États-Unis, au Royaume-Uni et au Canada, ainsi que la préparation à l'examen d'équivalence coréen et au GED américain.",
      es: "Diagnosticamos con precisión las competencias académicas y lingüísticas de cada jugador y diseñamos —en torno a los entrenamientos y competiciones— coaching de inglés 1:1, diplomas de secundaria en línea y vías universitarias en EE. UU., Reino Unido y Canadá, además de la preparación para el examen de equivalencia coreano y el GED estadounidense.",
    }),
    path: "/academic-prep",
  });
}

export default async function AcademicPrepPage() {
  const locale = await getLocale();
  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, {
          ko: "GCM Academic Prep",
          en: "GCM Academic Prep",
          zh: "GCM Academic Prep",
          ja: "GCM Academic Prep",
          it: "GCM Academic Prep",
          fr: "GCM Academic Prep",
          es: "GCM Academic Prep",
        })}
        path="/academic-prep"
      />
      <AcademicPrep />
    </div>
  );
}
