import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";
import { kidsCurriculum, kidsDrillCount } from "@/lib/kids-curriculum";

export async function KidsCurriculum() {
  const locale = await getLocale();
  const t = (b: I18nText) => pick(locale, b);

  const stats: { value: string; label: I18nText }[] = [
    {
      value: `${kidsCurriculum.length}`,
      label: {
        ko: "단계별 커리큘럼",
        en: "Progressive Parts",
        zh: "阶段式课程",
        ja: "段階別カリキュラム",
        it: "Fasi progressive",
        fr: "Étapes progressives",
        es: "Fases progresivas",
      },
    },
    {
      value: `${kidsDrillCount}`,
      label: {
        ko: "목적 기반 드릴",
        en: "Purpose-Built Drills",
        zh: "目的导向训练",
        ja: "目的ベースのドリル",
        it: "Esercizi mirati",
        fr: "Exercices ciblés",
        es: "Ejercicios con propósito",
      },
    },
    {
      value: "100%",
      label: {
        ko: "드릴마다 발달 효과 명시",
        en: "Every Drill Maps to an Effect",
        zh: "每项训练标明发展效果",
        ja: "全ドリルに発達効果を明示",
        it: "Ogni esercizio ha un effetto",
        fr: "Chaque exercice a un effet",
        es: "Cada ejercicio con su efecto",
      },
    },
  ];

  const whyTitle: I18nText = {
    ko: "글로벌 아카데미가 탐내는 이유",
    en: "Why Global Academies Want It",
    zh: "全球学院为何青睐",
    ja: "世界のアカデミーが欲しがる理由",
    it: "Perché le accademie di tutto il mondo la vogliono",
    fr: "Pourquoi les académies du monde entier la veulent",
    es: "Por qué la quieren academias de todo el mundo",
  };

  const whyPoints: { title: I18nText; body: I18nText }[] = [
    {
      title: {
        ko: "철저한 체계성",
        en: "Rigorous Structure",
        zh: "严谨的体系",
        ja: "徹底した体系性",
        it: "Struttura rigorosa",
        fr: "Structure rigoureuse",
        es: "Estructura rigurosa",
      },
      body: {
        ko: "모든 드릴이 하나의 발달 목표와 연결됩니다. 놀이처럼 보여도, 그 안에는 분명한 설계가 있습니다.",
        en: "Every drill is tied to one developmental goal. It looks like play, but there is a deliberate design beneath it.",
        zh: "每项训练都对应一个发展目标。看似游戏，内里却有清晰的设计。",
        ja: "すべてのドリルが一つの発達目標につながります。遊びのようでも、その中に明確な設計があります。",
        it: "Ogni esercizio è legato a un obiettivo di sviluppo. Sembra gioco, ma dietro c'è un progetto preciso.",
        fr: "Chaque exercice est lié à un objectif de développement. Cela ressemble à un jeu, mais tout est pensé.",
        es: "Cada ejercicio se vincula a un objetivo de desarrollo. Parece juego, pero detrás hay un diseño preciso.",
      },
    },
    {
      title: {
        ko: "연령 맞춤 8단계",
        en: "8 Age-Tuned Steps",
        zh: "8个年龄适配阶段",
        ja: "年齢に合わせた8ステップ",
        it: "8 fasi su misura per l'età",
        fr: "8 étapes adaptées à l'âge",
        es: "8 fases adaptadas a la edad",
      },
      body: {
        ko: "감각과 균형에서 시작해 실전 경기까지, 아이의 성장 흐름을 따라 자연스럽게 이어집니다.",
        en: "From feel and balance all the way to real match play, the steps follow a child's natural growth.",
        zh: "从感觉与平衡一路到实战比赛，顺应孩子成长的自然节奏。",
        ja: "感覚とバランスから実戦の試合まで、子どもの成長の流れに沿って自然につながります。",
        it: "Dalla sensibilità e dall'equilibrio fino alla partita vera, seguendo la crescita naturale del bambino.",
        fr: "De la sensation et l'équilibre jusqu'au vrai match, en suivant la croissance naturelle de l'enfant.",
        es: "Desde la sensación y el equilibrio hasta el partido real, siguiendo el crecimiento natural del niño.",
      },
    },
    {
      title: {
        ko: "측정 가능한 성장",
        en: "Measurable Growth",
        zh: "可衡量的成长",
        ja: "測定できる成長",
        it: "Crescita misurabile",
        fr: "Progression mesurable",
        es: "Crecimiento medible",
      },
      body: {
        ko: "드릴마다 기대 효과가 명시되어, 학부모도 코치도 아이의 성장을 눈으로 확인할 수 있습니다.",
        en: "Each drill states its intended effect, so parents and coaches can see a child's growth with their own eyes.",
        zh: "每项训练标明预期效果，家长与教练都能亲眼看到孩子的成长。",
        ja: "ドリルごとに期待される効果が明示され、保護者もコーチも子どもの成長を目で確認できます。",
        it: "Ogni esercizio dichiara l'effetto atteso: genitori e coach vedono con i propri occhi la crescita.",
        fr: "Chaque exercice indique l'effet visé : parents et coachs voient la progression de leurs propres yeux.",
        es: "Cada ejercicio declara su efecto previsto: padres y entrenadores ven el crecimiento con sus propios ojos.",
      },
    },
  ];

  // 섹션 내 라벨
  const goalLabel = pick(locale, { ko: "목표", en: "Goal", zh: "目标", ja: "目標", it: "Obiettivo", fr: "Objectif", es: "Objetivo" });
  const effectLabel = pick(locale, { ko: "효과", en: "Effect", zh: "效果", ja: "効果", it: "Effetto", fr: "Effet", es: "Efecto" });

  return (
    <>
      {/* HERO */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(300px,440px)]">
          <div className="relative">
          <SectionHeading
            eyebrow="GCM Signature Curriculum"
            title={pick(locale, {
              ko: "세계가 먼저 알아본 GCM 키즈 8단계 커리큘럼",
              en: "The GCM Kids 8-Step Curriculum the World Noticed First",
              zh: "世界率先关注的 GCM 儿童 8 阶段课程",
              ja: "世界が先に注目した GCM キッズ 8ステップ・カリキュラム",
              it: "Il curriculum Kids GCM in 8 fasi che il mondo ha notato per primo",
              fr: "Le programme Kids GCM en 8 étapes que le monde a d'abord remarqué",
              es: "El currículo Kids GCM de 8 fases que el mundo notó primero",
            })}
            lead={pick(locale, {
              ko: "GCM이 아이들을 위해 설계한 전술반 커리큘럼은, 공개되자마자 한국을 넘어 북미·유럽·아시아의 테니스 교육 기관들이 함께하고 싶다며 먼저 연락해 온 프로그램입니다. 놀이에서 실전까지, 모든 드릴에는 분명한 목표와 발달 효과가 담겨 있습니다.",
              en: "The tactical curriculum GCM designed for children drew interest the moment it was shared — tennis academies across North America, Europe, and Asia reached out to work with us. From play to real match play, every drill carries a clear goal and a developmental effect.",
              zh: "GCM 为孩子们设计的战术课程一经公开，便吸引了来自北美、欧洲、亚洲的网球教育机构主动联系、希望合作。从游戏到实战，每项训练都蕴含明确的目标与发展效果。",
              ja: "GCMが子どものために設計した戦術クラスのカリキュラムは、公開されるや否や、韓国を越えて北米・欧州・アジアのテニス教育機関が「一緒にやりたい」と先に連絡してきたプログラムです。遊びから実戦まで、すべてのドリルに明確な目標と発達効果が込められています。",
              it: "Il curriculum tattico che GCM ha progettato per i bambini ha attirato interesse appena condiviso: accademie di tennis in Nord America, Europa e Asia ci hanno contattati per collaborare. Dal gioco alla partita vera, ogni esercizio ha un obiettivo chiaro e un effetto di sviluppo.",
              fr: "Le programme tactique conçu par GCM pour les enfants a suscité l'intérêt dès sa présentation : des académies de tennis d'Amérique du Nord, d'Europe et d'Asie nous ont contactés pour collaborer. Du jeu au vrai match, chaque exercice a un objectif clair et un effet de développement.",
              es: "El currículo táctico que GCM diseñó para los niños despertó interés en cuanto se dio a conocer: academias de tenis de Norteamérica, Europa y Asia nos contactaron para colaborar. Del juego al partido real, cada ejercicio tiene un objetivo claro y un efecto de desarrollo.",
            })}
          />
          </div>

          <div className="relative mx-auto mt-4 w-full max-w-sm overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 lg:mt-0 lg:max-w-none">
            <Image
              src="/img/kids-curriculum-photo.webp"
              alt={pick(locale, {
                ko: "시설 좋은 테니스장에서 활기차게 테니스를 배우는 GCM 키즈",
                en: "GCM kids actively learning tennis at a premium tennis facility",
                zh: "在优质网球场地活力满满地学习网球的 GCM 儿童",
                ja: "設備の整ったテニス施設で活発にテニスを学ぶ GCM キッズ",
                it: "Bambini GCM che imparano il tennis con energia in un centro tennis di alto livello",
                fr: "Des enfants GCM qui apprennent le tennis avec énergie dans un centre de tennis haut de gamme",
                es: "Niños de GCM aprendiendo tenis con energía en unas instalaciones de tenis de primer nivel",
              })}
              width={900}
              height={1125}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={i} className="rounded-2xl border border-line bg-card/40 p-6">
              <div className="font-display text-4xl font-bold tracking-tight text-court sm:text-5xl">
                {s.value}
              </div>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">
                {t(s.label)}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8 PARTS */}
      <Section id="curriculum">
        <div className="space-y-6">
          {kidsCurriculum.map((part) => (
            <article
              key={part.no}
              className="overflow-hidden rounded-2xl border border-line bg-card/30"
            >
              <div className="grid grid-cols-1 md:grid-cols-[minmax(0,22rem)_1fr]">
                {/* 왼쪽: 파트 개요 */}
                <div className="border-b border-line bg-court-gradient p-7 text-white md:border-b-0 md:border-r">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-white/70">
                    {part.no} · {t(part.theme)}
                  </span>
                  <h3 className="mt-3 break-keep font-display text-xl font-bold leading-snug sm:text-2xl">
                    {t(part.title)}
                  </h3>
                  <div className="mt-5 rounded-xl bg-white/10 p-4">
                    <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
                      {goalLabel}
                    </span>
                    <p className="mt-1.5 break-keep text-sm leading-relaxed text-white/90">
                      {t(part.goal)}
                    </p>
                  </div>
                </div>

                {/* 오른쪽: 드릴 목록 */}
                <ul className="divide-y divide-line">
                  {part.drills.map((d, i) => (
                    <li key={i} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:gap-5">
                      <div className="sm:w-1/2">
                        <h4 className="break-keep font-display text-base font-bold text-ink">
                          {t(d.name)}
                        </h4>
                        <p className="mt-1 break-keep text-sm leading-relaxed text-muted">
                          {t(d.desc)}
                        </p>
                      </div>
                      <div className="sm:w-1/2">
                        <div className="inline-flex items-start gap-2 rounded-lg bg-court/[0.07] px-3 py-2">
                          <span className="mt-px font-display text-[10px] font-bold uppercase tracking-[0.18em] text-court-bright">
                            {effectLabel}
                          </span>
                          <span className="break-keep text-sm leading-relaxed text-ink/80">
                            {t(d.effect)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* WHY GLOBAL ACADEMIES */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="Built to a Global Standard"
          title={t(whyTitle)}
          center
          lead={pick(locale, {
            ko: "전 세계 코트가 주목한 이 설계를, 한국에 있다면 가장 가까이에서 누릴 수 있습니다.",
            en: "The design courts worldwide have taken note of — and if you're in Korea, it's right at your doorstep.",
            zh: "这套设计已被全球球场关注——而如果你在韩国，它就近在身边。",
            ja: "世界のコートが注目したこの設計を、韓国にいるなら最も近くで受けられます。",
            it: "Un progetto notato dai campi di tutto il mondo — e se sei in Corea, ce l'hai proprio accanto.",
            fr: "Une conception remarquée par des courts du monde entier — et si vous êtes en Corée, elle est juste à côté de vous.",
            es: "Un diseño que han notado canchas de todo el mundo — y si estás en Corea, lo tienes al lado.",
          })}
        />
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

      {/* CHOSEN BEYOND BORDERS — 전 세계 선수가 먼저 찾는 이유 + 한국 접근성 */}
      <Section tone="court">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-white/70">
            Beyond Borders
          </p>
          <h2 className="mt-4 break-keep font-display text-3xl font-bold leading-tight sm:text-4xl">
            {pick(locale, {
              ko: "북미 · 유럽 · 아시아의 선수들이 먼저 찾는 이유",
              en: "Why Players from North America, Europe, and Asia Reach Out First",
              zh: "北美 · 欧洲 · 亚洲的选手为何主动找来",
              ja: "北米 · 欧州 · アジアの選手が先に訪ねてくる理由",
              it: "Perché gli atleti di Nord America, Europa e Asia ci cercano per primi",
              fr: "Pourquoi les joueurs d'Amérique du Nord, d'Europe et d'Asie nous contactent en premier",
              es: "Por qué los jugadores de Norteamérica, Europa y Asia nos buscan primero",
            })}
          </h2>
          <p className="mt-4 break-keep leading-relaxed text-white/80">
            {pick(locale, {
              ko: "다른 나라의 선수와 가족들이 “여기서 훈련받고 싶다”며 먼저 연락해 옵니다. 드릴 하나로 끝나는 곳이 아니라, 선수 곁에서 진학과 커리어까지 — 차별화된 로드맵으로 선수의 미래를 함께 설계하기 때문입니다. 그리고 한국에 있다면, 이 커리큘럼과 기회를 지금 바로 누릴 수 있습니다.",
              en: "Players and families abroad reach out first, asking to train here. Not because we run drills, but because we stay beside each player all the way to admissions and career — designing their future with a roadmap that sets them apart. And if you're in Korea, this curriculum and opportunity are already within reach.",
              zh: "来自其他国家的选手与家庭会主动联系，希望在这里训练。因为我们不止于训练项目，而是陪在选手身边，一路到升学与职业——以差异化的路线图共同规划他们的未来。而如果你在韩国，这套课程与机会，现在就触手可及。",
              ja: "他国の選手や家族が「ここで訓練を受けたい」と自ら連絡してきます。ドリルで終わる場所ではなく、選手のそばで進学とキャリアまで——差別化されたロードマップで選手の未来を共に設計するからです。そして韓国にいるなら、このカリキュラムと機会を今すぐ受けられます。",
              it: "Atleti e famiglie dall'estero ci contattano per primi, chiedendo di allenarsi qui. Non perché facciamo esercizi, ma perché restiamo accanto a ogni atleta fino all'ammissione e alla carriera, progettando il suo futuro con una roadmap distintiva. E se sei in Corea, questo curriculum e questa opportunità sono già a portata di mano.",
              fr: "Des joueurs et des familles de l'étranger nous contactent en premier pour s'entraîner ici. Non pas parce que nous faisons des exercices, mais parce que nous restons aux côtés de chaque joueur jusqu'aux admissions et à la carrière, en concevant son avenir avec une feuille de route qui le distingue. Et si vous êtes en Corée, ce programme et cette opportunité sont déjà à votre portée.",
              es: "Jugadores y familias del extranjero nos contactan primero para entrenar aquí. No porque hagamos ejercicios, sino porque acompañamos a cada jugador hasta la admisión y la carrera, diseñando su futuro con una hoja de ruta que lo distingue. Y si estás en Corea, este currículo y esta oportunidad ya están a tu alcance.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="white">
              {pick(locale, { ko: "키즈 상담 신청", en: "Request a Kids Consultation", zh: "预约儿童咨询", ja: "キッズ相談を申し込む", it: "Richiedi una consulenza Kids", fr: "Demander un conseil Kids", es: "Solicitar asesoría Kids" })}
            </Button>
            <Button href="/global-career-track" variant="outline-light">
              {pick(locale, { ko: "진학 · 커리어 로드맵 보기", en: "See the Career Roadmap", zh: "查看升学·职业路线图", ja: "進学 · キャリアのロードマップを見る", it: "Scopri la roadmap di carriera", fr: "Voir la feuille de route de carrière", es: "Ver la hoja de ruta de carrera" })}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
