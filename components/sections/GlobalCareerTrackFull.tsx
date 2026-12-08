import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/**
 * GCM GLOBAL CAREER TRACK — 장기 성장 프레임워크 전용 페이지 본문.
 * 5단계 트랙 + 서비스/가치 표 + 3대 핵심 축 + 슬로건. (7개 로케일 다국어)
 */

export async function GlobalCareerTrackFull() {
  const locale = await getLocale();

  const STAGES: { no: string; name: string; headline: string; desc: string }[] = [
    {
      no: "01",
      name: "DISCOVER",
      headline: pick(locale, {
        ko: "자녀의 가능성을 발견합니다.",
        en: "We discover your child's potential.",
        zh: "发现孩子的可能性。",
        ja: "子どもの可能性を見つけます。",
        it: "Scopriamo il potenziale di tuo figlio.",
        fr: "Nous révélons le potentiel de votre enfant.",
        es: "Descubrimos el potencial de su hijo.",
      }),
      desc: pick(locale, {
        ko: "운동 적성, 성향, 목표, 학업과 언어 역량을 살펴보고 개인별 성장 방향을 설정합니다.",
        en: "We look at athletic aptitude, temperament, goals, and academic and language ability to set a personal direction for growth.",
        zh: "考察运动天赋、性格、目标以及学业与语言能力，为每个孩子制定专属的成长方向。",
        ja: "運動適性、性格、目標、学業と語学力を見極め、一人ひとりの成長の方向性を定めます。",
        it: "Osserviamo attitudine atletica, indole, obiettivi e competenze scolastiche e linguistiche per definire un percorso di crescita personale.",
        fr: "Nous examinons les aptitudes sportives, le tempérament, les objectifs ainsi que les compétences scolaires et linguistiques pour définir une trajectoire de croissance personnalisée.",
        es: "Observamos la aptitud deportiva, el carácter, los objetivos y las competencias académicas y lingüísticas para definir una dirección de crecimiento personalizada.",
      }),
    },
    {
      no: "02",
      name: "DEVELOP",
      headline: pick(locale, {
        ko: "경쟁력과 경험을 축적합니다.",
        en: "We build competitiveness and experience.",
        zh: "积累竞争力与经验。",
        ja: "競争力と経験を積み重ねます。",
        it: "Costruiamo competitività ed esperienza.",
        fr: "Nous bâtissons compétitivité et expérience.",
        es: "Acumulamos competitividad y experiencia.",
      }),
      desc: pick(locale, {
        ko: "훈련, 경기 기록, UTR, 대회 경험, 영어 소통, 자기관리 역량을 단계적으로 발전시킵니다.",
        en: "We develop training, match records, UTR, tournament experience, English communication, and self-management step by step.",
        zh: "循序渐进地提升训练、比赛记录、UTR、赛事经验、英语沟通与自我管理能力。",
        ja: "トレーニング、試合記録、UTR、大会経験、英語でのコミュニケーション、自己管理の力を段階的に伸ばします。",
        it: "Sviluppiamo passo dopo passo allenamento, risultati di gara, UTR, esperienza nei tornei, comunicazione in inglese e autogestione.",
        fr: "Nous développons progressivement l'entraînement, les résultats de matchs, l'UTR, l'expérience en tournoi, la communication en anglais et l'autogestion.",
        es: "Desarrollamos paso a paso el entrenamiento, los registros de partidos, el UTR, la experiencia en torneos, la comunicación en inglés y la autogestión.",
      }),
    },
    {
      no: "03",
      name: "EXPLORE",
      headline: pick(locale, {
        ko: "가능한 진로를 탐색합니다.",
        en: "We explore the possible paths ahead.",
        zh: "探索可能的发展方向。",
        ja: "進める進路を探ります。",
        it: "Esploriamo i percorsi possibili.",
        fr: "Nous explorons les voies possibles.",
        es: "Exploramos las trayectorias posibles.",
      }),
      desc: pick(locale, {
        ko: "선수, 코치, 미국 대학 진학, 스포츠 산업, 다양한 전문 분야를 자녀의 관심과 역량에 맞춰 탐색합니다.",
        en: "We explore paths as a player, a coach, a U.S. university student, the sports industry, and other professional fields, matched to the child's interests and abilities.",
        zh: "依据孩子的兴趣与能力，探索选手、教练、升入美国大学、体育产业等多元专业领域。",
        ja: "選手、コーチ、アメリカの大学進学、スポーツ産業など、さまざまな専門分野を子どもの興味と適性に合わせて探ります。",
        it: "Esploriamo i percorsi come atleta, allenatore, studente universitario negli Stati Uniti, nell'industria sportiva e in altri campi professionali, in base agli interessi e alle capacità del bambino.",
        fr: "Nous explorons les voies de joueur, d'entraîneur, d'études dans une université américaine, de l'industrie du sport et d'autres domaines professionnels, selon les intérêts et les aptitudes de l'enfant.",
        es: "Exploramos los caminos como jugador, entrenador, estudiante en una universidad de EE. UU., la industria del deporte y otros campos profesionales, según los intereses y capacidades del niño.",
      }),
    },
    {
      no: "04",
      name: "PLAN",
      headline: pick(locale, {
        ko: "현실적인 경로를 설계합니다.",
        en: "We design a realistic path.",
        zh: "规划切实可行的路径。",
        ja: "現実的な道筋を設計します。",
        it: "Progettiamo un percorso realistico.",
        fr: "Nous concevons un parcours réaliste.",
        es: "Diseñamos una ruta realista.",
      }),
      desc: pick(locale, {
        ko: "대학별 입학 및 운동 자격, 학업, 영어, 경기력, 재정 지원 조건을 검토해 실행 계획을 세웁니다.",
        en: "We review each university's admission and athletic eligibility, academics, English, playing level, and financial aid requirements to build an action plan.",
        zh: "审视各大学的入学与运动资格、学业、英语、竞技水平及资助条件，制定可执行的行动计划。",
        ja: "大学ごとの入学・競技資格、学業、英語、競技力、学費支援の条件を検討し、実行計画を立てます。",
        it: "Esaminiamo i requisiti di ammissione e di idoneità sportiva, accademici, di inglese, di livello di gioco e di sostegno finanziario di ogni università per costruire un piano d'azione.",
        fr: "Nous examinons les conditions d'admission et d'éligibilité sportive, les exigences scolaires, d'anglais, de niveau de jeu et d'aide financière de chaque université pour établir un plan d'action.",
        es: "Revisamos los requisitos de admisión y elegibilidad deportiva, académicos, de inglés, de nivel de juego y de ayuda financiera de cada universidad para elaborar un plan de acción.",
      }),
    },
    {
      no: "05",
      name: "MENTOR",
      headline: pick(locale, {
        ko: "선택의 과정에 함께합니다.",
        en: "We walk alongside every choice.",
        zh: "陪伴每一次选择。",
        ja: "選択の過程に寄り添います。",
        it: "Accompagniamo ogni scelta.",
        fr: "Nous accompagnons chaque choix.",
        es: "Acompañamos cada decisión.",
      }),
      desc: pick(locale, {
        ko: "성장 상황에 따라 목표를 점검하고, 진로가 바뀌더라도 다음 선택을 함께 고민합니다.",
        en: "We revisit the goals as the child grows, and even if the path changes, we think through the next choice together.",
        zh: "随着成长情况检视目标；即使方向改变，也与孩子一起思考下一步的选择。",
        ja: "成長の状況に応じて目標を見直し、進路が変わっても次の選択を一緒に考えます。",
        it: "Rivediamo gli obiettivi man mano che il bambino cresce e, anche se il percorso cambia, riflettiamo insieme sulla scelta successiva.",
        fr: "Nous réexaminons les objectifs à mesure que l'enfant grandit et, même si la voie change, nous réfléchissons ensemble au prochain choix.",
        es: "Revisamos los objetivos a medida que el niño crece y, aunque el rumbo cambie, pensamos juntos la siguiente decisión.",
      }),
    },
  ];

  const SERVICES: { key: string; service: string; value: string }[] = [
    {
      key: "report",
      service: pick(locale, {
        ko: "개인별 성장 리포트",
        en: "Personalized growth report",
        zh: "个人成长报告",
        ja: "個人別の成長レポート",
        it: "Report di crescita personalizzato",
        fr: "Rapport de croissance personnalisé",
        es: "Informe de crecimiento personalizado",
      }),
      value: pick(locale, {
        ko: "자녀가 어떻게 발전하고 있는지 확인",
        en: "See how your child is progressing",
        zh: "了解孩子的成长进展",
        ja: "子どもがどのように成長しているかを確認",
        it: "Vedere come sta progredendo tuo figlio",
        fr: "Voir comment votre enfant progresse",
        es: "Ver cómo progresa su hijo",
      }),
    },
    {
      key: "utr",
      service: pick(locale, {
        ko: "UTR 및 경기 기록 관리",
        en: "UTR and match record tracking",
        zh: "UTR 与比赛记录管理",
        ja: "UTR・試合記録の管理",
        it: "Gestione di UTR e risultati di gara",
        fr: "Suivi de l'UTR et des résultats de matchs",
        es: "Gestión del UTR y los registros de partidos",
      }),
      value: pick(locale, {
        ko: "객관적인 경기력 변화 확인",
        en: "See objective changes in performance",
        zh: "客观掌握竞技水平的变化",
        ja: "客観的な競技力の変化を確認",
        it: "Vedere i cambiamenti oggettivi del rendimento",
        fr: "Voir l'évolution objective des performances",
        es: "Ver los cambios objetivos en el rendimiento",
      }),
    },
    {
      key: "english",
      service: pick(locale, {
        ko: "영어 학습 및 소통 기록",
        en: "English learning and communication log",
        zh: "英语学习与沟通记录",
        ja: "英語学習・コミュニケーションの記録",
        it: "Registro dell'apprendimento e della comunicazione in inglese",
        fr: "Suivi de l'apprentissage et de la communication en anglais",
        es: "Registro de aprendizaje y comunicación en inglés",
      }),
      value: pick(locale, {
        ko: "글로벌 역량의 발전 확인",
        en: "See global skills develop",
        zh: "见证全球化能力的成长",
        ja: "グローバルな力の成長を確認",
        it: "Vedere crescere le competenze globali",
        fr: "Voir se développer les compétences internationales",
        es: "Ver cómo se desarrollan las competencias globales",
      }),
    },
    {
      key: "roadmap",
      service: pick(locale, {
        ko: "미국 대학 진학 로드맵",
        en: "U.S. university admissions roadmap",
        zh: "美国大学升学路线图",
        ja: "アメリカ大学進学のロードマップ",
        it: "Roadmap per l'ammissione alle università statunitensi",
        fr: "Feuille de route pour l'admission aux universités américaines",
        es: "Hoja de ruta para la admisión a universidades de EE. UU.",
      }),
      value: pick(locale, {
        ko: "준비해야 할 사항과 시기 확인",
        en: "Know what to prepare and when",
        zh: "明确需要准备的事项与时间",
        ja: "準備すべきことと時期を確認",
        it: "Sapere cosa preparare e quando",
        fr: "Savoir quoi préparer et à quel moment",
        es: "Saber qué preparar y cuándo",
      }),
    },
    {
      key: "counsel",
      service: pick(locale, {
        ko: "정기 진로 상담",
        en: "Regular career counseling",
        zh: "定期的发展规划咨询",
        ja: "定期的な進路相談",
        it: "Consulenza regolare sul percorso",
        fr: "Accompagnement d'orientation régulier",
        es: "Asesoramiento de orientación periódico",
      }),
      value: pick(locale, {
        ko: "자녀의 방향을 함께 점검",
        en: "Review your child's direction together",
        zh: "共同检视孩子的发展方向",
        ja: "子どもの方向性を一緒に確認",
        it: "Verificare insieme la direzione di tuo figlio",
        fr: "Faire le point ensemble sur la direction de votre enfant",
        es: "Revisar juntos la dirección de su hijo",
      }),
    },
  ];

  const PILLARS: { no: string; eyebrow: string; title: string; desc: string }[] = [
    {
      no: "01",
      eyebrow: "EDUCATION",
      title: "BUILD THE PERSON.",
      desc: pick(locale, {
        ko: "테니스를 통해 실력뿐 아니라 판단력, 회복탄력성, 자기관리, 책임감을 기릅니다.",
        en: "Through tennis we build not only skill but judgment, resilience, self-management, and responsibility.",
        zh: "通过网球，不仅锤炼球技，更培养判断力、抗挫力、自我管理与责任感。",
        ja: "テニスを通して実力だけでなく、判断力、回復力、自己管理、責任感を育てます。",
        it: "Attraverso il tennis coltiviamo non solo l'abilità, ma anche il giudizio, la resilienza, l'autogestione e il senso di responsabilità.",
        fr: "Par le tennis, nous cultivons non seulement le talent, mais aussi le jugement, la résilience, l'autogestion et le sens des responsabilités.",
        es: "A través del tenis cultivamos no solo la técnica, sino también el criterio, la resiliencia, la autogestión y la responsabilidad.",
      }),
    },
    {
      no: "02",
      eyebrow: "OPPORTUNITY",
      title: "OPEN THE WORLD.",
      desc: pick(locale, {
        ko: "국제 경험, 영어, 미국 대학 진학, 글로벌 네트워크 등 더 넓은 기회를 탐색합니다.",
        en: "We open wider opportunities: international experience, English, U.S. university admissions, and a global network.",
        zh: "探索更广阔的机会——国际经历、英语、升入美国大学与全球人脉。",
        ja: "国際経験、英語、アメリカの大学進学、グローバルなネットワークなど、より広い機会を探ります。",
        it: "Apriamo opportunità più ampie: esperienza internazionale, inglese, ammissione alle università statunitensi e una rete globale.",
        fr: "Nous ouvrons des opportunités plus larges : expérience internationale, anglais, admission dans les universités américaines et réseau mondial.",
        es: "Abrimos oportunidades más amplias: experiencia internacional, inglés, admisión a universidades de EE. UU. y una red global.",
      }),
    },
    {
      no: "03",
      eyebrow: "GUIDANCE",
      title: "DESIGN THE FUTURE.",
      desc: pick(locale, {
        ko: "선수 이후까지 고려하며 자녀의 가능성과 선택에 맞는 진로를 함께 설계합니다.",
        en: "Looking beyond the playing years, we design a path together that fits the child's potential and choices.",
        zh: "着眼于选手生涯之后，与孩子一起设计契合其潜力与选择的发展道路。",
        ja: "選手としての時期の先まで見据え、子どもの可能性と選択に合う進路を一緒に設計します。",
        it: "Guardando oltre gli anni da atleta, progettiamo insieme un percorso adatto al potenziale e alle scelte del bambino.",
        fr: "En regardant au-delà des années de compétition, nous concevons ensemble un parcours adapté au potentiel et aux choix de l'enfant.",
        es: "Mirando más allá de los años como jugador, diseñamos juntos una trayectoria acorde al potencial y las decisiones del niño.",
      }),
    },
  ];

  return (
    <>
      {/* 인트로 + 5단계 트랙 */}
      <Section id="track">
        <div className="mx-auto mb-10 max-w-3xl overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 sm:mb-12">
          <Image
            src="/img/global-career-track-hero.webp"
            alt={pick(locale, {
              ko: "노을 진 테니스 코트로 걸어 들어가는 유소년 선수",
              en: "A young tennis player walking onto a court at sunset",
              zh: "一名少年球员在日落时走向网球场",
              ja: "夕暮れのテニスコートへ歩いていく少年選手",
              it: "Una giovane giocatrice di tennis che entra in campo al tramonto",
              fr: "Une jeune joueuse de tennis entrant sur le court au coucher du soleil",
              es: "Una joven jugadora de tenis caminando hacia la cancha al atardecer",
            })}
            width={2000}
            height={1344}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full"
          />
        </div>
        <SectionHeading
          eyebrow="GCM Global Career Track"
          title={pick(locale, {
            ko: "GCM 선수 성장 프로젝트",
            en: "GCM Player Growth Project",
            zh: "GCM 球员成长计划",
            ja: "GCM 選手成長プロジェクト",
            it: "GCM Player Growth Project",
            fr: "GCM Player Growth Project",
            es: "GCM Player Growth Project",
          })}
          lead={pick(locale, {
            ko: "A Long-Term Development Framework — 자녀의 가능성을 발견하는 것에서 시작해, 선수 이후의 미래까지 함께 설계하는 다섯 단계.",
            en: "A Long-Term Development Framework — five stages that begin with discovering your child's potential and go on to design the future beyond their playing years.",
            zh: "A Long-Term Development Framework — 从发现孩子的可能性开始，直至共同规划选手生涯之后的未来，共五个阶段。",
            ja: "A Long-Term Development Framework — 子どもの可能性を見つけることから始まり、選手としての先の未来まで一緒に設計する五つの段階。",
            it: "A Long-Term Development Framework — cinque fasi che iniziano con la scoperta del potenziale di tuo figlio e arrivano a progettare il futuro oltre gli anni da atleta.",
            fr: "A Long-Term Development Framework — cinq étapes qui commencent par révéler le potentiel de votre enfant et vont jusqu'à concevoir l'avenir au-delà de ses années de compétition.",
            es: "A Long-Term Development Framework — cinco etapas que comienzan descubriendo el potencial de su hijo y llegan a diseñar el futuro más allá de sus años como jugador.",
          })}
        />

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink/85">
          {pick(locale, {
            ko: "GCM은 자녀의 현재 실력만 보는 것이 아니라, 자녀가 앞으로 어떤 사람이 될 수 있을지를 생각합니다. 선수, 미국 대학 진학, 그리고 또 다른 전문 분야까지 — 자녀가 더 많은 선택지를 가질 수 있도록 다섯 단계로 체계적으로 준비합니다.",
            en: "GCM looks not only at a child's current ability, but at who that child can become. A player, a U.S. university student, and yet another professional field — we prepare systematically across five stages so that your child can have more choices.",
            zh: "GCM 不只看孩子当下的实力，更思考这个孩子未来能成为怎样的人。成为选手、升入美国大学，乃至走向其他专业领域——我们以五个阶段系统地准备，让孩子拥有更多选择。",
            ja: "GCMは子どもの今の実力だけを見るのではなく、その子がこれからどんな人になれるかを考えます。選手、アメリカの大学進学、そしてまた別の専門分野まで — 子どもがより多くの選択肢を持てるよう、五つの段階で体系的に準備します。",
            it: "GCM non guarda solo alle capacità attuali di un bambino, ma a chi può diventare. Atleta, studente universitario negli Stati Uniti e ancora un altro campo professionale: prepariamo in modo sistematico lungo cinque fasi, perché tuo figlio possa avere più scelte.",
            fr: "GCM ne regarde pas seulement le niveau actuel de l'enfant, mais ce qu'il peut devenir. Joueur, étudiant dans une université américaine, et encore un autre domaine professionnel : nous préparons de façon systématique sur cinq étapes, pour que votre enfant dispose de plus de choix.",
            es: "GCM no mira solo la capacidad actual del niño, sino en quién puede convertirse. Jugador, estudiante en una universidad de EE. UU. y aún otro campo profesional: preparamos de forma sistemática a lo largo de cinco etapas para que su hijo tenga más opciones.",
          })}
        </p>

        <ol className="mt-12 space-y-0">
          {STAGES.map((s, i) => (
            <li
              key={s.no}
              className={`grid gap-4 py-7 sm:grid-cols-[88px_1fr] ${
                i < STAGES.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <div className="flex items-baseline gap-2 sm:flex-col sm:gap-1">
                <span className="font-display text-2xl font-extrabold text-court">{s.no}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  STAGE
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-court">
                  {s.name}
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-ink sm:text-xl">
                  {s.headline}
                </p>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 제공 서비스 / 학부모가 느끼는 가치 */}
      <Section id="services" tone="muted">
        <SectionHeading
          eyebrow="What We Provide"
          title={pick(locale, {
            ko: "제공 서비스와 학부모가 느끼는 가치",
            en: "What we provide and the value parents feel",
            zh: "我们提供的服务与家长感受到的价值",
            ja: "提供するサービスと保護者が感じる価値",
            it: "Ciò che offriamo e il valore che i genitori percepiscono",
            fr: "Ce que nous offrons et la valeur que les parents ressentent",
            es: "Lo que ofrecemos y el valor que sienten los padres",
          })}
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-base">
          <div className="grid grid-cols-2 bg-card/60 text-sm font-semibold text-ink">
            <div className="px-5 py-4 sm:px-7">
              {pick(locale, {
                ko: "제공 서비스",
                en: "What we provide",
                zh: "提供的服务",
                ja: "提供サービス",
                it: "Ciò che offriamo",
                fr: "Ce que nous offrons",
                es: "Lo que ofrecemos",
              })}
            </div>
            <div className="border-l border-line px-5 py-4 sm:px-7">
              {pick(locale, {
                ko: "학부모가 느끼는 가치",
                en: "The value parents feel",
                zh: "家长感受到的价值",
                ja: "保護者が感じる価値",
                it: "Il valore che i genitori percepiscono",
                fr: "La valeur que les parents ressentent",
                es: "El valor que sienten los padres",
              })}
            </div>
          </div>
          {SERVICES.map((r) => (
            <div key={r.key} className="grid grid-cols-2 border-t border-line">
              <div className="px-5 py-4 text-base font-medium text-ink sm:px-7">{r.service}</div>
              <div className="border-l border-line px-5 py-4 text-base text-muted sm:px-7">
                {r.value}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 3대 핵심 축 */}
      <Section id="pillars">
        <SectionHeading
          eyebrow="Three Pillars"
          title={pick(locale, {
            ko: "브랜드의 세 가지 핵심 축",
            en: "The brand's three pillars",
            zh: "品牌的三大核心支柱",
            ja: "ブランドの三つの柱",
            it: "I tre pilastri del marchio",
            fr: "Les trois piliers de la marque",
            es: "Los tres pilares de la marca",
          })}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.no} className="rounded-2xl border border-line bg-base p-7">
              <span className="font-display text-sm font-bold text-court">
                {p.no} · {p.eyebrow}
              </span>
              <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">
                {p.title}
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted">{p.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-2xl border-l-2 border-court pl-5 text-lg font-semibold leading-relaxed text-ink">
          {pick(locale, {
            ko: "GCM은 자녀의 미래를 대신 결정하는 곳이 아니라, 자녀가 더 많은 선택지를 가질 수 있도록 준비시키는 곳입니다.",
            en: "GCM is not a place that decides a child's future for them, but a place that prepares your child to have more choices.",
            zh: "GCM 不是替孩子决定未来的地方，而是让孩子拥有更多选择的准备之所。",
            ja: "GCMは子どもの未来を代わりに決める場所ではなく、子どもがより多くの選択肢を持てるように準備する場所です。",
            it: "GCM non è un luogo che decide al posto del bambino il suo futuro, ma un luogo che prepara tuo figlio ad avere più scelte.",
            fr: "GCM n'est pas un lieu qui décide à la place de l'enfant de son avenir, mais un lieu qui prépare votre enfant à disposer de plus de choix.",
            es: "GCM no es un lugar que decide el futuro del niño por él, sino un lugar que prepara a su hijo para tener más opciones.",
          })}
        </p>
      </Section>

      {/* 슬로건 + CTA */}
      <Section tone="court" compact>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            BEYOND TENNIS.
            <br />
            BEYOND LIMITS.
          </p>
          <p className="mx-auto mt-5 max-w-xl break-keep text-base leading-relaxed text-white/85">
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
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/consulting" variant="lime">
              {pick(locale, {
                ko: "상담하기",
                en: "Get in touch",
                zh: "预约咨询",
                ja: "相談する",
                it: "Richiedi una consulenza",
                fr: "Nous contacter",
                es: "Solicitar asesoramiento",
              })}
            </Button>
            <Button href="/about" variant="outline-light">
              {pick(locale, {
                ko: "아카데미 소개",
                en: "About the academy",
                zh: "了解学院",
                ja: "アカデミー紹介",
                it: "Scopri l'accademia",
                fr: "Découvrir l'académie",
                es: "Conocer la academia",
              })}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
