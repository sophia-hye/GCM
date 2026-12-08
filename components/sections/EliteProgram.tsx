import { Section, SectionHeading, Button } from "@/components/ui";
import { Link } from "@/components/i18n/Link";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";
import { eliteModules } from "@/lib/elite-program";
import { Curriculum } from "@/components/sections/Curriculum";
import { TotalCare } from "@/components/sections/TotalCare";
import { SafetyNet } from "@/components/sections/SafetyNet";

export async function EliteProgram() {
  const locale = await getLocale();
  const t = (b: I18nText) => pick(locale, b);

  const stats: { value: string; label: I18nText }[] = [
    {
      value: `${eliteModules.length}`,
      label: {
        ko: "전문 트레이닝 블록",
        en: "Specialist Training Blocks",
        zh: "专项训练模块",
        ja: "専門トレーニングブロック",
        it: "Blocchi di allenamento specialistici",
        fr: "Blocs d'entraînement spécialisés",
        es: "Bloques de entrenamiento especializados",
      },
    },
    {
      value: "360°",
      label: {
        ko: "전술 · 기술 · 피지컬 통합",
        en: "Tactics · Skill · Physical, integrated",
        zh: "战术 · 技术 · 体能一体化",
        ja: "戦術 · 技術 · フィジカルを統合",
        it: "Tattica · Tecnica · Fisico, integrati",
        fr: "Tactique · Technique · Physique, intégrés",
        es: "Táctica · Técnica · Físico, integrados",
      },
    },
    {
      value: "100%",
      label: {
        ko: "실전 기준으로 설계",
        en: "Built to Match Standards",
        zh: "以实战标准设计",
        ja: "実戦基準で設計",
        it: "Progettato sugli standard di gara",
        fr: "Conçu selon les standards du match",
        es: "Diseñado según estándares de competición",
      },
    },
  ];

  const focusLabel = pick(locale, {
    ko: "훈련 포인트",
    en: "Focus",
    zh: "训练要点",
    ja: "トレーニングポイント",
    it: "Punti chiave",
    fr: "Points clés",
    es: "Puntos clave",
  });

  const whyTitle: I18nText = {
    ko: "GCM 엘리트 트레이닝이 다른 이유",
    en: "What Sets GCM Elite Training Apart",
    zh: "GCM 精英训练的不同之处",
    ja: "GCM エリートトレーニングが違う理由",
    it: "Cosa distingue l'allenamento Elite di GCM",
    fr: "Ce qui distingue l'entraînement Élite de GCM",
    es: "Lo que distingue el entrenamiento Elite de GCM",
  };

  const whyPoints: { title: I18nText; body: I18nText }[] = [
    {
      title: {
        ko: "스스로 해결하는 선수",
        en: "Players Who Solve It Themselves",
        zh: "能自主解决的选手",
        ja: "自ら解決する選手",
        it: "Atleti che risolvono da soli",
        fr: "Des joueurs qui résolvent eux-mêmes",
        es: "Jugadores que lo resuelven por sí mismos",
      },
      body: {
        ko: "정해진 동작만 반복시키지 않습니다. 경기를 읽고, 스스로 판단해 해결하는 힘을 길러 코트 위에서 홀로 설 수 있게 합니다.",
        en: "We don't just drill fixed motions. We build the ability to read the match and solve it independently, so a player can stand on their own on court.",
        zh: "不只是反复固定动作。我们培养读懂比赛、独立判断并解决问题的能力，让选手能在场上独当一面。",
        ja: "決まった動作を繰り返させるだけではありません。試合を読み、自ら判断して解決する力を育て、コートで一人で立てるようにします。",
        it: "Non ci limitiamo a ripetere movimenti fissi. Sviluppiamo la capacità di leggere la partita e risolverla in autonomia, perché l'atleta sappia reggersi da solo in campo.",
        fr: "Nous ne faisons pas que répéter des gestes figés. Nous développons la capacité à lire le match et à le résoudre seul, pour que le joueur tienne debout sur le court.",
        es: "No solo repetimos gestos fijos. Desarrollamos la capacidad de leer el partido y resolverlo de forma autónoma, para que el jugador se sostenga solo en la cancha.",
      },
    },
    {
      title: {
        ko: "실전에서 역산한 설계",
        en: "Designed Backward from the Match",
        zh: "从实战倒推的设计",
        ja: "実戦から逆算した設計",
        it: "Progettato a ritroso dalla partita",
        fr: "Conçu à rebours du match",
        es: "Diseñado desde el partido hacia atrás",
      },
      body: {
        ko: "코스 선택부터 포인트 완성, 수비 전환, 서브와 피지컬까지 — 실제 경기에서 승부를 가르는 장면을 그대로 훈련으로 옮겼습니다.",
        en: "From course selection to finishing points, defensive transition, serve and physical — the moments that decide real matches are translated directly into training.",
        zh: "从线路选择到完成得分、防守转换、发球与体能——把真正决定胜负的比赛场面原样搬进训练。",
        ja: "コース選択からポイント完成、守備転換、サーブとフィジカルまで——実際の試合で勝敗を分ける場面をそのまま訓練に落とし込みました。",
        it: "Dalla scelta della traiettoria alla chiusura del punto, alla transizione difensiva, al servizio e al fisico: i momenti che decidono le partite vere diventano allenamento.",
        fr: "Du choix de trajectoire à la conclusion du point, à la transition défensive, au service et au physique : les moments qui décident les vrais matchs deviennent de l'entraînement.",
        es: "De la elección de dirección al cierre del punto, la transición defensiva, el saque y el físico: los momentos que deciden los partidos reales se convierten en entrenamiento.",
      },
    },
    {
      title: {
        ko: "현역 선수 겸 코치",
        en: "Active Player-Coaches",
        zh: "现役选手兼教练",
        ja: "現役選手兼コーチ",
        it: "Coach ancora in attività",
        fr: "Des coachs encore en compétition",
        es: "Entrenadores aún en activo",
      },
      body: {
        ko: "지금도 큰 무대에서 뛰는 현역 선수 겸 코치가, 세계 엘리트·프로 대회에서 실시간으로 다듬은 최신 전술을 그대로 전합니다.",
        en: "Active player-coaches who still compete on big stages pass on the latest tactics, refined in real time at elite and pro tournaments worldwide.",
        zh: "至今仍征战大舞台的现役选手兼教练，把在全球精英及职业赛事中实时打磨的最新战术原样传授。",
        ja: "今も大舞台で戦う現役選手兼コーチが、世界のエリート・プロ大会でリアルタイムに磨いた最新戦術をそのまま伝えます。",
        it: "Coach-giocatori ancora in gara sui grandi palcoscenici trasmettono le tattiche più recenti, affinate in tempo reale nei tornei élite e pro di tutto il mondo.",
        fr: "Des coachs-joueurs toujours en compétition transmettent les tactiques les plus récentes, affinées en temps réel dans les tournois élite et pro du monde entier.",
        es: "Entrenadores-jugadores que aún compiten en grandes escenarios transmiten las tácticas más recientes, afinadas en tiempo real en torneos de élite y profesionales de todo el mundo.",
      },
    },
  ];

  const philosophyHeadline: I18nText = {
    ko: "자녀의 현재 실력만으로 미래의 가능성을 결정하지 않습니다.",
    en: "A child's current level doesn't decide their future.",
    zh: "我们不以孩子当下的实力，决定其未来的可能性。",
    ja: "子どもの今の実力だけで、未来の可能性を決めつけません。",
    it: "Il livello attuale di un figlio non decide il suo futuro.",
    fr: "Le niveau actuel d'un enfant ne décide pas de son avenir.",
    es: "El nivel actual de un hijo no decide su futuro.",
  };

  const philosophyIntro: I18nText = {
    ko: "GCM Junior Elite Program은 단순히 테니스 실력을 향상시키는 훈련에 그치지 않습니다. 자녀의 성장 단계와 목표에 맞춰 경기력, 대회 경험, 학업, 영어, 국제 경험을 함께 살피고 다음 기회를 준비합니다.",
    en: "The GCM Junior Elite Program is more than training that improves tennis. Matched to your child's stage of growth and goals, we look after performance, tournament experience, academics, English, and international exposure together — and prepare for the next opportunity.",
    zh: "GCM Junior Elite Program 不只是提升网球实力的训练。我们依据孩子的成长阶段与目标，统筹竞技水平、赛事经验、学业、英语与国际经历，为下一个机会做准备。",
    ja: "GCM Junior Elite Programは、単にテニスの実力を高める訓練にとどまりません。子どもの成長段階と目標に合わせて、競技力、大会経験、学業、英語、国際経験をともに見据え、次の機会に備えます。",
    it: "Il GCM Junior Elite Program è più di un allenamento che migliora il tennis. In base alla fase di crescita e agli obiettivi di tuo figlio, curiamo insieme rendimento, esperienza nei tornei, studio, inglese ed esperienza internazionale, preparando l'opportunità successiva.",
    fr: "Le GCM Junior Elite Program ne se limite pas à améliorer le tennis. Selon l'étape de croissance et les objectifs de votre enfant, nous veillons ensemble sur la performance, l'expérience en tournoi, les études, l'anglais et l'ouverture internationale, et préparons la prochaine occasion.",
    es: "El GCM Junior Elite Program es más que un entrenamiento para mejorar el tenis. Según la etapa de crecimiento y los objetivos de su hijo, cuidamos juntos el rendimiento, la experiencia en torneos, los estudios, el inglés y la exposición internacional, y preparamos la próxima oportunidad.",
  };

  const philosophyChecklist: I18nText[] = [
    {
      ko: "체계적인 훈련과 경기력 발전",
      en: "Systematic training and performance growth",
      zh: "系统化训练与竞技水平提升",
      ja: "体系的なトレーニングと競技力の向上",
      it: "Allenamento sistematico e crescita del rendimento",
      fr: "Entraînement systématique et progression de la performance",
      es: "Entrenamiento sistemático y mejora del rendimiento",
    },
    {
      ko: "UTR 및 공식 경기 기록 관리",
      en: "UTR and official match-record management",
      zh: "UTR 与官方比赛记录管理",
      ja: "UTR・公式試合記録の管理",
      it: "Gestione dell'UTR e dei risultati ufficiali",
      fr: "Gestion de l'UTR et des résultats officiels",
      es: "Gestión del UTR y los registros oficiales de partidos",
    },
    {
      ko: "국내외 대회 경험과 국제 경쟁력 준비",
      en: "Domestic and international tournament experience, building global competitiveness",
      zh: "国内外赛事经验与国际竞争力储备",
      ja: "国内外の大会経験と国際競争力の準備",
      it: "Esperienza nei tornei nazionali e internazionali e competitività globale",
      fr: "Expérience en tournois nationaux et internationaux et compétitivité mondiale",
      es: "Experiencia en torneos nacionales e internacionales y competitividad global",
    },
    {
      ko: "영어 및 해외 인터뷰 대비",
      en: "English and overseas interview preparation",
      zh: "英语及海外面试准备",
      ja: "英語と海外インタビューへの備え",
      it: "Inglese e preparazione ai colloqui all'estero",
      fr: "Anglais et préparation aux entretiens à l'étranger",
      es: "Inglés y preparación de entrevistas en el extranjero",
    },
    {
      ko: "학업 관리와 미국 대학 진학 준비",
      en: "Academic management and U.S. university admissions preparation",
      zh: "学业管理与美国大学升学准备",
      ja: "学業管理とアメリカ大学進学の準備",
      it: "Gestione dello studio e preparazione all'ammissione nelle università statunitensi",
      fr: "Suivi scolaire et préparation à l'admission dans les universités américaines",
      es: "Gestión académica y preparación para la admisión a universidades de EE. UU.",
    },
    {
      ko: "개인별 성장 목표와 장기적인 진로 방향 설계",
      en: "Personal growth goals and long-term pathway design",
      zh: "个人成长目标与长期发展方向规划",
      ja: "個人別の成長目標と長期的な進路設計",
      it: "Obiettivi di crescita personali e progettazione del percorso a lungo termine",
      fr: "Objectifs de croissance personnels et conception d'un parcours à long terme",
      es: "Objetivos de crecimiento personales y diseño de un itinerario a largo plazo",
    },
  ];

  const philosophyPathways: I18nText[] = [
    {
      ko: "선수로 성장하고 싶은 자녀에게는 더 높은 무대에 도전할 기회를.",
      en: "For the child who wants to grow as a player — a chance to challenge a higher stage.",
      zh: "想成为选手的孩子，拥有挑战更高舞台的机会。",
      ja: "選手として成長したい子には、より高い舞台に挑戦する機会を。",
      it: "Al figlio che vuole crescere come atleta, l'occasione di sfidare un palcoscenico più alto.",
      fr: "À l'enfant qui veut grandir comme joueur, l'occasion de viser une scène plus élevée.",
      es: "Al hijo que quiere crecer como jugador, la oportunidad de aspirar a un escenario mayor.",
    },
    {
      ko: "미국 대학 진학을 목표로 하는 자녀에게는 구체적인 준비 경로를.",
      en: "For the child aiming for a U.S. university — a concrete path of preparation.",
      zh: "以升入美国大学为目标的孩子，拥有具体的准备路径。",
      ja: "アメリカの大学進学を目指す子には、具体的な準備の道筋を。",
      it: "Al figlio che punta a un'università statunitense, un percorso di preparazione concreto.",
      fr: "À l'enfant qui vise une université américaine, un parcours de préparation concret.",
      es: "Al hijo que aspira a una universidad de EE. UU., una ruta de preparación concreta.",
    },
    {
      ko: "테니스를 넘어 새로운 분야로 나아갈 자녀에게는 다양한 가능성을 탐색할 수 있는 경험을.",
      en: "For the child who will move beyond tennis into a new field — experiences to explore many possibilities.",
      zh: "将超越网球、走向新领域的孩子，拥有探索多元可能的经历。",
      ja: "テニスを超えて新しい分野へ進む子には、多様な可能性を探れる経験を。",
      it: "Al figlio che andrà oltre il tennis verso un nuovo campo, esperienze per esplorare molte possibilità.",
      fr: "À l'enfant qui ira au-delà du tennis vers un nouveau domaine, des expériences pour explorer de multiples possibilités.",
      es: "Al hijo que irá más allá del tenis hacia un nuevo campo, experiencias para explorar múltiples posibilidades.",
    },
  ];

  const philosophyClosing: I18nText = {
    ko: "GCM은 자녀의 현재뿐 아니라 다음 가능성까지 함께 고민합니다.",
    en: "GCM considers not only your child's present, but the next possibility — together with you.",
    zh: "GCM 不只关注孩子的当下，更与您一同思考下一种可能。",
    ja: "GCMは子どもの今だけでなく、次の可能性までともに考えます。",
    it: "GCM non considera solo il presente di tuo figlio, ma anche la possibilità successiva — insieme a te.",
    fr: "GCM ne considère pas seulement le présent de votre enfant, mais aussi la possibilité suivante — avec vous.",
    es: "GCM no solo considera el presente de su hijo, sino también la siguiente posibilidad — junto a usted.",
  };

  return (
    <>
      {/* HERO */}
      <Section
        tone="court"
        bgImage="/img/elite-hero.webp"
        bgImageAlt={pick(locale, {
          ko: "골든아워의 클레이 테니스 코트",
          en: "Clay tennis court at golden hour",
          zh: "黄昏时分的红土网球场",
          ja: "ゴールデンアワーのクレーコート",
          it: "Campo da tennis in terra rossa all'ora d'oro",
          fr: "Court de tennis en terre battue à l'heure dorée",
          es: "Pista de tenis de tierra batida a la hora dorada",
        })}
      >
        <div className="max-w-4xl">
          <SectionHeading
            onCourt
            eyebrow="GCM Elite Player Program"
            title={pick(locale, {
              ko: "엘리트 선수 전문 육성 프로그램",
              en: "Elite Player Development Program",
              zh: "精英选手专业培养计划",
              ja: "エリート選手専門育成プログラム",
              it: "Programma di sviluppo per atleti d'élite",
              fr: "Programme de développement des joueurs d'élite",
              es: "Programa de desarrollo de jugadores de élite",
            })}
            lead={pick(locale, {
              ko: "선수 스스로 경기를 읽고, 판단하고, 해결할 수 있는 능력을 키웁니다. 코스 선택부터 피지컬 파워까지, 실전에 바로 쓰이는 7가지 전문 트레이닝으로 설계했습니다.",
              en: "We build players who can read the match, judge, and solve it on their own. From course selection to physical power, the program is designed around seven specialist training blocks that transfer straight to competition.",
              zh: "培养选手自主读懂比赛、判断并解决问题的能力。从线路选择到体能力量，以七大可直接用于实战的专项训练精心设计。",
              ja: "選手自身が試合を読み、判断し、解決できる力を育てます。コース選択からフィジカルパワーまで、実戦にそのまま使える7つの専門トレーニングで設計しました。",
              it: "Formiamo atleti capaci di leggere la partita, decidere e risolverla da soli. Dalla scelta della traiettoria alla potenza fisica, il programma è costruito su sette blocchi specialistici che si trasferiscono direttamente in gara.",
              fr: "Nous formons des joueurs capables de lire le match, de décider et de le résoudre seuls. Du choix de trajectoire à la puissance physique, le programme s'articule autour de sept blocs spécialisés directement transférables en compétition.",
              es: "Formamos jugadores capaces de leer el partido, decidir y resolverlo por sí mismos. De la elección de dirección a la potencia física, el programa se estructura en siete bloques especializados que se trasladan directamente a la competición.",
            })}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((s, i) => (
              <div key={i} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <div className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {s.value}
                </div>
                <p className="mt-2 break-keep text-sm leading-relaxed text-white/75">
                  {t(s.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* WINTER CAMP BANNER */}
      <Section>
        <Link
          href="/elite-program/winter-training"
          className="group block overflow-hidden rounded-3xl bg-court-gradient p-8 text-white transition-transform hover:-translate-y-0.5 sm:p-10"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                {t({ ko: "겨울 한정 모집", en: "Winter · limited places" })}
              </span>
              <p className="mt-4 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-white/70">
                2026–2027 Winter Intensive Training
              </p>
              <h3 className="mt-2 break-keep font-display text-2xl font-bold leading-tight sm:text-3xl">
                2026 GCM WINTER TRAINING
              </h3>
              <p className="mt-3 break-keep leading-relaxed text-white/85">
                {t({
                  ko: "경남 의령 동계 전지훈련 · 소수 정예 · 전담 약사 건강·영양 과학수업까지. 외부 주니어 선수 한정 모집.",
                  en: "Winter camp in Uiryeong — small group, plus a health & nutrition science class with the team pharmacist. Limited places for outside juniors.",
                })}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-sm font-bold text-white">
              {t({ ko: "자세히 보기", en: "View details" })}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </div>
        </Link>
      </Section>

      {/* ELITE PROGRAM 철학 — 동계훈련 배너와 트레이닝 모듈 사이 */}
      <Section tone="muted">
        <div className="max-w-3xl">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-court-bright">
            GCM Junior Elite Program
          </p>
          <h2 className="mt-4 break-keep font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
            {t(philosophyHeadline)}
          </h2>
          <p className="mt-6 break-keep text-[15px] leading-relaxed text-muted sm:text-base">
            {t(philosophyIntro)}
          </p>
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {philosophyChecklist.map((c, i) => (
            <li
              key={i}
              className="flex gap-2.5 break-keep text-[15px] leading-relaxed text-ink/90"
            >
              <span className="mt-0.5 shrink-0 font-bold text-court">✓</span>
              <span>{t(c)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-3xl space-y-3 border-l-2 border-court pl-5">
          {philosophyPathways.map((p, i) => (
            <p key={i} className="break-keep text-[15px] leading-relaxed text-ink sm:text-base">
              {t(p)}
            </p>
          ))}
        </div>

        <p className="mt-8 max-w-3xl break-keep font-display text-lg font-bold leading-relaxed text-ink">
          {t(philosophyClosing)}
        </p>
      </Section>

      {/* 7 TRAINING MODULES */}
      <Section id="elite-modules">
        <SectionHeading
          eyebrow="Training Modules"
          title={pick(locale, {
            ko: "무엇을 훈련하나요",
            en: "What You Train",
            zh: "我们训练什么",
            ja: "何を訓練するのか",
            it: "Cosa si allena",
            fr: "Ce que vous entraînez",
            es: "Qué entrenas",
          })}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {eliteModules.map((m) => (
            <article
              key={m.no}
              className="flex flex-col rounded-2xl border border-line bg-card/30 p-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-sm font-bold tracking-widest text-court-bright">
                  {m.no}
                </span>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                  {m.code}
                </span>
              </div>
              <h3 className="mt-3 break-keep font-display text-xl font-bold leading-snug text-ink">
                {t(m.title)}
              </h3>
              <p className="mt-3 break-keep text-[15px] leading-relaxed text-muted">
                {t(m.desc)}
              </p>
              <div className="mt-5 border-t border-line pt-5">
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-court-bright">
                  {focusLabel}
                </span>
                <ul className="mt-3 space-y-2.5">
                  {m.points.map((p, i) => (
                    <li key={i} className="flex gap-2 break-keep text-sm leading-relaxed text-ink/85">
                      <span className="mt-0.5 shrink-0 text-court">·</span>
                      <span>{t(p)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* WHY */}
      <Section tone="muted">
        <SectionHeading eyebrow="Why GCM Elite" title={t(whyTitle)} center />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {whyPoints.map((p, i) => (
            <div key={i} className="rounded-2xl border border-line bg-base p-7">
              <div className="font-display text-sm font-bold tracking-widest text-court-bright">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-3 break-keep font-display text-lg font-bold text-ink">
                {t(p.title)}
              </h3>
              <p className="mt-3 break-keep text-[15px] leading-relaxed text-muted">
                {t(p.body)}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 트레이닝 시스템 통합 — 구 /training 페이지에서 이전한 섹션들 */}
      <Curriculum />
      <TotalCare />
      <SafetyNet />

      {/* CTA */}
      <Section tone="court">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-white/70">
            Ready to Go Elite
          </p>
          <h2 className="mt-4 break-keep font-display text-3xl font-bold leading-tight sm:text-4xl">
            {pick(locale, {
              ko: "선수의 다음 단계를 GCM과 함께 설계하세요",
              en: "Design Your Next Level with GCM",
              zh: "与 GCM 一起规划选手的下一阶段",
              ja: "選手の次のステージを GCM と設計しましょう",
              it: "Progetta il tuo prossimo livello con GCM",
              fr: "Concevez votre prochain niveau avec GCM",
              es: "Diseña tu siguiente nivel con GCM",
            })}
          </h2>
          <p className="mt-4 break-keep leading-relaxed text-white/80">
            {pick(locale, {
              ko: "현재 위치 진단부터 전술 · 피지컬 · 진로까지, 선수에게 맞는 엘리트 트레이닝을 편하게 문의해 주세요.",
              en: "From diagnosing where a player is now to tactics, physical, and pathway — reach out about elite training tailored to your athlete.",
              zh: "从诊断当前水平到战术、体能与升学路径，欢迎咨询为选手量身打造的精英训练。",
              ja: "現在地の診断から戦術・フィジカル・進路まで、選手に合ったエリートトレーニングをお気軽にお問い合わせください。",
              it: "Dalla valutazione del livello attuale a tattica, fisico e percorso: scrivici per un allenamento d'élite su misura per il tuo atleta.",
              fr: "Du diagnostic du niveau actuel à la tactique, au physique et au parcours : contactez-nous pour un entraînement élite adapté à votre joueur.",
              es: "Del diagnóstico del nivel actual a la táctica, el físico y el itinerario: escríbenos sobre un entrenamiento de élite a medida de tu jugador.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/consulting" variant="lime">
              {pick(locale, { ko: "프로그램 문의하기", en: "Inquire About the Program", zh: "咨询项目", ja: "プログラムを問い合わせ", it: "Richiedi informazioni", fr: "Se renseigner", es: "Consultar el programa" })}
            </Button>
            <Button href="/coaches" variant="outline-light">
              {pick(locale, { ko: "코치진 보기", en: "Meet the Coaches", zh: "查看教练团队", ja: "コーチ陣を見る", it: "Scopri gli allenatori", fr: "Voir les entraîneurs", es: "Ver entrenadores" })}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
