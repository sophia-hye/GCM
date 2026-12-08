import type { ReactNode } from "react";
import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/** 트랙 카드 아이콘 — court 배경 위 흰색 라인 아이콘 */
const TRACK_ICONS: Record<string, ReactNode> = {
  trophy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ),
  cap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  ),
};

/**
 * GCM만의 경쟁력 — 교육철학을 'GLOBAL CAREER TRACK'으로 제시하고
 * 'BEYOND TENNIS. BEYOND LIMITS.' 슬로건으로 마무리한다. (About 페이지, 설립 배경 위)
 */
export async function GlobalCareerTrack() {
  const locale = await getLocale();

  const tracks = [
    {
      icon: "trophy",
      num: "①",
      title: pick(locale, {
        ko: "프로 도전 루트",
        en: "The pro route",
        zh: "职业挑战路线",
        ja: "プロ挑戦ルート",
        it: "Percorso pro",
        fr: "Voie professionnelle",
        es: "Vía profesional",
      }),
      desc: pick(locale, {
        ko: "국제 대회 랭킹 상승 후 프로 데뷔.",
        en: "Climb the international rankings, then turn pro.",
        zh: "提升国际赛事排名后转入职业。",
        ja: "国際大会でのランキング上昇を経てプロデビュー。",
        it: "Scala le classifiche internazionali e passa al professionismo.",
        fr: "Grimper au classement international, puis passer pro.",
        es: "Escalar el ranking internacional y debutar como profesional.",
      }),
      tagline: pick(locale, {
        ko: "성장 시점에 맞춰 경쟁력을 점검하고 대안 전환",
        en: "Reassess competitiveness at the right time, with an alternative ready",
        zh: "在合适的成长阶段评估竞争力，备好替代方案",
        ja: "成長の時点に合わせて競争力を見極め、代替案へ転換",
        it: "Verifica la competitività al momento giusto, con un'alternativa pronta",
        fr: "Faire le point sur la compétitivité au bon moment, avec une alternative prête",
        es: "Evaluar la competitividad en el momento adecuado, con una alternativa lista",
      }),
    },
    {
      icon: "cap",
      num: "②",
      title: pick(locale, {
        ko: "미국 대학 진학",
        en: "U.S. university admission",
        zh: "美国大学升学",
        ja: "アメリカの大学進学",
        it: "Ammissione all'università USA",
        fr: "Admission en université américaine",
        es: "Admisión a universidad de EE. UU.",
      }),
      desc: pick(locale, {
        ko: "NCAA·NJCAA 장학금 기반 학업 병행.",
        en: "Study while competing on an NCAA·NJCAA scholarship.",
        zh: "以 NCAA·NJCAA 奖学金为基础，学训并行。",
        ja: "NCAA・NJCAA 奨学金をもとに学業と両立。",
        it: "Studio e sport con una borsa NCAA·NJCAA.",
        fr: "Études et sport avec une bourse NCAA·NJCAA.",
        es: "Estudios y deporte con una beca NCAA·NJCAA.",
      }),
      tagline: pick(locale, {
        ko: "전액 장학금·체계적 훈련·글로벌 인맥",
        en: "Full scholarship · structured training · global network",
        zh: "全额奖学金·系统训练·全球人脉",
        ja: "全額奨学金・体系的な訓練・グローバル人脈",
        it: "Borsa totale · allenamento strutturato · rete globale",
        fr: "Bourse complète · entraînement structuré · réseau mondial",
        es: "Beca completa · entrenamiento estructurado · red global",
      }),
    },
    {
      icon: "doc",
      num: "③",
      title: pick(locale, {
        ko: "단순 진학 루트",
        en: "The academic route",
        zh: "纯升学路线",
        ja: "一般進学ルート",
        it: "Percorso accademico",
        fr: "Voie académique",
        es: "Vía académica",
      }),
      desc: pick(locale, {
        ko: "활동·경험 포트폴리오로 입시 경쟁력 강화.",
        en: "Strengthen admissions with an activity and experience portfolio.",
        zh: "以活动与经历作品集增强升学竞争力。",
        ja: "活動・経験のポートフォリオで入試力を強化。",
        it: "Rafforza l'ammissione con un portfolio di attività ed esperienze.",
        fr: "Renforcer l'admission avec un portfolio d'activités et d'expériences.",
        es: "Fortalecer la admisión con un portafolio de actividades y experiencias.",
      }),
      tagline: pick(locale, {
        ko: "선수가 아니어도 차별화된 합격 스토리",
        en: "A standout admissions story — no pro career required",
        zh: "即使不走职业，也有差异化的录取故事",
        ja: "選手でなくても差別化された合格ストーリー",
        it: "Una storia di ammissione distintiva, anche senza carriera agonistica",
        fr: "Un dossier d'admission qui se distingue, même sans carrière pro",
        es: "Una historia de admisión diferenciada, aunque no seas jugador",
      }),
    },
  ];

  return (
    <Section id="global-career-track" tone="muted">
      <div className="relative mb-12 overflow-hidden rounded-2xl bg-court-gradient px-8 py-16 text-center text-white sm:py-24">
        {/* 새벽 산 능선 너머를 바라보며 코트에 선 주니어 선수 — '한계를 넘어' 배경 */}
        <Image
          src="/img/beyond-limits.webp"
          alt="새벽 산 능선 너머 일출을 바라보며 클레이 코트에 선 주니어 테니스 선수"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className="pointer-events-none select-none object-cover object-center"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70"
        />
        <div className="relative">
          <p className="font-display text-3xl font-extrabold leading-tight tracking-tight drop-shadow-sm sm:text-4xl">
            ONE JOURNEY.
            <br />
            EVERY STAGE.
          </p>
          <p className="mx-auto mt-5 max-w-xl break-keep text-base leading-relaxed text-white/90 drop-shadow-sm">
            {pick(locale, {
              ko: "만 6세의 첫 시작부터 현역 선수의 다음 커리어까지. 아이의 가능성에 나이를 정하지 않습니다.",
              en: "From a first lesson at six to a player's next career. We put no age on a child's potential.",
              zh: "从六岁的起点到现役选手的下一段职业生涯。我们不为孩子的可能性设定年龄。",
              ja: "6歳の最初の一歩から現役選手の次のキャリアまで。子どもの可能性に年齢を定めません。",
              it: "Dal primo colpo a sei anni alla carriera successiva di un atleta. Non mettiamo un'età sul potenziale.",
              fr: "Du premier cours à six ans à la prochaine carrière d'un joueur. Nous ne fixons aucun âge au potentiel.",
              es: "Desde la primera clase a los seis años hasta la siguiente carrera de un jugador. No ponemos edad al potencial.",
            })}
          </p>
        </div>
      </div>

      <SectionHeading
        eyebrow="Global Career Track"
        title={pick(locale, {
          ko: "GCM만의 경쟁력",
          en: "What only GCM offers",
          zh: "GCM 独有的竞争力",
          ja: "GCMだけの強み",
          it: "Ciò che rende unico GCM",
          fr: "Ce que seul GCM offre",
          es: "Lo que solo GCM ofrece",
        })}
        lead={pick(locale, {
          ko: "GCM의 가장 강력한 경쟁력은 테니스를 잘 가르친다는 것만이 아닙니다.",
          en: "GCM's greatest strength is not simply that we teach tennis well.",
          zh: "GCM 最强的竞争力，并不只是把网球教好。",
          ja: "GCMの最も強い競争力は、テニスを上手に教えることだけではありません。",
          it: "La forza più grande di GCM non è semplicemente insegnare bene il tennis.",
          fr: "La plus grande force de GCM ne se limite pas à bien enseigner le tennis.",
          es: "La mayor fortaleza de GCM no es solo enseñar bien el tenis.",
        })}
      />

      <div className="mt-10 max-w-2xl space-y-5">
        <p className="text-base leading-relaxed text-ink/85">
          {pick(locale, {
            ko: "아이의 현재 실력만 보는 것이 아니라, 아이가 앞으로 어떤 사람이 될 수 있을지 생각한다는 점입니다.",
            en: "It is that we look not only at a child's current ability, but at who that child can become.",
            zh: "而在于我们不只看孩子当下的实力，更思考这个孩子未来能成为怎样的人。",
            ja: "子どもの今の実力だけを見るのではなく、その子がこれからどんな人になれるかを考えることです。",
            it: "È che non guardiamo solo alle capacità attuali di un bambino, ma a chi può diventare.",
            fr: "C'est que nous ne regardons pas seulement le niveau actuel de l'enfant, mais ce qu'il peut devenir.",
            es: "Es que no miramos solo la capacidad actual del niño, sino en quién puede convertirse.",
          })}
        </p>
        <p className="text-base leading-relaxed text-ink/85">
          {pick(locale, {
            ko: "선수가 되려는 아이에게는 더 높은 무대에 도전할 기회를, 미국 대학에 진학하려는 아이에게는 구체적인 준비 경로를, 훗날 다른 분야로 나아가려는 아이에게는 테니스 경험을 활용할 수 있는 다양한 가능성을 열어줍니다. GCM은 이 교육철학을 GLOBAL CAREER TRACK이라 부릅니다.",
            en: "For the child who wants to become a player, a chance to challenge a higher stage; for the child aiming for a U.S. university, a concrete path of preparation; for the child who will one day move into another field, the many possibilities of putting a tennis background to use. GCM calls this philosophy the GLOBAL CAREER TRACK.",
            zh: "想成为选手的孩子，拥有挑战更高舞台的机会；想升入美国大学的孩子，拥有具体的准备路径；日后走向其他领域的孩子，拥有善用网球经历的多元可能。GCM 将这一教育理念称为 GLOBAL CAREER TRACK。",
            ja: "選手を目指す子にはより高い舞台へ挑戦する機会を、アメリカの大学を目指す子には具体的な準備の道筋を、いつか別の分野へ進む子にはテニスの経験を活かす多様な可能性を開きます。GCMはこの教育理念を GLOBAL CAREER TRACK と呼びます。",
            it: "Al bambino che vuole diventare atleta offriamo l'occasione di sfidare un palcoscenico più alto; a chi punta a un'università statunitense, un percorso di preparazione concreto; a chi un giorno si muoverà verso un altro campo, le molte possibilità di valorizzare l'esperienza del tennis. GCM chiama questa filosofia GLOBAL CAREER TRACK.",
            fr: "À l'enfant qui veut devenir joueur, l'occasion de viser une scène plus élevée ; à celui qui vise une université américaine, un parcours de préparation concret ; à celui qui s'orientera un jour vers un autre domaine, les multiples façons de valoriser l'expérience du tennis. GCM appelle cette philosophie le GLOBAL CAREER TRACK.",
            es: "Al niño que quiere ser jugador, la oportunidad de aspirar a un escenario mayor; al que aspira a una universidad de EE. UU., una ruta de preparación concreta; al que algún día se dirija a otro campo, las múltiples posibilidades de aprovechar la experiencia del tenis. GCM llama a esta filosofía el GLOBAL CAREER TRACK.",
          })}
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {tracks.map((t) => (
          <div
            key={t.num}
            className="flex flex-col rounded-2xl border border-line bg-base p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-court text-white">
              {TRACK_ICONS[t.icon]}
            </div>
            <p className="mt-4 font-display text-base font-bold text-ink">
              <span className="text-court">{t.num}</span> {t.title}
            </p>
            <p className="mt-2 flex-1 break-keep text-sm leading-relaxed text-muted">
              {t.desc}
            </p>
            <p className="mt-4 break-keep border-t border-line pt-3 text-sm font-bold text-court">
              {t.tagline}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/global-career-track" variant="court">
          {pick(locale, {
            ko: "GLOBAL CAREER TRACK 자세히 보기",
            en: "Explore the Global Career Track",
            zh: "了解 Global Career Track",
            ja: "Global Career Track の詳細",
            it: "Scopri il Global Career Track",
            fr: "Découvrir le Global Career Track",
            es: "Explora el Global Career Track",
          })}
        </Button>
        <Button href="/mentoring" variant="court">
          {pick(locale, {
            ko: "테니스를 통해 미국에서 제2의 인생이 시작된 GCM 오희진 멘토님 사례 보기",
            en: "See how tennis began a second life in the U.S. — mentor Oh Hee-jin's story",
            zh: "看网球如何在美国开启第二人生 — GCM 吴熙珍导师的故事",
            ja: "テニスを通じてアメリカで第二の人生が始まった GCM オ・ヒジンメンターの事例を見る",
            it: "Scopri come il tennis ha avviato una seconda vita negli USA: la storia del mentor Oh Hee-jin",
            fr: "Découvrez comment le tennis a ouvert une seconde vie aux États-Unis : l'histoire du mentor Oh Hee-jin",
            es: "Descubre cómo el tenis abrió una segunda vida en EE. UU.: la historia del mentor Oh Hee-jin",
          })}
        </Button>
      </div>
    </Section>
  );
}
