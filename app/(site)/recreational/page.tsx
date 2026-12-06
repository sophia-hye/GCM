import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { PageJsonLd } from "@/components/PageJsonLd";
import { Recreational } from "@/components/sections/Recreational";
import { TacticalTraining } from "@/components/sections/TacticalTraining";
import { AmateurLifestyle } from "@/components/sections/AmateurLifestyle";
import { WhyTennisLeaders } from "@/components/sections/WhyTennisLeaders";

export async function generateMetadata(): Promise<import("next").Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "키즈 · 성인 테니스 클래스 | GCM 테니스 아카데미",
      en: "Kids · Adult Tennis Class | GCM Tennis Academy",
      zh: "少儿 · 成人网球课程 | GCM Tennis Academy",
      ja: "キッズ・大人テニスクラス | GCM Tennis Academy",
      it: "Corsi di tennis per bambini e adulti | GCM Tennis Academy",
      fr: "Cours de tennis enfants · adultes | GCM Tennis Academy",
      es: "Clases de tenis para niños y adultos | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "키즈 클래스와 성인 입문반부터, 현역 플레잉 코치의 고강도 전술 트레이닝까지 — GCM 테니스 소셜 클럽.",
      en: "From kids classes and adult beginner lessons to high-intensity tactical training with active playing coaches — the GCM Tennis Social Club.",
      zh: "从少儿课程、成人入门班，到现役选手教练的高强度战术训练——GCM 网球社交俱乐部。",
      ja: "キッズクラスや大人の入門クラスから、現役プレイングコーチによる高強度の戦術トレーニングまで——GCM テニスソーシャルクラブ。",
      it: "Dai corsi per bambini e per principianti adulti all'allenamento tattico ad alta intensità con coach-giocatori in attività: il GCM Tennis Social Club.",
      fr: "Des cours enfants et d'initiation adultes à l'entraînement tactique à haute intensité avec des coachs-joueurs en activité : le GCM Tennis Social Club.",
      es: "Desde clases infantiles y de iniciación para adultos hasta el entrenamiento táctico de alta intensidad con entrenadores-jugadores en activo: el GCM Tennis Social Club.",
    }),
    path: "/recreational",
  });
}

export default async function RecreationalPage() {
  const locale = await getLocale();
  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, {
          ko: "키즈·성인 클래스",
          en: "Kids · Adult Class",
          zh: "少儿 · 成人课程",
          ja: "キッズ・大人クラス",
          it: "Corsi bambini e adulti",
          fr: "Cours enfants · adultes",
          es: "Clases para niños y adultos",
        })}
        path="/recreational"
      />
      <Recreational />
      <TacticalTraining />
      <AmateurLifestyle />
      <WhyTennisLeaders />
    </div>
  );
}
