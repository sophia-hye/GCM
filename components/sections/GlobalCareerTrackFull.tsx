import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/**
 * GCM GLOBAL CAREER TRACK — 전 생애 성장·진로 지원 체계 전용 페이지 본문.
 * ONE JOURNEY. EVERY STAGE. — 만 6세 유소년부터 대학생·현역 선수까지 연령 제한 없이
 * 성장 단계에 맞춰 경기력·학업·언어·국제 경험과 진로를 연결한다.
 *
 * 주의(법적 표현): 학력 인정과 대학 입학 자격은 국가·학교·대학별로 다르며,
 * GCM 직접 교육과 외부 공인기관을 통한 학력 취득 과정은 구분한다.
 * GCM이 학력 인정·입학 자격을 일괄 보장한다고 표현하지 않는다.
 *
 * i18n: 7개 로케일 완역 (ko/en/zh/ja/it/fr/es).
 */

export async function GlobalCareerTrackFull() {
  const locale = await getLocale();

  // 01. THINK BEYOND BORDERS — 세계 무대에서 필요한 여섯 가지 경쟁력
  const COMPETENCIES: { no: string; name: string; title: string; desc: string }[] = [
    {
      no: "01",
      name: "ATHLETIC READINESS",
      title: pick(locale, {
        ko: "국제 경쟁력을 갖춘 경기력",
        en: "Match play ready for the world",
        zh: "具备国际竞争力的竞技水平",
        ja: "国際競争力を備えた競技力",
        it: "Un gioco pronto per il mondo",
        fr: "Un jeu prêt pour le monde",
        es: "Un juego listo para el mundo",
      }),
      desc: pick(locale, {
        ko: "국내외 다양한 경쟁 환경에서도 기량을 발휘할 수 있도록 기본기, 신체 능력, 경기 운영과 실전 대응력을 발전시킵니다.",
        en: "We develop fundamentals, physical ability, match management, and in-game response so a player can perform across varied competitive environments at home and abroad.",
        zh: "培养基本功、身体能力、比赛掌控与临场应对，让球员在国内外各种竞争环境中都能发挥实力。",
        ja: "国内外のさまざまな競争環境でも実力を発揮できるよう、基本技術、身体能力、ゲームメイクと実戦対応力を伸ばします。",
        it: "Sviluppiamo fondamentali, capacità fisiche, gestione della partita e risposta in campo, perché il giocatore renda in contesti competitivi diversi, in patria e all'estero.",
        fr: "Nous développons les fondamentaux, la condition physique, la gestion du match et la réponse en jeu, pour que le joueur performe dans des environnements compétitifs variés, au pays comme à l'étranger.",
        es: "Desarrollamos los fundamentos, la capacidad física, la gestión del partido y la respuesta en juego para que el jugador rinda en distintos entornos competitivos, dentro y fuera del país.",
      }),
    },
    {
      no: "02",
      name: "GLOBAL COMMUNICATION",
      title: pick(locale, {
        ko: "세계와 연결되는 언어 능력",
        en: "Language that connects to the world",
        zh: "与世界相连的语言能力",
        ja: "世界とつながる言語力",
        it: "Una lingua che collega al mondo",
        fr: "Une langue qui relie au monde",
        es: "Un idioma que conecta con el mundo",
      }),
      desc: pick(locale, {
        ko: "외국인 코치와 선수의 설명을 이해하고, 자신의 의견을 논리적으로 표현하며, 공식적인 자리에서도 자신감 있게 소통하는 영어 활용 능력과 스피치 감각을 키웁니다.",
        en: "We build practical English and speaking skills — understanding foreign coaches and players, expressing opinions clearly, and communicating with confidence in formal settings.",
        zh: "培养实用英语与表达能力——听懂外籍教练和球员的讲解，有条理地表达观点，并在正式场合自信沟通。",
        ja: "外国人コーチや選手の説明を理解し、自分の意見を論理的に表現し、公式の場でも自信を持って伝える実践的な英語力とスピーチ感覚を育てます。",
        it: "Sviluppiamo un inglese pratico e capacità comunicative: capire allenatori e giocatori stranieri, esprimere opinioni con chiarezza e comunicare con sicurezza anche in contesti formali.",
        fr: "Nous développons un anglais pratique et l'aisance à l'oral : comprendre entraîneurs et joueurs étrangers, exprimer ses idées clairement et communiquer avec assurance, même en contexte formel.",
        es: "Desarrollamos un inglés práctico y la soltura al hablar: entender a entrenadores y jugadores extranjeros, expresar opiniones con claridad y comunicarse con confianza incluso en entornos formales.",
      }),
    },
    {
      no: "03",
      name: "ACADEMIC READINESS",
      title: pick(locale, {
        ko: "미래의 선택지를 넓히는 학업 기반",
        en: "Academics that widen future options",
        zh: "拓宽未来选择的学业基础",
        ja: "将来の選択肢を広げる学業基盤",
        it: "Uno studio che amplia le opzioni future",
        fr: "Des études qui élargissent les options futures",
        es: "Estudios que amplían las opciones futuras",
      }),
      desc: pick(locale, {
        ko: "운동에 집중하는 시기에도 학업의 연속성이 유지되도록 학습 습관과 언어 역량을 함께 관리합니다. 국내 학력 체계는 물론 미국·캐나다를 포함한 해외 교육과정과 다양한 학력 인정 경로를 검토해 목표에 맞는 준비 방향을 설계합니다.",
        en: "We keep learning habits and language ability on track even during intense training, and review options — Korean schooling, U.S. and Canadian curricula, and various routes to recognized credentials — to shape a direction that fits each goal.",
        zh: "即使在专注训练的阶段，也同步管理学习习惯与语言能力，保持学业的连续性。我们审视国内学制以及包括美国、加拿大在内的海外课程和多种学历认证路径，设计契合目标的准备方向。",
        ja: "運動に集中する時期でも学業の連続性が保たれるよう、学習習慣と言語力を併せて管理します。国内の学制はもちろん、米国・カナダを含む海外の教育課程やさまざまな学歴認定の経路を検討し、目標に合った準備の方向を設計します。",
        it: "Manteniamo in carreggiata abitudini di studio e competenze linguistiche anche durante gli allenamenti intensi, ed esaminiamo le opzioni — il sistema scolastico coreano, i curricoli di USA e Canada e vari percorsi verso titoli riconosciuti — per definire una direzione adatta a ogni obiettivo.",
        fr: "Nous maintenons les habitudes d'étude et les compétences linguistiques même pendant les entraînements intensifs, et examinons les options — le système scolaire coréen, les cursus américains et canadiens et diverses voies vers des diplômes reconnus — pour définir une orientation adaptée à chaque objectif.",
        es: "Mantenemos los hábitos de estudio y la competencia lingüística incluso durante los entrenamientos intensos, y revisamos las opciones —el sistema escolar coreano, los planes de EE. UU. y Canadá y diversas rutas hacia credenciales reconocidas— para definir una dirección acorde a cada objetivo.",
      }),
    },
    {
      no: "04",
      name: "GLOBAL ETIQUETTE",
      title: pick(locale, {
        ko: "신뢰를 형성하는 국제적 소양",
        en: "Etiquette that builds trust",
        zh: "赢得信任的国际素养",
        ja: "信頼を築く国際的な素養",
        it: "Un'etichetta che costruisce fiducia",
        fr: "Un savoir-être qui inspire confiance",
        es: "Una etiqueta que genera confianza",
      }),
      desc: pick(locale, {
        ko: "시간 약속, 예절, 규칙과 질서에 대한 존중, 문화적 차이에 대한 이해를 익힙니다. 지도자의 피드백을 열린 자세로 수용하면서 자신의 생각도 적절히 표현하고, 다양한 사람과 협력하는 태도를 기릅니다.",
        en: "Punctuality, courtesy, respect for rules, and an understanding of cultural difference — taking feedback with an open mind while expressing one's own view, and working well with many kinds of people.",
        zh: "养成守时、礼仪、尊重规则与秩序、理解文化差异的素养；以开放的态度接受指导者的反馈，同时恰当表达自己的想法，并学会与各种人协作。",
        ja: "時間を守ること、礼儀、ルールと秩序への尊重、文化の違いへの理解を身につけます。指導者のフィードバックを素直に受け止めつつ自分の考えも適切に表現し、多様な人と協力する姿勢を育てます。",
        it: "Puntualità, cortesia, rispetto delle regole e comprensione delle differenze culturali: accogliere i feedback con mente aperta pur esprimendo la propria opinione, e collaborare con persone di ogni tipo.",
        fr: "Ponctualité, courtoisie, respect des règles et compréhension des différences culturelles : accueillir les retours avec ouverture tout en exprimant son point de vue, et bien travailler avec des personnes très diverses.",
        es: "Puntualidad, cortesía, respeto por las reglas y comprensión de las diferencias culturales: recibir los comentarios con mente abierta a la vez que se expresa la propia opinión, y colaborar bien con personas muy distintas.",
      }),
    },
    {
      no: "05",
      name: "PERSONAL INDEPENDENCE",
      title: pick(locale, {
        ko: "스스로 해내는 자기관리 능력",
        en: "Self-management that stands on its own",
        zh: "独立自主的自我管理能力",
        ja: "自分でやり遂げる自己管理力",
        it: "Un'autogestione che sta in piedi da sola",
        fr: "Une autonomie qui tient debout",
        es: "Una autogestión que se sostiene sola",
      }),
      desc: pick(locale, {
        ko: "훈련 준비, 일정 관리, 컨디션 조절, 학습 계획과 자신의 역할에 대한 책임감을 발전시킵니다. 연령과 경험에 맞게 스스로 판단하고 실행하는 독립적인 역량을 키웁니다.",
        en: "Training prep, scheduling, condition management, study planning, and ownership of one's role — building the independence to judge and act for oneself, suited to age and experience.",
        zh: "培养训练准备、日程管理、状态调节、学习规划以及对自身角色的责任感；根据年龄与经验，养成独立判断与执行的能力。",
        ja: "練習の準備、スケジュール管理、コンディション調整、学習計画、そして自分の役割への責任感を育てます。年齢と経験に応じて、自ら判断し実行する独立した力を伸ばします。",
        it: "Preparazione dell'allenamento, gestione dei tempi, cura della condizione, pianificazione dello studio e responsabilità del proprio ruolo: costruire l'indipendenza per giudicare e agire da sé, in base a età ed esperienza.",
        fr: "Préparation de l'entraînement, gestion de l'emploi du temps, de la condition, du plan d'études et responsabilité de son rôle : bâtir l'autonomie pour juger et agir par soi-même, selon l'âge et l'expérience.",
        es: "Preparación del entrenamiento, gestión de horarios, de la condición física, del plan de estudio y responsabilidad sobre el propio papel: construir la autonomía para juzgar y actuar por uno mismo, según la edad y la experiencia.",
      }),
    },
    {
      no: "06",
      name: "CAREER READINESS",
      title: pick(locale, {
        ko: "다음 무대를 설계하는 미래 역량",
        en: "Readiness for the next stage",
        zh: "为下一舞台做准备的未来能力",
        ja: "次の舞台を設計する未来の力",
        it: "La prontezza per il palcoscenico successivo",
        fr: "La préparation pour la prochaine étape",
        es: "La preparación para el siguiente escenario",
      }),
      desc: pick(locale, {
        ko: "선수로서의 성장뿐 아니라 대학 진학, 국제 스포츠 활동, 전문 분야 진출과 선수 이후의 커리어까지 시야를 넓힙니다. 지금의 경험이 미래의 다양한 기회로 이어지도록 준비합니다.",
        en: "Beyond growth as a player — university, international sport, professional fields, and a career after competing — we widen the horizon so today's experience leads to tomorrow's opportunities.",
        zh: "不仅着眼于选手的成长，更拓展至升学、国际体育活动、专业领域以及退役后的职业发展。让当下的经历通向未来的多元机会。",
        ja: "選手としての成長だけでなく、大学進学、国際的なスポーツ活動、専門分野への進出、そして引退後のキャリアまで視野を広げます。今の経験が将来の多様な機会につながるよう備えます。",
        it: "Oltre alla crescita come atleta — università, sport internazionale, campi professionali e una carriera dopo l'agonismo — allarghiamo l'orizzonte perché l'esperienza di oggi porti alle opportunità di domani.",
        fr: "Au-delà de la progression comme joueur — université, sport international, domaines professionnels et une carrière après la compétition — nous élargissons l'horizon pour que l'expérience d'aujourd'hui mène aux occasions de demain.",
        es: "Más allá del crecimiento como jugador —universidad, deporte internacional, campos profesionales y una carrera después de competir— ampliamos el horizonte para que la experiencia de hoy conduzca a las oportunidades de mañana.",
      }),
    },
  ];

  // 02. THE RIGHT TIME TO PREPARE — 성장 단계별 준비 블록
  const PREPARE: { label: string; headline: string; body: string }[] = [
    {
      label: "EARLY FOUNDATION",
      headline: pick(locale, {
        ko: "어릴수록 더 넓은 가능성을 준비할 수 있습니다.",
        en: "The earlier the start, the wider the possibilities.",
        zh: "起步越早，可能性越广。",
        ja: "早く始めるほど、可能性は広がります。",
        it: "Prima si inizia, più ampie sono le possibilità.",
        fr: "Plus on commence tôt, plus les possibilités sont larges.",
        es: "Cuanto antes se empiece, más amplias son las posibilidades.",
      }),
      body: pick(locale, {
        ko: "만 6세부터 시작하는 유소년에게는 운동의 즐거움과 기본기, 바른 생활 습관, 언어에 대한 친숙함이 중요합니다. 이 시기에 축적한 경험은 훗날 국제 대회와 해외 진학에 도전할 때 든든한 기반이 됩니다.",
        en: "For juniors starting from age six, what matters is the joy of the sport, fundamentals, good daily habits, and familiarity with language. Experience gathered now becomes a firm base for international tournaments and study abroad later.",
        zh: "对于六岁起步的少儿，运动的乐趣、基本功、良好的生活习惯以及对语言的熟悉最为重要。此阶段积累的经验，将成为日后挑战国际赛事与海外升学的坚实基础。",
        ja: "6歳から始める子どもには、運動の楽しさ、基本技術、正しい生活習慣、言語への親しみが大切です。この時期に積んだ経験は、将来の国際大会や海外進学に挑むときの確かな土台になります。",
        it: "Per i più piccoli che iniziano a sei anni contano il piacere dello sport, i fondamentali, le buone abitudini quotidiane e la familiarità con la lingua. L'esperienza raccolta ora diventa una base solida per i tornei internazionali e lo studio all'estero.",
        fr: "Pour les plus jeunes qui débutent à six ans, ce qui compte, c'est le plaisir du sport, les fondamentaux, de bonnes habitudes quotidiennes et la familiarité avec la langue. L'expérience acquise maintenant devient une base solide pour les tournois internationaux et les études à l'étranger.",
        es: "Para los más pequeños que empiezan a los seis años, lo que importa es el placer del deporte, los fundamentos, los buenos hábitos diarios y la familiaridad con el idioma. La experiencia reunida ahora se convierte en una base firme para los torneos internacionales y los estudios en el extranjero.",
      }),
    },
    {
      label: "DEVELOPMENT & IMMERSION",
      headline: pick(locale, {
        ko: "실력에 깊이를 더하고, 학업과 언어의 기반을 함께 쌓습니다.",
        en: "Deepen the game while building academics and language together.",
        zh: "深化球技，同时打牢学业与语言的基础。",
        ja: "実力に深みを加えながら、学業と言語の基盤も一緒に築きます。",
        it: "Approfondire il gioco costruendo insieme studio e lingua.",
        fr: "Approfondir le jeu tout en bâtissant ensemble les études et la langue.",
        es: "Profundizar en el juego mientras se construyen juntos los estudios y el idioma.",
      }),
      body: pick(locale, {
        ko: "성장하는 선수에게는 훈련의 집중도와 실전 경험이 중요합니다. GCM은 테니스 성장에 필요한 몰입을 존중하면서도 학업과 영어 소통 역량이 단절되지 않도록 함께 살핍니다.",
        en: "For developing players, focus in training and real match experience matter most. GCM respects the immersion tennis requires while making sure academics and English communication never fall by the wayside.",
        zh: "对成长中的球员而言，训练的专注度与实战经验最为关键。GCM 尊重网球成长所需的投入，同时确保学业与英语沟通能力不被中断。",
        ja: "成長する選手には、練習の集中度と実戦経験が重要です。GCMはテニスの成長に必要な没頭を尊重しつつ、学業と英語でのコミュニケーション力が途切れないよう併せて見守ります。",
        it: "Per i giocatori in crescita contano soprattutto la concentrazione in allenamento e l'esperienza di gara reale. GCM rispetta l'immersione che il tennis richiede, assicurandosi che studio e comunicazione in inglese non restino mai indietro.",
        fr: "Pour les joueurs en développement, la concentration à l'entraînement et l'expérience de match réelle comptent le plus. GCM respecte l'immersion qu'exige le tennis tout en veillant à ce que les études et la communication en anglais ne soient jamais laissées de côté.",
        es: "Para los jugadores en desarrollo, la concentración en el entrenamiento y la experiencia real de competición son lo más importante. GCM respeta la inmersión que exige el tenis y, a la vez, procura que los estudios y la comunicación en inglés nunca queden rezagados.",
      }),
    },
    {
      label: "TRANSITION & NEXT CAREER",
      headline: pick(locale, {
        ko: "이미 성장한 선수에게도 다음 무대는 열려 있습니다.",
        en: "For established players, the next stage is still open.",
        zh: "对已经成长起来的球员，下一舞台依然敞开。",
        ja: "すでに成長した選手にも、次の舞台は開かれています。",
        it: "Anche per i giocatori affermati, il palcoscenico successivo resta aperto.",
        fr: "Pour les joueurs déjà accomplis, la prochaine étape reste ouverte.",
        es: "Para los jugadores ya consolidados, el siguiente escenario sigue abierto.",
      }),
      body: pick(locale, {
        ko: "고등학생과 대학생, 현역 선수에게는 지금까지의 경기 경력과 학업 이력, 언어 역량과 미래 목표를 바탕으로 해외 진출, 대학 진학, 선수 생활의 연장 또는 새로운 전문 분야로의 전환을 검토합니다.",
        en: "For high-schoolers, university students, and current players, we review paths abroad, university admission, extending a playing career, or a move into a new professional field — based on competitive record, academic history, language ability, and future goals.",
        zh: "对于高中生、大学生与现役球员，我们基于其迄今的赛事经历、学业背景、语言能力与未来目标，审视海外发展、升入大学、延续选手生涯或转向新的专业领域等方向。",
        ja: "高校生・大学生・現役選手には、これまでの競技歴と学業歴、言語力、将来の目標をもとに、海外進出、大学進学、選手生活の延長、あるいは新たな専門分野への転換を検討します。",
        it: "Per studenti delle superiori, universitari e giocatori in attività, esaminiamo percorsi all'estero, ammissione all'università, il prolungamento della carriera agonistica o il passaggio a un nuovo campo professionale — in base a record agonistico, storia accademica, competenze linguistiche e obiettivi futuri.",
        fr: "Pour les lycéens, les étudiants et les joueurs en activité, nous examinons les voies à l'étranger, l'admission à l'université, la prolongation d'une carrière de joueur ou le passage vers un nouveau domaine professionnel — à partir du palmarès, du parcours scolaire, des compétences linguistiques et des objectifs futurs.",
        es: "Para estudiantes de secundaria, universitarios y jugadores en activo, revisamos rutas en el extranjero, el acceso a la universidad, la prolongación de la carrera deportiva o el paso a un nuevo campo profesional, en función del historial competitivo, el recorrido académico, la competencia lingüística y los objetivos futuros.",
      }),
    },
  ];

  // 03. FIVE-STAGE DEVELOPMENT SYSTEM
  const STAGES: { no: string; name: string; headline: string; desc: string; outcome: string }[] = [
    {
      no: "01",
      name: "DISCOVER",
      headline: pick(locale, {
        ko: "현재를 이해하고 가능성을 발견합니다.",
        en: "Understand the present, discover the potential.",
        zh: "认识当下，发现可能。",
        ja: "現在を理解し、可能性を見つけます。",
        it: "Capire il presente, scoprire il potenziale.",
        fr: "Comprendre le présent, révéler le potentiel.",
        es: "Entender el presente, descubrir el potencial.",
      }),
      desc: pick(locale, {
        ko: "연령, 경기 수준, 운동 성향, 학업 이력, 영어 활용 능력과 관심 분야를 종합적으로 살펴 현재 상황에 맞는 성장 방향을 설정합니다.",
        en: "We look at age, playing level, temperament, academic history, English ability, and interests together, and set a direction that fits the current situation.",
        zh: "综合考察年龄、竞技水平、运动性格、学业背景、英语能力与兴趣领域，设定契合当前状况的成长方向。",
        ja: "年齢、競技レベル、運動の性向、学業歴、英語力、関心分野を総合的に見て、現状に合った成長の方向を定めます。",
        it: "Osserviamo insieme età, livello di gioco, indole, storia scolastica, capacità in inglese e interessi, e definiamo una direzione adatta alla situazione attuale.",
        fr: "Nous examinons ensemble l'âge, le niveau de jeu, le tempérament, le parcours scolaire, le niveau d'anglais et les centres d'intérêt, et définissons une orientation adaptée à la situation actuelle.",
        es: "Observamos en conjunto la edad, el nivel de juego, el carácter, el historial académico, el nivel de inglés y los intereses, y fijamos una dirección acorde a la situación actual.",
      }),
      outcome: pick(locale, {
        ko: "개인별 현재 역량과 성장 방향에 대한 이해",
        en: "A clear read on current ability and direction",
        zh: "对个人当前能力与成长方向的清晰把握",
        ja: "個々の現在の力と成長方向の把握",
        it: "Una lettura chiara di capacità attuale e direzione",
        fr: "Une lecture claire du niveau actuel et de la direction",
        es: "Una lectura clara de la capacidad actual y la dirección",
      }),
    },
    {
      no: "02",
      name: "BUILD",
      headline: pick(locale, {
        ko: "다음 단계에 필요한 역량을 축적합니다.",
        en: "Build the capabilities the next step requires.",
        zh: "积累下一阶段所需的能力。",
        ja: "次の段階に必要な力を積み上げます。",
        it: "Costruire le capacità che il passo successivo richiede.",
        fr: "Bâtir les capacités qu'exige l'étape suivante.",
        es: "Construir las capacidades que exige el siguiente paso.",
      }),
      desc: pick(locale, {
        ko: "경기력 향상 훈련, 자체 영어 워크북과 실전 커뮤니케이션 코칭, 학습 습관과 학업 기반 관리, 국제적 예절과 생활 태도를 목표에 맞게 연결합니다.",
        en: "Performance training, our own English workbook and real-world communication coaching, learning habits and academic grounding, and international etiquette — connected to each goal.",
        zh: "将竞技训练、自编英语练习册与实战沟通指导、学习习惯与学业基础管理、国际礼仪与生活态度，依据目标加以连接。",
        ja: "競技力向上のトレーニング、独自の英語ワークブックと実戦的なコミュニケーション指導、学習習慣と学業基盤の管理、国際的な礼儀と生活態度を、目標に合わせてつなげます。",
        it: "Allenamento del rendimento, il nostro workbook di inglese e coaching comunicativo reale, abitudini di studio e basi accademiche ed etichetta internazionale — collegati a ciascun obiettivo.",
        fr: "Entraînement à la performance, notre propre cahier d'anglais et un coaching de communication concret, habitudes d'étude et socle scolaire, et savoir-vivre international — reliés à chaque objectif.",
        es: "Entrenamiento del rendimiento, nuestro propio cuaderno de inglés y coaching de comunicación real, hábitos de estudio y base académica, y etiqueta internacional, conectados a cada objetivo.",
      }),
      outcome: pick(locale, {
        ko: "다음 도전을 뒷받침하는 실질적인 역량 축적",
        en: "Tangible capability that supports the next challenge",
        zh: "支撑下一次挑战的实质能力积累",
        ja: "次の挑戦を支える実質的な力の蓄積",
        it: "Capacità concrete a sostegno della sfida successiva",
        fr: "Des capacités concrètes qui soutiennent le prochain défi",
        es: "Capacidades concretas que sostienen el próximo reto",
      }),
    },
    {
      no: "03",
      name: "EXPAND",
      headline: pick(locale, {
        ko: "경험의 범위를 국내에서 세계로 넓힙니다.",
        en: "Expand experience from home to the world.",
        zh: "将经验的范围从国内拓展到世界。",
        ja: "経験の範囲を国内から世界へ広げます。",
        it: "Ampliare l'esperienza dalla patria al mondo.",
        fr: "Élargir l'expérience du pays au monde.",
        es: "Ampliar la experiencia del país al mundo.",
      }),
      desc: pick(locale, {
        ko: "국내외 대회와 경쟁 수준 확대, UTR 등 객관적 지표 활용, 외국인 코치·선수와의 실전 소통, 해외 교육·훈련 환경 탐색과 국제적 관계 형성을 경험합니다.",
        en: "Wider competition at home and abroad, objective metrics such as UTR, real communication with foreign coaches and players, and exposure to overseas education, training, and international relationships.",
        zh: "扩大国内外赛事与竞争层级，运用 UTR 等客观指标，与外籍教练和球员实战沟通，接触海外教育与训练环境并建立国际关系。",
        ja: "国内外の大会と競争レベルの拡大、UTRなど客観的指標の活用、外国人コーチ・選手との実戦的な対話、海外の教育・トレーニング環境の探索と国際的な関係づくりを経験します。",
        it: "Competizione più ampia in patria e all'estero, metriche oggettive come l'UTR, comunicazione reale con allenatori e giocatori stranieri ed esposizione a istruzione, allenamento e relazioni internazionali all'estero.",
        fr: "Une compétition élargie au pays et à l'étranger, des indicateurs objectifs comme l'UTR, une communication réelle avec des entraîneurs et joueurs étrangers, et l'exposition à l'éducation, à l'entraînement et aux relations internationales à l'étranger.",
        es: "Competición más amplia dentro y fuera del país, métricas objetivas como el UTR, comunicación real con entrenadores y jugadores extranjeros, y exposición a la educación, el entrenamiento y las relaciones internacionales en el extranjero.",
      }),
      outcome: pick(locale, {
        ko: "더 넓은 환경에서 자신의 역량을 발휘하는 경험",
        en: "Experience performing in a wider environment",
        zh: "在更广阔环境中发挥实力的经历",
        ja: "より広い環境で実力を発揮する経験",
        it: "L'esperienza di rendere in un ambiente più ampio",
        fr: "L'expérience de performer dans un environnement plus large",
        es: "La experiencia de rendir en un entorno más amplio",
      }),
    },
    {
      no: "04",
      name: "TRANSITION",
      headline: pick(locale, {
        ko: "성장 단계에 맞는 다음 기회를 구체화합니다.",
        en: "Give shape to the next opportunity.",
        zh: "将契合成长阶段的下一次机会具体化。",
        ja: "成長段階に合った次の機会を具体化します。",
        it: "Dare forma all'opportunità successiva.",
        fr: "Donner forme à la prochaine opportunité.",
        es: "Dar forma a la siguiente oportunidad.",
      }),
      desc: pick(locale, {
        ko: "축적된 경기력·학업·언어 역량과 개인의 목표를 바탕으로 해외 유학과 대학 진학 경로, 국내외 학력 인정 및 학업 요건, 대학 스포츠와 국제 선수 활동, 프로·실업팀 진출, 학업 병행, 새로운 전문 분야로의 전환을 검토합니다.",
        en: "Drawing on built-up performance, academics, and language, we review study abroad and university routes, credential recognition and academic requirements, college and international sport, pro and corporate teams, balancing study, and a move into a new field.",
        zh: "基于已积累的竞技、学业与语言能力及个人目标，审视海外留学与升学路径、国内外学历认证与学业要求、大学体育与国际赛事活动、职业及实业队发展、学训并行，以及转向新的专业领域。",
        ja: "積み上げた競技力・学業・言語力と個人の目標をもとに、海外留学と大学進学の経路、国内外の学歴認定と学業要件、大学スポーツと国際的な選手活動、プロ・実業団への進出、学業との両立、新たな専門分野への転換を検討します。",
        it: "Facendo leva su rendimento, studio e lingua accumulati, esaminiamo percorsi di studio all'estero e universitari, riconoscimento dei titoli e requisiti accademici, sport universitario e internazionale, squadre pro e aziendali, conciliazione con lo studio e passaggio a un nuovo campo.",
        fr: "En nous appuyant sur la performance, les études et la langue accumulées, nous examinons les voies d'études à l'étranger et universitaires, la reconnaissance des diplômes et les exigences scolaires, le sport universitaire et international, les équipes pro et d'entreprise, la conciliation avec les études et le passage vers un nouveau domaine.",
        es: "Apoyándonos en el rendimiento, los estudios y el idioma acumulados, revisamos rutas de estudio en el extranjero y universitarias, el reconocimiento de credenciales y los requisitos académicos, el deporte universitario e internacional, los equipos profesionales y de empresa, la compatibilidad con el estudio y el paso a un nuevo campo.",
      }),
      outcome: pick(locale, {
        ko: "현실적인 조건에 기반한 다음 단계의 실행 방향",
        en: "A next step grounded in realistic conditions",
        zh: "基于现实条件的下一步执行方向",
        ja: "現実的な条件に基づく次の段階の実行方向",
        it: "Un passo successivo fondato su condizioni realistiche",
        fr: "Une étape suivante fondée sur des conditions réalistes",
        es: "Un siguiente paso basado en condiciones realistas",
      }),
    },
    {
      no: "05",
      name: "EVOLVE",
      headline: pick(locale, {
        ko: "선수 이후까지, 새로운 가능성을 이어갑니다.",
        en: "Carry possibility beyond the playing years.",
        zh: "延续至退役之后的新可能。",
        ja: "選手のその先まで、新たな可能性をつなげます。",
        it: "Portare la possibilità oltre gli anni da atleta.",
        fr: "Prolonger la possibilité au-delà des années de joueur.",
        es: "Llevar la posibilidad más allá de los años como jugador.",
      }),
      desc: pick(locale, {
        ko: "진학이나 선수 경력의 특정 단계에서 멈추지 않고 대학 진학 이후의 성장, 국제 스포츠·전문 분야 네트워크, 선수 경력을 활용한 커리어 확장, 코칭과 스포츠 비즈니스 등 새로운 목표와 기회를 함께 찾아갑니다.",
        en: "Rather than stopping at one milestone, we keep looking — growth after university, international and professional networks, careers built on a playing background, coaching and sports business, and new goals.",
        zh: "不止步于升学或选手生涯的某一阶段，而是继续探索：升入大学后的成长、国际与专业领域的人脉、以选手经历为基础的职业拓展、教练与体育商业等新的目标与机会。",
        ja: "進学や選手キャリアの特定の段階で止まらず、大学進学後の成長、国際・専門分野のネットワーク、選手経験を活かしたキャリア拡張、コーチングやスポーツビジネスなど、新たな目標と機会を一緒に探します。",
        it: "Invece di fermarci a un traguardo, continuiamo a guardare avanti: crescita dopo l'università, reti internazionali e professionali, carriere costruite su un background agonistico, coaching e business sportivo e nuovi obiettivi.",
        fr: "Plutôt que de nous arrêter à un jalon, nous continuons à chercher : la progression après l'université, des réseaux internationaux et professionnels, des carrières bâties sur un parcours de joueur, le coaching et le business du sport, et de nouveaux objectifs.",
        es: "En lugar de detenernos en un hito, seguimos mirando adelante: el crecimiento tras la universidad, redes internacionales y profesionales, carreras construidas sobre una trayectoria deportiva, el coaching y el negocio del deporte, y nuevos objetivos.",
      }),
      outcome: pick(locale, {
        ko: "현재의 경험을 다음 기회로 연결하는 지속적인 성장",
        en: "Continuous growth that links today to the next chance",
        zh: "将当下经验连向下一机会的持续成长",
        ja: "今の経験を次の機会につなぐ持続的な成長",
        it: "Una crescita continua che lega l'oggi alla prossima occasione",
        fr: "Une croissance continue qui relie aujourd'hui à la prochaine chance",
        es: "Un crecimiento continuo que une el hoy con la próxima oportunidad",
      }),
    },
  ];

  // 04. SIX PILLARS OF GLOBAL DEVELOPMENT
  const PILLARS: { area: string; build: string }[] = [
    {
      area: "ATHLETIC",
      build: pick(locale, {
        ko: "경기력, 피지컬, 전술 및 실전 대응력",
        en: "Performance, physicality, tactics, in-game response",
        zh: "竞技水平、体能、战术与临场应对",
        ja: "競技力、フィジカル、戦術と実戦対応力",
        it: "Rendimento, fisico, tattica e risposta in campo",
        fr: "Performance, physique, tactique et réponse en jeu",
        es: "Rendimiento, físico, táctica y respuesta en juego",
      }),
    },
    {
      area: "COMMUNICATION",
      build: pick(locale, {
        ko: "영어 이해, 회화, 스피치와 자기표현",
        en: "English comprehension, conversation, speech, self-expression",
        zh: "英语理解、会话、演讲与自我表达",
        ja: "英語の理解、会話、スピーチと自己表現",
        it: "Comprensione dell'inglese, conversazione, speech, espressione di sé",
        fr: "Compréhension de l'anglais, conversation, prise de parole, expression de soi",
        es: "Comprensión del inglés, conversación, oratoria, expresión personal",
      }),
    },
    {
      area: "ACADEMIC",
      build: pick(locale, {
        ko: "학업 기반, 학습 습관, 교육과정 이해",
        en: "Academic grounding, learning habits, curriculum literacy",
        zh: "学业基础、学习习惯、课程理解",
        ja: "学業基盤、学習習慣、教育課程の理解",
        it: "Basi accademiche, abitudini di studio, conoscenza dei curricoli",
        fr: "Socle scolaire, habitudes d'étude, connaissance des cursus",
        es: "Base académica, hábitos de estudio, conocimiento de los planes de estudio",
      }),
    },
    {
      area: "GLOBAL ETIQUETTE",
      build: pick(locale, {
        ko: "예절, 규칙 존중, 문화적 이해와 협력",
        en: "Courtesy, respect for rules, cultural understanding, cooperation",
        zh: "礼仪、尊重规则、文化理解与协作",
        ja: "礼儀、ルールの尊重、文化理解と協力",
        it: "Cortesia, rispetto delle regole, comprensione culturale, cooperazione",
        fr: "Courtoisie, respect des règles, compréhension culturelle, coopération",
        es: "Cortesía, respeto por las reglas, comprensión cultural, cooperación",
      }),
    },
    {
      area: "INDEPENDENCE",
      build: pick(locale, {
        ko: "자기관리, 책임감, 독립적인 실행력",
        en: "Self-management, responsibility, independent execution",
        zh: "自我管理、责任感、独立执行力",
        ja: "自己管理、責任感、独立した実行力",
        it: "Autogestione, responsabilità, esecuzione autonoma",
        fr: "Autonomie, responsabilité, exécution indépendante",
        es: "Autogestión, responsabilidad, ejecución independiente",
      }),
    },
    {
      area: "CAREER & NETWORK",
      build: pick(locale, {
        ko: "국제 경험, 인적 네트워크, 진로 확장",
        en: "International experience, networks, widening paths",
        zh: "国际经验、人脉网络、发展路径拓展",
        ja: "国際経験、人的ネットワーク、進路の拡張",
        it: "Esperienza internazionale, reti, ampliamento dei percorsi",
        fr: "Expérience internationale, réseaux, élargissement des parcours",
        es: "Experiencia internacional, redes, ampliación de trayectorias",
      }),
    },
  ];

  // 05. THE GCM DIFFERENCE — 통합 지원 체계 6항목
  const DIFFERENCE: { no: string; name: string; desc: string }[] = [
    {
      no: "01",
      name: "PROFESSIONAL TENNIS DEVELOPMENT",
      desc: pick(locale, {
        ko: "경기력과 실전 경험을 체계적으로 발전시키는 전문 훈련",
        en: "Specialized training that develops performance and match experience systematically",
        zh: "系统提升竞技水平与实战经验的专业训练",
        ja: "競技力と実戦経験を体系的に伸ばす専門トレーニング",
        it: "Allenamento specializzato che sviluppa in modo sistematico rendimento ed esperienza di gara",
        fr: "Un entraînement spécialisé qui développe performance et expérience de match de façon systématique",
        es: "Entrenamiento especializado que desarrolla el rendimiento y la experiencia de competición de forma sistemática",
      }),
    },
    {
      no: "02",
      name: "GCM ENGLISH PROGRAM",
      desc: pick(locale, {
        ko: "자체 제작 워크북과 코칭을 통한 테니스 영어 및 실전 커뮤니케이션 역량 강화",
        en: "Tennis English and real-world communication built with our own workbook and coaching",
        zh: "通过自编练习册与指导，强化网球英语与实战沟通能力",
        ja: "独自のワークブックとコーチングによるテニス英語と実戦的コミュニケーション力の強化",
        it: "Inglese del tennis e comunicazione reale costruiti con il nostro workbook e il coaching",
        fr: "L'anglais du tennis et la communication concrète développés avec notre cahier et notre coaching",
        es: "Inglés del tenis y comunicación real desarrollados con nuestro cuaderno y coaching",
      }),
    },
    {
      no: "03",
      name: "ACADEMIC PATHWAY GUIDANCE",
      desc: pick(locale, {
        ko: "미국·캐나다를 포함한 국내외 학업 경로와 학력 인정 및 진학 요건에 대한 검토와 준비 방향 안내",
        en: "Guidance on academic routes at home and abroad — including the U.S. and Canada — and on credential recognition and admission requirements",
        zh: "就包括美国、加拿大在内的国内外学业路径、学历认证与升学要求提供审视与准备方向指引",
        ja: "米国・カナダを含む国内外の学業経路と、学歴認定・進学要件についての検討と準備方向の案内",
        it: "Guida sui percorsi accademici in patria e all'estero — inclusi USA e Canada — e sul riconoscimento dei titoli e i requisiti di ammissione",
        fr: "Un accompagnement sur les voies scolaires au pays et à l'étranger — dont les États-Unis et le Canada — et sur la reconnaissance des diplômes et les conditions d'admission",
        es: "Orientación sobre las rutas académicas dentro y fuera del país —incluidos EE. UU. y Canadá— y sobre el reconocimiento de credenciales y los requisitos de admisión",
      }),
    },
    {
      no: "04",
      name: "GLOBAL EXPERIENCE",
      desc: pick(locale, {
        ko: "국내외 대회와 국제 교류, 해외 훈련 및 다양한 환경에 대한 경험 확대",
        en: "Wider exposure through domestic and international events, exchange, and overseas training",
        zh: "通过国内外赛事、国际交流与海外训练扩大多元环境的经验",
        ja: "国内外の大会や国際交流、海外トレーニングなど多様な環境への経験の拡大",
        it: "Maggiore esposizione tramite eventi nazionali e internazionali, scambi e allenamento all'estero",
        fr: "Une exposition élargie grâce aux événements nationaux et internationaux, aux échanges et à l'entraînement à l'étranger",
        es: "Mayor exposición mediante eventos nacionales e internacionales, intercambios y entrenamiento en el extranjero",
      }),
    },
    {
      no: "05",
      name: "PERSONAL GROWTH & MENTORSHIP",
      desc: pick(locale, {
        ko: "자기관리, 생활 태도, 책임감 및 성장 단계별 멘토링",
        en: "Self-management, daily attitude, responsibility, and stage-by-stage mentoring",
        zh: "自我管理、生活态度、责任感以及分阶段的成长陪伴",
        ja: "自己管理、生活態度、責任感、そして成長段階ごとのメンタリング",
        it: "Autogestione, atteggiamento quotidiano, responsabilità e mentoring fase per fase",
        fr: "Autonomie, attitude au quotidien, responsabilité et mentorat étape par étape",
        es: "Autogestión, actitud diaria, responsabilidad y mentoría etapa por etapa",
      }),
    },
    {
      no: "06",
      name: "CAREER CONNECTION",
      desc: pick(locale, {
        ko: "대학 진학, 선수 경력의 발전, 전문 분야 탐색 및 다음 커리어에 대한 방향 설정",
        en: "University, a growing playing career, professional fields, and direction for the next career",
        zh: "升入大学、选手生涯的发展、专业领域探索以及下一段职业方向的设定",
        ja: "大学進学、選手キャリアの発展、専門分野の探索、そして次のキャリアの方向づけ",
        it: "Università, una carriera agonistica in crescita, campi professionali e la direzione per la carriera successiva",
        fr: "L'université, une carrière de joueur en progression, les domaines professionnels et l'orientation pour la prochaine carrière",
        es: "La universidad, una carrera deportiva en crecimiento, los campos profesionales y la dirección para la siguiente carrera",
      }),
    },
  ];

  // 06. ONE FOUNDATION, MANY POSSIBILITIES — 진로 6갈래
  const POSSIBILITIES: { name: string; desc: string }[] = [
    {
      name: "INTERNATIONAL TENNIS PLAYER",
      desc: pick(locale, {
        ko: "세계 주니어 대회와 국제 투어, 국가대표 및 프로 무대에 도전하는 선수.",
        en: "Players taking on world junior events, the international tour, national teams, and the pro stage.",
        zh: "挑战世界青少年赛事、国际巡回赛、国家队与职业舞台的球员。",
        ja: "世界ジュニア大会や国際ツアー、代表、プロの舞台に挑む選手。",
        it: "Giocatori che affrontano eventi juniores mondiali, il circuito internazionale, le nazionali e il palcoscenico pro.",
        fr: "Des joueurs qui s'attaquent aux épreuves juniors mondiales, au circuit international, aux équipes nationales et à la scène pro.",
        es: "Jugadores que afrontan eventos juveniles mundiales, el circuito internacional, las selecciones y el escenario profesional.",
      }),
    },
    {
      name: "GLOBAL COLLEGE ATHLETE",
      desc: pick(locale, {
        ko: "미국·캐나다를 포함한 해외 대학에서 학업과 스포츠를 함께 이어가는 학생 선수.",
        en: "Student-athletes continuing study and sport at universities abroad, including the U.S. and Canada.",
        zh: "在包括美国、加拿大在内的海外大学兼顾学业与运动的学生运动员。",
        ja: "米国・カナダを含む海外の大学で学業とスポーツを両立する学生アスリート。",
        it: "Studenti-atleti che proseguono studio e sport in università all'estero, inclusi USA e Canada.",
        fr: "Des étudiants-athlètes qui poursuivent études et sport dans des universités à l'étranger, dont les États-Unis et le Canada.",
        es: "Estudiantes-atletas que continúan estudios y deporte en universidades del extranjero, incluidos EE. UU. y Canadá.",
      }),
    },
    {
      name: "ELITE & PROFESSIONAL ATHLETE",
      desc: pick(locale, {
        ko: "국내외 실업팀과 프로 무대에서 자신의 선수 경력을 발전시키는 전문 선수.",
        en: "Professional players building a career with corporate teams and on the pro stage.",
        zh: "在国内外实业队与职业舞台上发展选手生涯的职业球员。",
        ja: "国内外の実業団やプロの舞台で選手キャリアを築く専門選手。",
        it: "Giocatori professionisti che costruiscono una carriera con squadre aziendali e sul palcoscenico pro.",
        fr: "Des joueurs professionnels qui bâtissent une carrière avec des équipes d'entreprise et sur la scène pro.",
        es: "Jugadores profesionales que construyen una carrera con equipos de empresa y en el escenario profesional.",
      }),
    },
    {
      name: "SPORTS & GLOBAL PROFESSIONAL",
      desc: pick(locale, {
        ko: "스포츠 비즈니스, 스포츠 테크, 데이터 분석, 국제 스포츠 행정 등으로 경험을 확장하는 인재.",
        en: "Talent extending into sports business, sports tech, data analysis, and international sports administration.",
        zh: "将经验拓展至体育商业、体育科技、数据分析与国际体育行政等领域的人才。",
        ja: "スポーツビジネス、スポーツテック、データ分析、国際スポーツ行政などへ経験を広げる人材。",
        it: "Talenti che estendono l'esperienza al business sportivo, alla sports tech, all'analisi dati e all'amministrazione sportiva internazionale.",
        fr: "Des talents qui étendent leur expérience au business du sport, à la sports tech, à l'analyse de données et à l'administration sportive internationale.",
        es: "Talentos que amplían su experiencia al negocio del deporte, la tecnología deportiva, el análisis de datos y la administración deportiva internacional.",
      }),
    },
    {
      name: "ACADEMIC & PROFESSIONAL CAREER",
      desc: pick(locale, {
        ko: "테니스를 통해 기른 자기관리와 글로벌 소통 역량을 바탕으로 의료, 과학, 비즈니스, 미디어 등 다양한 분야에 도전하는 인재.",
        en: "People bringing the self-management and global communication tennis builds into medicine, science, business, media, and more.",
        zh: "凭借网球所培养的自我管理与全球沟通能力，挑战医疗、科学、商业、媒体等多元领域的人才。",
        ja: "テニスで培った自己管理とグローバルな対話力を活かし、医療・科学・ビジネス・メディアなど多様な分野に挑む人材。",
        it: "Persone che portano l'autogestione e la comunicazione globale coltivate dal tennis nella medicina, nella scienza, nel business, nei media e oltre.",
        fr: "Des personnes qui portent l'autonomie et la communication internationale forgées par le tennis vers la médecine, la science, le business, les médias et plus encore.",
        es: "Personas que llevan la autogestión y la comunicación global que forja el tenis a la medicina, la ciencia, los negocios, los medios y más.",
      }),
    },
    {
      name: "COACHING & LEADERSHIP",
      desc: pick(locale, {
        ko: "선수 경험과 국제적인 시야를 바탕으로 후배를 지도하고 새로운 리더십을 발휘하는 인재.",
        en: "Those who mentor the next generation and lead, drawing on playing experience and a global perspective.",
        zh: "凭借选手经验与国际视野，指导后辈并展现新领导力的人才。",
        ja: "選手経験と国際的な視野をもとに後輩を指導し、新たなリーダーシップを発揮する人材。",
        it: "Chi fa da mentore alle nuove generazioni e guida, attingendo all'esperienza di gioco e a una prospettiva globale.",
        fr: "Ceux qui accompagnent la nouvelle génération et dirigent, forts de leur expérience de joueur et d'une perspective mondiale.",
        es: "Quienes guían a la próxima generación y lideran, apoyándose en la experiencia como jugadores y una perspectiva global.",
      }),
    },
  ];

  return (
    <>
      {/* HERO — ONE JOURNEY. EVERY STAGE. */}
      <Section id="track">
        <div className="mx-auto mb-10 max-w-3xl overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 sm:mb-12">
          <Image
            src="/img/global-career-track-hero.webp"
            alt={pick(locale, {
              ko: "노을 진 테니스 코트로 걸어 들어가는 유소년 선수",
              en: "A young tennis player walking onto a court at sunset",
              zh: "夕阳下走向网球场的少年球员",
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
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-court">
            GCM Global Career Track
          </p>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            ONE JOURNEY.
            <br />
            EVERY STAGE.
          </h1>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            A World-Ready Development &amp; Career System
          </p>
          <p className="mx-auto mt-6 max-w-2xl break-keep text-base leading-relaxed text-ink/85">
            {pick(locale, {
              ko: "만 6세의 첫 시작부터 대학 진학, 현역 선수의 다음 커리어까지. 아이의 가능성에 나이를 정하지 않습니다. GCM Global Career Track은 각자의 성장 단계에 맞춰 경기력·학업·언어·글로벌 역량과 미래 진로를 연결하는 통합 성장 및 멘토링 시스템입니다.",
              en: "From a first lesson at age six to university and a player's next career. We put no age on a child's potential. The GCM Global Career Track is an integrated growth and mentoring system that connects performance, academics, language, global skills, and future direction at each stage.",
              zh: "从六岁的第一堂课到升入大学、现役选手的下一段职业生涯。我们不为孩子的可能性设定年龄。GCM Global Career Track 是一套整合式成长与陪伴系统，依据各自的成长阶段，连接竞技、学业、语言、全球素养与未来发展方向。",
              ja: "6歳の最初のレッスンから大学進学、現役選手の次のキャリアまで。子どもの可能性に年齢を定めません。GCM Global Career Trackは、一人ひとりの成長段階に合わせて競技力・学業・言語・グローバル力と将来の進路をつなぐ、統合的な成長・メンタリングシステムです。",
              it: "Dal primo allenamento a sei anni all'università e alla carriera successiva di un atleta. Non mettiamo un'età sul potenziale di un bambino. Il GCM Global Career Track è un sistema integrato di crescita e mentoring che collega rendimento, studio, lingua, competenze globali e direzione futura in ogni fase.",
              fr: "Du premier cours à six ans à l'université et à la prochaine carrière d'un joueur. Nous ne fixons aucun âge au potentiel d'un enfant. Le GCM Global Career Track est un système intégré de développement et de mentorat qui relie performance, études, langue, compétences internationales et orientation future à chaque étape.",
              es: "Desde la primera clase a los seis años hasta la universidad y la siguiente carrera de un jugador. No ponemos edad al potencial de un niño. El GCM Global Career Track es un sistema integrado de crecimiento y mentoría que conecta el rendimiento, los estudios, el idioma, las competencias globales y la dirección futura en cada etapa.",
            })}
          </p>
        </div>
      </Section>

      {/* 01. THINK BEYOND BORDERS — 여섯 가지 경쟁력 */}
      <Section id="borders" tone="muted">
        <SectionHeading
          eyebrow="01 · Think Beyond Borders"
          title={pick(locale, {
            ko: "왜 처음부터 더 넓은 가능성을 준비해야 할까요?",
            en: "Why prepare for a wider world from the very start?",
            zh: "为什么要从一开始就为更广阔的世界做准备？",
            ja: "なぜ最初からより広い世界に備えるべきなのでしょうか？",
            it: "Perché prepararsi a un mondo più ampio fin dall'inizio?",
            fr: "Pourquoi se préparer à un monde plus vaste dès le départ ?",
            es: "¿Por qué prepararse para un mundo más amplio desde el principio?",
          })}
          lead={pick(locale, {
            ko: "해외 진출이나 글로벌 진로는 어느 날 갑자기 결정되지 않습니다. 태도와 언어, 학업 기반, 자기관리 습관과 경기 경험은 오랜 시간에 걸쳐 쌓입니다. GCM은 그보다 앞선 시점부터 아이의 가능성을 살핍니다.",
            en: "A move abroad or a global career is never decided overnight. Attitude, language, academic grounding, self-management, and match experience accumulate over years. GCM looks at a child's potential well before that moment.",
            zh: "海外发展或全球化的职业道路，从来不是一朝一夕就能决定的。态度与语言、学业基础、自我管理习惯与比赛经验，都需要长时间积累。GCM 会在更早的时点就关注孩子的可能性。",
            ja: "海外進出やグローバルな進路は、ある日突然決まるものではありません。態度と言語、学業の基盤、自己管理の習慣や試合経験は長い時間をかけて積み上がります。GCMはそれよりも前の時点から子どもの可能性を見つめます。",
            it: "Un trasferimento all'estero o una carriera globale non si decidono mai dall'oggi al domani. Atteggiamento, lingua, basi accademiche, autogestione ed esperienza di gara si accumulano negli anni. GCM guarda al potenziale di un bambino molto prima di quel momento.",
            fr: "Un départ à l'étranger ou une carrière mondiale ne se décide jamais du jour au lendemain. L'attitude, la langue, le socle scolaire, l'autogestion et l'expérience de match s'accumulent au fil des ans. GCM considère le potentiel d'un enfant bien avant ce moment.",
            es: "Una salida al extranjero o una carrera global nunca se decide de un día para otro. La actitud, el idioma, la base académica, la autogestión y la experiencia de competición se acumulan a lo largo de los años. GCM observa el potencial de un niño mucho antes de ese momento.",
          })}
          wideLead
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((c) => (
            <div key={c.no} className="rounded-2xl border border-line bg-base p-6">
              <span className="font-display text-sm font-bold text-court">{c.no}</span>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {c.name}
              </p>
              <p className="mt-3 break-keep font-display text-lg font-bold text-ink">{c.title}</p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 02. THE RIGHT TIME TO PREPARE */}
      <Section id="timing">
        <SectionHeading
          eyebrow="02 · The Right Time to Prepare"
          title={pick(locale, {
            ko: "해외 진출을 결정한 뒤가 아니라, 가능성이 열려 있을 때부터.",
            en: "Not after the decision to go abroad — while possibilities are still open.",
            zh: "不是在决定出国之后，而是在可能性仍敞开之时。",
            ja: "海外進出を決めた後ではなく、可能性が開かれているうちから。",
            it: "Non dopo la decisione di andare all'estero, ma quando le possibilità sono ancora aperte.",
            fr: "Non pas après la décision de partir à l'étranger, mais tant que les possibilités restent ouvertes.",
            es: "No después de decidir ir al extranjero, sino mientras las posibilidades siguen abiertas.",
          })}
          lead={pick(locale, {
            ko: "미국 대학 진학을 고려한다면 고등학교 과정의 성적과 학업 이력, 영어 능력, 대학별 입학 요건과 선수 자격을 사전에 살펴야 합니다. 미국 대학에서는 9학년부터의 성적이 평가에 포함되는 경우가 일반적이어서, 중학교 시기부터 학업 경로를 함께 검토하는 것이 중요합니다.",
            en: "If a U.S. university is in view, high-school grades and academic history, English ability, each school's admission requirements, and athletic eligibility all deserve early attention. U.S. universities commonly weigh grades from grade nine, so reviewing the academic route from the middle-school years matters.",
            zh: "若考虑升入美国大学，须提前审视高中阶段的成绩与学业记录、英语能力、各校的入学要求与选手资格。美国大学通常将九年级起的成绩纳入评估，因此从初中阶段就一同审视学业路径十分重要。",
            ja: "米国の大学進学を考えるなら、高校課程の成績と学業歴、英語力、大学ごとの入学要件と選手資格を事前に確認する必要があります。米国の大学では9年生からの成績が評価に含まれるのが一般的なので、中学の時期から学業経路を併せて検討することが重要です。",
            it: "Se si guarda a un'università statunitense, voti e storia scolastica delle superiori, livello di inglese, requisiti di ammissione di ogni ateneo e idoneità sportiva meritano attenzione precoce. Le università USA valutano comunemente i voti dal nono anno, perciò conta esaminare il percorso accademico fin dalle medie.",
            fr: "Si une université américaine est envisagée, les notes et le parcours du lycée, le niveau d'anglais, les conditions d'admission de chaque établissement et l'éligibilité sportive méritent une attention précoce. Les universités américaines prennent souvent en compte les notes dès la neuvième année, d'où l'importance d'examiner le parcours scolaire dès le collège.",
            es: "Si se contempla una universidad de EE. UU., las notas y el historial de secundaria, el nivel de inglés, los requisitos de admisión de cada centro y la elegibilidad deportiva merecen atención temprana. Las universidades estadounidenses suelen considerar las notas desde noveno grado, por lo que conviene revisar la ruta académica desde la etapa de secundaria inferior.",
          })}
          wideLead
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PREPARE.map((p) => (
            <div key={p.label} className="rounded-2xl border border-line bg-card/40 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court">
                {p.label}
              </p>
              <p className="mt-3 break-keep font-display text-lg font-bold text-ink">
                {p.headline}
              </p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl break-keep text-sm leading-relaxed text-muted">
          {pick(locale, {
            ko: "※ 미국·캐나다 등 해외 고등학교 과정, 국내 학력 인정 및 검정고시 등 여러 경로가 있으며, 학력 인정과 대학 입학 자격은 지원하는 국가·학교·대학의 요건에 따라 달라지므로 개별적으로 확인해야 합니다. GCM이 직접 제공하는 교육과 외부 학교·공인기관을 통해 취득하는 학력 과정은 구분되며, GCM이 학력 인정이나 입학 자격을 일괄 보장하지 않습니다.",
            en: "Note: multiple routes exist — overseas high-school programs in the U.S., Canada, and elsewhere, plus domestic credential recognition and qualification exams. Recognition and admission eligibility depend on the requirements of the destination country, school, and university and must be confirmed individually. Education GCM provides directly is distinct from credentials earned through external schools or accredited bodies; GCM does not guarantee recognition or admission eligibility.",
            zh: "※ 存在多种路径——美国、加拿大等海外高中课程，以及国内学历认定与检定考试等；学历认定与大学入学资格因申请的国家、学校与大学的要求而异，须逐一确认。GCM 直接提供的教育，与通过外部学校或权威机构取得的学历过程相区分；GCM 不对学历认定或入学资格作一揽子保证。",
            ja: "※ 米国・カナダなどの海外高校課程、国内の学歴認定や検定試験など複数の経路があり、学歴認定と大学入学資格は出願先の国・学校・大学の要件により異なるため、個別に確認が必要です。GCMが直接提供する教育と、外部の学校・公認機関を通じて取得する学歴課程は区別され、GCMが学歴認定や入学資格を一括して保証するものではありません。",
            it: "Nota: esistono più percorsi — programmi di scuola superiore all'estero in USA, Canada e altrove, oltre al riconoscimento dei titoli nazionali e agli esami di idoneità. Riconoscimento e idoneità all'ammissione dipendono dai requisiti del paese, della scuola e dell'università di destinazione e vanno verificati individualmente. L'istruzione fornita direttamente da GCM è distinta dai titoli ottenuti tramite scuole esterne o enti accreditati; GCM non garantisce riconoscimento o idoneità all'ammissione.",
            fr: "Remarque : plusieurs voies existent — programmes de lycée à l'étranger aux États-Unis, au Canada et ailleurs, ainsi que la reconnaissance de diplômes nationaux et les examens équivalents. La reconnaissance et l'éligibilité à l'admission dépendent des exigences du pays, de l'établissement et de l'université de destination et doivent être vérifiées au cas par cas. L'enseignement fourni directement par GCM se distingue des diplômes obtenus via des écoles externes ou des organismes agréés ; GCM ne garantit ni la reconnaissance ni l'éligibilité à l'admission.",
            es: "Nota: existen varias rutas —programas de secundaria en el extranjero en EE. UU., Canadá y otros lugares, además del reconocimiento de credenciales nacionales y los exámenes de equivalencia—. El reconocimiento y la elegibilidad de admisión dependen de los requisitos del país, el centro y la universidad de destino y deben confirmarse individualmente. La educación que GCM ofrece directamente se distingue de las credenciales obtenidas mediante escuelas externas u organismos acreditados; GCM no garantiza el reconocimiento ni la elegibilidad de admisión.",
          })}
        </p>
      </Section>

      {/* 03. FIVE-STAGE DEVELOPMENT SYSTEM */}
      <Section id="stages" tone="muted">
        <SectionHeading
          eyebrow="03 · Five-Stage Development System"
          title={pick(locale, {
            ko: "모든 연령과 성장 단계에 연결되는 다섯 가지 과정",
            en: "Five stages that connect to every age and phase",
            zh: "贯通所有年龄与成长阶段的五个过程",
            ja: "あらゆる年齢と成長段階につながる五つの過程",
            it: "Cinque fasi che collegano ogni età e momento di crescita",
            fr: "Cinq étapes reliées à tout âge et toute phase de croissance",
            es: "Cinco etapas que conectan con cada edad y fase de crecimiento",
          })}
          lead={pick(locale, {
            ko: "GCM의 성장 시스템은 특정 나이에 끝나는 프로그램이 아닙니다. 각자의 출발점에서 현재를 확인하고, 기반을 축적하며, 더 넓은 기회를 경험하고, 다음 진로로 연결하는 지속적인 과정입니다.",
            en: "GCM's system is not a program that ends at a certain age. From each starting point, it is a continuous process: read the present, build the base, reach wider opportunities, and connect to the next path.",
            zh: "GCM 的成长系统并非在某个年龄终止的项目。它是一个从各自起点出发的持续过程：认识当下、积累基础、体验更广阔的机会，并连接到下一条道路。",
            ja: "GCMの成長システムは、特定の年齢で終わるプログラムではありません。それぞれの出発点から、現在を確認し、基盤を積み上げ、より広い機会を経験し、次の進路につなぐ継続的な過程です。",
            it: "Il sistema di GCM non è un programma che finisce a una certa età. Da ogni punto di partenza è un processo continuo: leggere il presente, costruire le basi, raggiungere opportunità più ampie e collegarsi al percorso successivo.",
            fr: "Le système de GCM n'est pas un programme qui s'arrête à un certain âge. À partir de chaque point de départ, c'est un processus continu : lire le présent, bâtir la base, atteindre des opportunités plus larges et se relier à la voie suivante.",
            es: "El sistema de GCM no es un programa que termina a cierta edad. Desde cada punto de partida es un proceso continuo: leer el presente, construir la base, alcanzar oportunidades más amplias y conectar con el siguiente camino.",
          })}
          wideLead
        />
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
                <p className="mt-1.5 break-keep font-display text-lg font-bold text-ink sm:text-xl">
                  {s.headline}
                </p>
                <p className="mt-2 max-w-xl break-keep text-base leading-relaxed text-muted">
                  {s.desc}
                </p>
                <p className="mt-3 inline-block rounded-full border border-line bg-base px-3 py-1 text-xs font-semibold text-court">
                  {pick(locale, {
                    ko: "결과",
                    en: "Outcome",
                    zh: "成果",
                    ja: "成果",
                    it: "Risultato",
                    fr: "Résultat",
                    es: "Resultado",
                  })}{" "}
                  · {s.outcome}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 04. SIX PILLARS OF GLOBAL DEVELOPMENT */}
      <Section id="pillars">
        <SectionHeading
          eyebrow="04 · Six Pillars of Global Development"
          title={pick(locale, {
            ko: "경기력 하나만으로는 완성되지 않는 세계 경쟁력",
            en: "World-level readiness is never built on performance alone",
            zh: "世界级竞争力绝非仅凭竞技水平就能铸就",
            ja: "競技力だけでは完成しない世界での競争力",
            it: "La competitività mondiale non si costruisce mai solo sul rendimento",
            fr: "La compétitivité mondiale ne se bâtit jamais sur la seule performance",
            es: "La competitividad mundial nunca se construye solo con el rendimiento",
          })}
          lead={pick(locale, {
            ko: "여섯 영역은 따로 존재하지 않습니다. 훈련과 경기, 영어 학습, 팀 생활, 학업과 국제 경험 속에서 서로 연결되며 성장합니다. GCM은 아이의 나이와 목표에 따라 각 영역의 중요도와 준비 순서를 조정합니다.",
            en: "The six areas do not stand apart. They grow together through training and matches, English study, team life, academics, and international experience. GCM adjusts each area's weight and order to a child's age and goals.",
            zh: "六大领域并非彼此孤立。它们在训练与比赛、英语学习、团队生活、学业与国际经验中相互连接、共同成长。GCM 会依据孩子的年龄与目标，调整各领域的权重与准备顺序。",
            ja: "六つの領域は別々に存在するのではありません。トレーニングと試合、英語学習、チーム生活、学業と国際経験の中で互いにつながり、成長します。GCMは子どもの年齢と目標に応じて、各領域の重みと準備の順序を調整します。",
            it: "Le sei aree non sono separate. Crescono insieme attraverso allenamento e partite, studio dell'inglese, vita di squadra, studio ed esperienza internazionale. GCM regola il peso e l'ordine di ciascuna area in base all'età e agli obiettivi del bambino.",
            fr: "Les six domaines ne sont pas isolés. Ils grandissent ensemble à travers l'entraînement et les matchs, l'apprentissage de l'anglais, la vie d'équipe, les études et l'expérience internationale. GCM ajuste le poids et l'ordre de chaque domaine selon l'âge et les objectifs de l'enfant.",
            es: "Las seis áreas no están separadas. Crecen juntas a través del entrenamiento y los partidos, el estudio del inglés, la vida de equipo, los estudios y la experiencia internacional. GCM ajusta el peso y el orden de cada área según la edad y los objetivos del niño.",
          })}
          wideLead
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-base">
          <div className="grid grid-cols-[1fr_1.6fr] bg-card/60 text-sm font-semibold text-ink">
            <div className="px-5 py-4 sm:px-7">
              {pick(locale, {
                ko: "개발 영역",
                en: "Development area",
                zh: "发展领域",
                ja: "開発領域",
                it: "Area di sviluppo",
                fr: "Domaine de développement",
                es: "Área de desarrollo",
              })}
            </div>
            <div className="border-l border-line px-5 py-4 sm:px-7">
              {pick(locale, {
                ko: "길러내는 역량",
                en: "What we build",
                zh: "培养的能力",
                ja: "育てる力",
                it: "Ciò che costruiamo",
                fr: "Ce que nous bâtissons",
                es: "Lo que construimos",
              })}
            </div>
          </div>
          {PILLARS.map((p) => (
            <div key={p.area} className="grid grid-cols-[1fr_1.6fr] border-t border-line">
              <div className="px-5 py-4 text-sm font-bold uppercase tracking-[0.1em] text-court sm:px-7">
                {p.area}
              </div>
              <div className="border-l border-line px-5 py-4 text-base text-muted sm:px-7">
                {p.build}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 05. THE GCM DIFFERENCE */}
      <Section id="difference" tone="muted">
        <SectionHeading
          eyebrow="05 · The GCM Difference"
          title={pick(locale, {
            ko: "여러 기관을 찾아다니며 연결해야 했던 준비를 하나의 성장 방향으로.",
            en: "The preparation that once meant juggling many providers, now one direction.",
            zh: "曾需奔走于多家机构、四处拼凑的准备，如今汇为一个成长方向。",
            ja: "いくつもの機関を渡り歩いてつなげていた準備を、一つの成長の方向へ。",
            it: "La preparazione che un tempo significava destreggiarsi tra molti fornitori, ora in un'unica direzione.",
            fr: "La préparation qui imposait autrefois de jongler entre de multiples prestataires, désormais une seule direction.",
            es: "La preparación que antes obligaba a hacer malabares con muchos proveedores, ahora en una sola dirección.",
          })}
          lead={pick(locale, {
            ko: "테니스 훈련, 영어 교육, 학업 관리, 해외 대회, 진학 정보와 진로 상담까지. 각각 따로 준비하면 시간과 비용뿐 아니라 교육의 방향도 분산됩니다. GCM은 전문 테니스 교육을 중심으로 아이의 성장에 필요한 영역을 연결하는 통합 지원 체계를 지향합니다.",
            en: "Tennis training, English, academics, overseas events, admissions information, and career counseling — prepared separately, they scatter not only time and cost but also direction. GCM centers on specialized tennis and connects the areas a child's growth needs into one integrated system.",
            zh: "网球训练、英语教育、学业管理、海外赛事、升学信息与发展咨询——若各自分开准备，不仅耗费时间与金钱，教育方向也会分散。GCM 以专业网球教育为核心，将孩子成长所需的各领域连成一个整合式支持体系。",
            ja: "テニス訓練、英語教育、学業管理、海外大会、進学情報と進路相談まで。別々に準備すると、時間や費用だけでなく教育の方向も分散します。GCMは専門的なテニス教育を中心に、子どもの成長に必要な領域をつなぐ統合支援体系を目指します。",
            it: "Allenamento di tennis, inglese, studio, eventi all'estero, informazioni sulle ammissioni e orientamento: preparati separatamente, disperdono non solo tempo e costi ma anche la direzione. GCM mette al centro il tennis specializzato e collega in un unico sistema integrato le aree di cui ha bisogno la crescita di un bambino.",
            fr: "Entraînement de tennis, anglais, études, événements à l'étranger, informations d'admission et orientation : préparés séparément, ils dispersent non seulement le temps et le coût, mais aussi la direction. GCM place le tennis spécialisé au centre et relie en un seul système intégré les domaines dont la croissance d'un enfant a besoin.",
            es: "Entrenamiento de tenis, inglés, estudios, eventos en el extranjero, información de admisiones y orientación: preparados por separado, dispersan no solo el tiempo y el coste, sino también la dirección. GCM pone en el centro el tenis especializado y conecta en un único sistema integrado las áreas que necesita el crecimiento de un niño.",
          })}
          wideLead
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENCE.map((d) => (
            <div key={d.no} className="rounded-2xl border border-line bg-base p-6">
              <span className="font-display text-sm font-bold text-court">{d.no}</span>
              <p className="mt-2 break-keep font-display text-base font-bold uppercase tracking-[0.06em] text-ink">
                {d.name}
              </p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{d.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl break-keep text-sm leading-relaxed text-muted">
          {pick(locale, {
            ko: "각 영역은 아이의 목표와 성장 상황에 따라 필요한 방식으로 연결됩니다. 모든 아이에게 동일한 프로그램을 적용하기보다 현재 필요한 지원을 우선순위에 맞춰 구성합니다.",
            en: "Each area connects in the way a child's goals and situation call for. Rather than one program for everyone, we arrange the support most needed now, by priority.",
            zh: "各领域会依据孩子的目标与成长状况，以所需的方式相互连接。我们不对所有孩子套用同一套项目，而是按优先级配置当下最需要的支持。",
            ja: "各領域は、子どもの目標と成長状況に応じて必要な形でつながります。すべての子に同じプログラムを当てはめるのではなく、今必要な支援を優先順位に合わせて構成します。",
            it: "Ogni area si collega nel modo in cui gli obiettivi e la situazione del bambino richiedono. Anziché un unico programma per tutti, disponiamo il supporto più necessario ora, per priorità.",
            fr: "Chaque domaine se relie de la manière qu'exigent les objectifs et la situation de l'enfant. Plutôt qu'un programme unique pour tous, nous organisons le soutien le plus nécessaire sur le moment, par priorité.",
            es: "Cada área se conecta de la manera que exigen los objetivos y la situación del niño. En lugar de un único programa para todos, organizamos el apoyo más necesario en el momento, por prioridad.",
          })}
        </p>
      </Section>

      {/* 06. ONE FOUNDATION, MANY POSSIBILITIES */}
      <Section id="possibilities">
        <SectionHeading
          eyebrow="06 · One Foundation, Many Possibilities"
          title={pick(locale, {
            ko: "하나의 경험에서 시작해, 각자의 미래로.",
            en: "One foundation, each to their own future.",
            zh: "始于同一段经历，走向各自的未来。",
            ja: "一つの経験から始まり、それぞれの未来へ。",
            it: "Una base comune, ciascuno verso il proprio futuro.",
            fr: "Une même base, chacun vers son propre avenir.",
            es: "Una misma base, cada uno hacia su propio futuro.",
          })}
          lead={pick(locale, {
            ko: "GCM Global Career Track은 모든 아이를 하나의 진로로 이끌지 않습니다. 재능과 관심, 경기력, 학업 수준과 목표가 저마다 다르기 때문입니다. 다양한 가능성을 열어두고 각자에게 맞는 다음 단계를 함께 찾아갑니다.",
            en: "The GCM Global Career Track does not funnel every child into one path. Talent, interests, performance, academics, and goals all differ. We keep many possibilities open and find the next step that fits each person.",
            zh: "GCM Global Career Track 不会把每个孩子导向同一条路。因为天赋、兴趣、竞技水平、学业程度与目标各不相同。我们敞开多元可能，与每个人一起寻找最契合的下一步。",
            ja: "GCM Global Career Trackは、すべての子を一つの進路に導くことはしません。才能や関心、競技力、学業の水準や目標はそれぞれ異なるからです。多様な可能性を開いたまま、各自に合った次の一歩を一緒に探します。",
            it: "Il GCM Global Career Track non incanala ogni bambino in un unico percorso. Talento, interessi, rendimento, studio e obiettivi sono diversi per ciascuno. Teniamo aperte molte possibilità e troviamo il passo successivo adatto a ogni persona.",
            fr: "Le GCM Global Career Track ne canalise pas chaque enfant vers une seule voie. Le talent, les intérêts, la performance, les études et les objectifs diffèrent pour chacun. Nous gardons de nombreuses possibilités ouvertes et trouvons l'étape suivante qui convient à chaque personne.",
            es: "El GCM Global Career Track no encauza a cada niño por un único camino. El talento, los intereses, el rendimiento, los estudios y los objetivos difieren en cada caso. Mantenemos muchas posibilidades abiertas y encontramos el siguiente paso que se ajusta a cada persona.",
          })}
          wideLead
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POSSIBILITIES.map((p) => (
            <div key={p.name} className="rounded-2xl border border-line bg-base p-6">
              <p className="break-keep font-display text-base font-bold uppercase tracking-[0.04em] text-court">
                {p.name}
              </p>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{p.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl border-l-2 border-court pl-5 break-keep text-lg font-semibold leading-relaxed text-ink">
          {pick(locale, {
            ko: "중요한 것은 처음부터 어떤 길을 선택하느냐가 아니라, 어떤 길을 선택하더라도 그 기회를 자신의 것으로 만들 수 있는 역량을 갖추는 것입니다.",
            en: "What matters is not which path is chosen at the start, but having the capability to make any chosen opportunity your own.",
            zh: "重要的不是一开始选择哪条路，而是无论选择哪条路，都具备把那份机会化为己有的能力。",
            ja: "大切なのは、最初にどの道を選ぶかではなく、どの道を選んでもその機会を自分のものにできる力を備えていることです。",
            it: "Ciò che conta non è quale strada si sceglie all'inizio, ma avere la capacità di fare propria qualsiasi opportunità scelta.",
            fr: "Ce qui compte n'est pas la voie choisie au départ, mais la capacité de faire sienne toute opportunité choisie.",
            es: "Lo que importa no es qué camino se elige al principio, sino tener la capacidad de hacer propia cualquier oportunidad elegida.",
          })}
        </p>
      </Section>

      {/* 07. A PROMISE — 슬로건 + CTA */}
      <Section tone="court" compact>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
            07 · A Promise to Every Family
          </p>
          <p className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            BEYOND BORDERS.
            <br />
            BEYOND EXPECTATIONS.
          </p>
          <p className="mx-auto mt-5 max-w-xl break-keep text-base leading-relaxed text-white/85">
            {pick(locale, {
              ko: "지금 당장 아이의 진로를 결정하지 않으셔도 됩니다. 다만 아이가 더 넓은 세상에 도전하고 싶어졌을 때, 준비가 부족해 그 기회를 놓치지 않도록 지금부터 필요한 기반을 함께 만들어 갑니다.",
              en: "You do not have to decide your child's path today. But when they want to reach for a wider world, we make sure a lack of preparation never costs them the chance — building the foundation together, starting now.",
              zh: "您现在无需决定孩子的人生方向。但当孩子有一天想要挑战更广阔的世界时，为了不让准备不足夺走那次机会，我们从现在起与您一起打下所需的基础。",
              ja: "今すぐお子さまの進路を決める必要はありません。ただ、お子さまがより広い世界に挑戦したくなったとき、準備不足でその機会を逃さないよう、今から必要な土台を一緒に築いていきます。",
              it: "Non dovete decidere oggi il percorso di vostro figlio. Ma quando vorrà puntare a un mondo più ampio, faremo in modo che la mancanza di preparazione non gli costi l'occasione — costruendo insieme le basi, a partire da ora.",
              fr: "Vous n'avez pas à décider aujourd'hui de la voie de votre enfant. Mais quand il voudra viser un monde plus vaste, nous veillerons à ce qu'un manque de préparation ne lui coûte jamais sa chance — en bâtissant les bases ensemble, dès maintenant.",
              es: "No tiene que decidir hoy el camino de su hijo. Pero cuando quiera aspirar a un mundo más amplio, nos aseguramos de que la falta de preparación nunca le cueste la oportunidad: construyendo juntos la base, desde ahora.",
            })}
          </p>
          <p className="mx-auto mt-6 max-w-xl break-keep text-sm leading-relaxed text-white/70">
            {pick(locale, {
              ko: "한국에서 세계를 준비하고, 세계에서 새로운 가능성을 발견하다. We prepare the person. We develop the player. We open the possibilities.",
              en: "Prepare for the world in Korea, discover new possibility in the world. We prepare the person. We develop the player. We open the possibilities.",
              zh: "在韩国为世界做准备，在世界发现新的可能。We prepare the person. We develop the player. We open the possibilities.",
              ja: "韓国で世界に備え、世界で新たな可能性を見出す。We prepare the person. We develop the player. We open the possibilities.",
              it: "Prepararsi al mondo in Corea, scoprire nuove possibilità nel mondo. We prepare the person. We develop the player. We open the possibilities.",
              fr: "Se préparer au monde en Corée, découvrir de nouvelles possibilités dans le monde. We prepare the person. We develop the player. We open the possibilities.",
              es: "Prepararse para el mundo en Corea, descubrir nuevas posibilidades en el mundo. We prepare the person. We develop the player. We open the possibilities.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/consulting" variant="lime">
              {pick(locale, {
                ko: "우리 아이의 성장 방향 상담하기",
                en: "Talk about your child's growth",
                zh: "咨询孩子的成长方向",
                ja: "お子さまの成長の方向を相談する",
                it: "Parla della crescita di tuo figlio",
                fr: "Parler de la croissance de votre enfant",
                es: "Hablar del crecimiento de su hijo",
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
