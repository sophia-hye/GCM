import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/**
 * GCM만의 경쟁력 — 교육철학을 'GLOBAL CAREER TRACK'으로 제시하고
 * 'BEYOND TENNIS. BEYOND LIMITS.' 슬로건으로 마무리한다. (About 페이지, 설립 배경 위)
 */
export async function GlobalCareerTrack() {
  const locale = await getLocale();

  const paths = [
    {
      label: pick(locale, {
        ko: "선수의 길",
        en: "The player's path",
        zh: "选手之路",
        ja: "選手の道",
        it: "La via dell'atleta",
        fr: "La voie du joueur",
        es: "El camino del jugador",
      }),
      desc: pick(locale, {
        ko: "더 높은 무대에 도전할 기회",
        en: "A chance to challenge a higher stage",
        zh: "挑战更高舞台的机会",
        ja: "より高い舞台に挑戦する機会",
        it: "L'occasione di sfidare un palcoscenico più alto",
        fr: "L'occasion de viser une scène plus élevée",
        es: "La oportunidad de aspirar a un escenario mayor",
      }),
    },
    {
      label: pick(locale, {
        ko: "미국 대학 진학",
        en: "U.S. university admissions",
        zh: "升入美国大学",
        ja: "アメリカの大学進学",
        it: "Ammissione alle università statunitensi",
        fr: "Admission dans les universités américaines",
        es: "Admisión a universidades de EE. UU.",
      }),
      desc: pick(locale, {
        ko: "구체적인 준비 경로",
        en: "A concrete path of preparation",
        zh: "具体可行的准备路径",
        ja: "具体的な準備の道筋",
        it: "Un percorso di preparazione concreto",
        fr: "Un parcours de préparation concret",
        es: "Una ruta de preparación concreta",
      }),
    },
    {
      label: pick(locale, {
        ko: "새로운 전문 분야",
        en: "A new professional field",
        zh: "全新的专业领域",
        ja: "新しい専門分野",
        it: "Un nuovo campo professionale",
        fr: "Un nouveau domaine professionnel",
        es: "Un nuevo campo profesional",
      }),
      desc: pick(locale, {
        ko: "테니스 경험을 활용할 다양한 가능성",
        en: "Many ways to draw on a tennis background",
        zh: "善用网球经历的多元可能",
        ja: "テニスの経験を活かす多様な可能性",
        it: "Molti modi di valorizzare l'esperienza del tennis",
        fr: "De multiples façons de valoriser l'expérience du tennis",
        es: "Múltiples formas de aprovechar la experiencia del tenis",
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
            BEYOND TENNIS.
            <br />
            BEYOND LIMITS.
          </p>
          <p className="mx-auto mt-5 max-w-xl break-keep text-base leading-relaxed text-white/90 drop-shadow-sm">
            {pick(locale, {
              ko: "테니스 그 이상의 가능성. 한계를 넘어선 한 선수의 미래.",
              en: "Possibility beyond tennis. The future of an athlete beyond limits.",
              zh: "超越网球的可能，突破极限的选手未来。",
              ja: "テニスを超える可能性。限界を越えた一人の選手の未来。",
              it: "Possibilità oltre il tennis. Il futuro di un atleta oltre i limiti.",
              fr: "Des possibilités au-delà du tennis. L'avenir d'un athlète au-delà des limites.",
              es: "Posibilidades más allá del tenis. El futuro de un atleta más allá de los límites.",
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
        {paths.map((p, i) => (
          <div key={p.label} className="rounded-2xl border border-line bg-base p-6">
            <span className="font-display text-sm font-bold text-court">0{i + 1}</span>
            <p className="mt-3 font-semibold text-ink">{p.label}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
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
      </div>
    </Section>
  );
}
