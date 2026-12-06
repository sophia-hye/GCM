import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { PageJsonLd } from "@/components/PageJsonLd";
import { AdultClasses } from "@/components/sections/AdultClasses";
import { RecreationalClass } from "@/components/sections/RecreationalClass";
import { TacticalTraining } from "@/components/sections/TacticalTraining";
import { AmateurLifestyle } from "@/components/sections/AmateurLifestyle";
import { WhyTennisLeaders } from "@/components/sections/WhyTennisLeaders";

export async function generateMetadata(): Promise<import("next").Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "성인 테니스 클래스 — 취미반 · 전술반 | GCM 테니스 아카데미",
      en: "Adult Tennis Classes — Social & Tactical | GCM Tennis Academy",
      zh: "成人网球课程 — 兴趣班 · 战术班 | GCM Tennis Academy",
      ja: "大人のテニスクラス — 趣味クラス・戦術クラス | GCM Tennis Academy",
      it: "Corsi di tennis per adulti — Amatoriale e tattico | GCM Tennis Academy",
      fr: "Cours de tennis pour adultes — Loisir et tactique | GCM Tennis Academy",
      es: "Clases de tenis para adultos — Ocio y táctica | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "성인을 위한 두 가지 커리큘럼 — 즐기며 배우는 취미반과 현역 플레잉 코치의 고강도 전술반. GCM 테니스 소셜 클럽.",
      en: "Two curricula for adults — a social class to enjoy and learn, and a high-intensity tactical class with active playing coaches. The GCM Tennis Social Club.",
      zh: "面向成人的两种课程——边享受边学习的兴趣班，以及现役选手教练的高强度战术班。GCM 网球社交俱乐部。",
      ja: "大人のための2つのカリキュラム——楽しみながら学ぶ趣味クラスと、現役プレイングコーチによる高強度の戦術クラス。GCM テニスソーシャルクラブ。",
      it: "Due percorsi per adulti: una classe amatoriale per divertirsi e imparare e una classe tattica ad alta intensità con coach-giocatori in attività. Il GCM Tennis Social Club.",
      fr: "Deux parcours pour adultes : une classe loisir pour s'amuser et apprendre et une classe tactique à haute intensité avec des coachs-joueurs en activité. Le GCM Tennis Social Club.",
      es: "Dos itinerarios para adultos: una clase de ocio para disfrutar y aprender y una clase táctica de alta intensidad con entrenadores-jugadores en activo. El GCM Tennis Social Club.",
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
          ko: "성인 테니스 클래스",
          en: "Adult Tennis Classes",
          zh: "成人网球课程",
          ja: "大人のテニスクラス",
          it: "Corsi di tennis per adulti",
          fr: "Cours de tennis pour adultes",
          es: "Clases de tenis para adultos",
        })}
        path="/recreational"
      />
      <AdultClasses />
      <RecreationalClass
        classKey="ADULT"
        id="social-class"
        eyebrow={pick(locale, {
          ko: "취미반 · 입문",
          en: "Social Class · Beginner",
          zh: "兴趣班 · 入门",
          ja: "趣味クラス・入門",
          it: "Classe amatoriale · Principianti",
          fr: "Classe loisir · Débutant",
          es: "Clase de ocio · Iniciación",
        })}
      />
      <div id="tactical-class" className="scroll-mt-16">
        <TacticalTraining />
      </div>
      <AmateurLifestyle />
      <WhyTennisLeaders />
    </div>
  );
}
