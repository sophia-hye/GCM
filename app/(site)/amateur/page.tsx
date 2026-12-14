import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { PageJsonLd } from "@/components/PageJsonLd";
import { TacticalTraining } from "@/components/sections/TacticalTraining";
import { AmateurLifestyle } from "@/components/sections/AmateurLifestyle";
import { WhyTennisLeaders } from "@/components/sections/WhyTennisLeaders";
import { AboutCourtFacility } from "@/components/sections/AboutCourtFacility";

export async function generateMetadata(): Promise<import("next").Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "성인 전술반 — 현역 플레잉 코치 고강도 트레이닝 | GCM 테니스 아카데미",
      en: "Adult Tactical Class — High-Intensity Training with Active Playing Coaches | GCM Tennis Academy",
      zh: "成人战术班 — 现役选手教练高强度训练 | GCM Tennis Academy",
      ja: "大人の戦術クラス — 現役プレイングコーチの高強度トレーニング | GCM Tennis Academy",
      it: "Classe tattica adulti — Allenamento ad alta intensità con coach-giocatori in attività | GCM Tennis Academy",
      fr: "Classe tactique adultes — Entraînement intensif avec des coachs-joueurs en activité | GCM Tennis Academy",
      es: "Clase táctica adultos — Entrenamiento de alta intensidad con entrenadores-jugadores en activo | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "기본기가 있는 성인을 위한 반. 현역 플레잉 코치와 하루 3시간 고강도 전술 트레이닝으로 전술을 체득합니다.",
      en: "An adult class for those who already have the basics — absorb tactics through 3-hour-a-day high-intensity training with active playing coaches.",
      zh: "面向已有基础成人的课程。与现役选手教练每天 3 小时高强度战术训练，将战术真正练进身体。",
      ja: "基礎がある大人のためのクラス。現役プレイングコーチと1日3時間の高強度戦術トレーニングで戦術を体得します。",
      it: "Una classe per adulti che hanno già le basi: assimila la tattica con 3 ore al giorno di allenamento ad alta intensità con coach-giocatori in attività.",
      fr: "Une classe pour adultes ayant déjà les bases : assimilez la tactique grâce à 3 heures d'entraînement intensif par jour avec des coachs-joueurs en activité.",
      es: "Una clase para adultos que ya tienen la base: asimila la táctica con 3 horas al día de entrenamiento de alta intensidad con entrenadores-jugadores en activo.",
    }),
    path: "/amateur",
  });
}

export default async function RecreationalPage() {
  const locale = await getLocale();
  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, {
          ko: "성인 전술반",
          en: "Adult Tactical Class",
          zh: "成人战术班",
          ja: "大人の戦術クラス",
          it: "Classe tattica adulti",
          fr: "Classe tactique adultes",
          es: "Clase táctica adultos",
        })}
        path="/amateur"
      />
      <TacticalTraining />
      <AmateurLifestyle />
      <WhyTennisLeaders />
      <AboutCourtFacility />
    </div>
  );
}
