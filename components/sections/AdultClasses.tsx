import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

type Bi = I18nText;
type Track = { href: string; tag: Bi; title: Bi; desc: Bi };

const TITLE: Bi = {
  ko: "성인 테니스 클래스",
  en: "Adult Tennis Classes",
  zh: "成人网球课程",
  ja: "大人のテニスクラス",
  it: "Corsi di tennis per adulti",
  fr: "Cours de tennis pour adultes",
  es: "Clases de tenis para adultos",
};

const LEAD: Bi = {
  ko: "목적에 따라 두 가지 커리큘럼으로 운영합니다. 즐기며 배우는 취미반, 그리고 현역 플레잉 코치와 함께하는 고강도 전술반 — 나에게 맞는 반을 선택하세요.",
  en: "Two curricula to choose from by goal: a social class to learn while you enjoy the game, and a high-intensity tactical class with active playing coaches. Pick the one that fits you.",
  zh: "按目标提供两种课程：边享受边学习的兴趣班，以及由现役选手教练带领的高强度战术班——选择适合你的那一个。",
  ja: "目的に応じて2つのカリキュラムで運営します。楽しみながら学ぶ趣味クラスと、現役プレイングコーチと取り組む高強度の戦術クラス——自分に合うクラスを選んでください。",
  it: "Due percorsi tra cui scegliere in base all'obiettivo: una classe amatoriale per imparare divertendoti e una classe tattica ad alta intensità con coach-giocatori in attività. Scegli quella giusta per te.",
  fr: "Deux parcours selon votre objectif : une classe loisir pour apprendre en vous amusant et une classe tactique à haute intensité avec des coachs-joueurs en activité. Choisissez celle qui vous convient.",
  es: "Dos itinerarios para elegir según tu objetivo: una clase de ocio para aprender disfrutando y una clase táctica de alta intensidad con entrenadores-jugadores en activo. Elige la que mejor te vaya.",
};

const TRACKS: Track[] = [
  {
    href: "#social-class",
    tag: { ko: "입문 · 취미", en: "Beginner · Social", zh: "入门 · 兴趣", ja: "入門・趣味", it: "Principiante · Amatoriale", fr: "Débutant · Loisir", es: "Iniciación · Ocio" },
    title: { ko: "성인 취미반", en: "Adult Social Class", zh: "成人兴趣班", ja: "大人の趣味クラス", it: "Classe amatoriale adulti", fr: "Classe loisir adultes", es: "Clase de ocio adultos" },
    desc: {
      ko: "라켓을 처음 잡아도 괜찮습니다. 기본기부터 랠리·게임까지, 부담 없이 테니스를 즐기며 배우는 반입니다.",
      en: "Fine even if you've never held a racket. From fundamentals to rallies and games — learn while you enjoy, no pressure.",
      zh: "第一次拿拍也没关系。从基本功到对拉与比赛，轻松享受地学习网球。",
      ja: "ラケットを初めて握る方でも大丈夫。基礎からラリー・ゲームまで、気負わず楽しみながら学ぶクラスです。",
      it: "Va bene anche se non hai mai preso in mano una racchetta. Dalle basi agli scambi e alle partite: impari divertendoti, senza pressioni.",
      fr: "Même si vous n'avez jamais tenu une raquette. Des bases aux échanges et aux matchs : apprenez en vous amusant, sans pression.",
      es: "Perfecto aunque nunca hayas sostenido una raqueta. De las bases a los peloteos y los partidos: aprende disfrutando, sin presión.",
    },
  },
  {
    href: "#tactical-class",
    tag: { ko: "심화 · 고강도", en: "Advanced · Intensive", zh: "进阶 · 高强度", ja: "上級・高強度", it: "Avanzato · Intensivo", fr: "Avancé · Intensif", es: "Avanzado · Intensivo" },
    title: { ko: "성인 전술반", en: "Adult Tactical Class", zh: "成人战术班", ja: "大人の戦術クラス", it: "Classe tattica adulti", fr: "Classe tactique adultes", es: "Clase táctica adultos" },
    desc: {
      ko: "기본기가 있는 분을 위한 반. 현역 플레잉 코치와 3시간 고강도 트레이닝으로 전술을 몸에 체득합니다.",
      en: "For those who already have the basics. Absorb tactics into your body through 3-hour high-intensity training with active playing coaches.",
      zh: "面向已有基础者。与现役选手教练进行 3 小时高强度训练，将战术真正练进身体。",
      ja: "基礎がある方のためのクラス。現役プレイングコーチと3時間の高強度トレーニングで戦術を体に染み込ませます。",
      it: "Per chi ha già le basi. Assimila la tattica nel corpo con 3 ore di allenamento ad alta intensità insieme a coach-giocatori in attività.",
      fr: "Pour ceux qui ont déjà les bases. Assimilez la tactique grâce à 3 heures d'entraînement intensif avec des coachs-joueurs en activité.",
      es: "Para quienes ya tienen la base. Asimila la táctica con 3 horas de entrenamiento de alta intensidad junto a entrenadores-jugadores en activo.",
    },
  },
];

export async function AdultClasses() {
  const locale = await getLocale();
  const t = (b: Bi) => pick(locale, b);

  return (
    <Section tone="muted">
      <SectionHeading eyebrow="Tennis Social Club" title={t(TITLE)} lead={t(LEAD)} wideLead />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {TRACKS.map((tr, i) => (
          <Reveal key={tr.href} delay={i * 80}>
            <a
              href={tr.href}
              className="group flex h-full flex-col rounded-2xl border border-line bg-card/40 p-7 transition-colors hover:border-court/50"
            >
              <span className="inline-block w-fit rounded-full border border-court/30 bg-court/10 px-3 py-1 text-xs font-semibold tracking-wide text-court-bright">
                {t(tr.tag)}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{t(tr.title)}</h3>
              <p className="mt-3 break-keep text-sm leading-relaxed text-muted">{t(tr.desc)}</p>
              <span className="mt-5 text-sm font-semibold text-court transition-transform duration-200 group-hover:translate-x-0.5">
                {t({ ko: "자세히 보기 →", en: "Learn more →", zh: "了解更多 →", ja: "詳しく見る →", it: "Scopri di più →", fr: "En savoir plus →", es: "Saber más →" })}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
