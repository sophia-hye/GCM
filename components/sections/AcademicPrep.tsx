import Image from "next/image";
import { Section, SectionHeading, Button, Container } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

type Bi = I18nText;
type Item = { title: Bi; body: Bi };
type Program = { no: string; title: Bi; items: Bi[] };

const HERO_BADGE: Bi = {
  ko: "눈앞의 대회를 넘어, 한국을 대표하는 글로벌 인재이자 사회에서 함께하고 싶은 리더로",
  en: "Beyond the next tournament — toward a global talent who represents Korea and a leader others want beside them",
  zh: "超越眼前的赛事，成长为代表韩国的全球人才，以及人人都愿与之同行的领袖",
  ja: "目の前の大会を超えて、韓国を代表するグローバル人材、そして社会が共に歩みたいと思うリーダーへ",
  it: "Oltre il prossimo torneo: verso un talento globale che rappresenta la Corea e un leader che gli altri vogliono al proprio fianco",
  fr: "Au-delà du prochain tournoi : vers un talent mondial qui représente la Corée et un leader que les autres veulent à leurs côtés",
  es: "Más allá del próximo torneo: hacia un talento global que representa a Corea y un líder al que los demás quieren a su lado",
};

const HERO_TITLE: Bi = {
  ko: "코트 밖의 미래까지, GCM이 함께합니다",
  en: "GCM is with you, all the way to the future beyond the court",
  zh: "连球场之外的未来，GCM 也与你同行",
  ja: "コートの外の未来まで、GCMが共に歩みます",
  it: "GCM è con te, fino al futuro oltre il campo",
  fr: "GCM vous accompagne, jusqu'à l'avenir au-delà du court",
  es: "GCM te acompaña, hasta el futuro más allá de la pista",
};

const HERO_LEAD: Bi = {
  ko: "GCM은 자녀가 테니스를 통해 더 넓은 세상을 만나 삶 전체의 자부심이 될 수 있도록, 경기력과 단단한 내면을 키워 어디서든 GCM 후배들이 닮고 싶은 어른으로 자라나도록 진심을 다해 동행합니다.",
  en: "Through tennis, GCM walks with your child wholeheartedly — so they meet a wider world that becomes a source of lifelong pride, growing both performance and a strong inner core until they become the kind of adult GCM's younger players look up to, wherever they go.",
  zh: "GCM 全心陪伴，让孩子通过网球遇见更广阔的世界，使之成为一生的自豪；培养竞技实力与坚实的内心，让他无论身在何处，都成长为 GCM 后辈想要效仿的大人。",
  ja: "GCMは、お子さまがテニスを通じてより広い世界と出会い、それが人生全体の誇りとなるよう、競技力と強い内面を育て、どこにいてもGCMの後輩が憧れる大人へと成長できるよう、真心を込めて共に歩みます。",
  it: "Attraverso il tennis, GCM accompagna tuo figlio con tutto il cuore, perché incontri un mondo più ampio che diventi un orgoglio per tutta la vita, sviluppando prestazione e una solida interiorità fino a diventare l'adulto che i più giovani di GCM vogliono imitare, ovunque vada.",
  fr: "À travers le tennis, GCM accompagne votre enfant de tout cœur, pour qu'il rencontre un monde plus vaste qui devienne une fierté pour toute la vie, en développant la performance et une solide force intérieure jusqu'à devenir l'adulte que les plus jeunes de GCM veulent imiter, où qu'il aille.",
  es: "A través del tenis, GCM acompaña a tu hijo de todo corazón, para que conozca un mundo más amplio que se convierta en orgullo para toda la vida, desarrollando rendimiento y una base interior sólida hasta convertirse en el adulto que los más jóvenes de GCM quieren imitar, vaya donde vaya.",
};

const INTRO: Bi[] = [
  {
    ko: "어린 시기부터 훈련과 대회 일정 속에서도 학업의 흐름을 놓치지 않도록 연령과 시기에 맞춘 단기·장기 학습 전략을 세우고, 국제대회에서 자신의 생각을 당당히 전하며, 프로로서 쌓은 역량을 사회에 환원해 누구든 함께하고 싶은 리더형 인재로 성장하도록 돕습니다.",
    en: "From an early age, even amid training and competition, we build short- and long-term study strategies matched to age and stage so the flow of learning is never lost — helping players speak their minds with confidence at international tournaments and give back the capabilities they build as professionals, growing into leaders anyone wants to work with.",
    zh: "从幼年起，即便在训练与赛事日程之中也不让学业的节奏中断，我们按年龄与阶段制定短期与长期学习策略，帮助选手在国际赛事中自信地表达自己的想法，并将作为职业选手积累的能力回馈社会，成长为人人都愿与之同行的领袖型人才。",
    ja: "幼い時期から、トレーニングや大会の日程の中でも学業の流れを見失わないよう、年齢と時期に合わせた短期・長期の学習戦略を立て、国際大会で自分の考えを堂々と伝え、プロとして培った力を社会に還元し、誰もが共に歩みたいと思うリーダー型の人材へと成長できるよう支えます。",
    it: "Fin da piccoli, anche tra allenamenti e gare, costruiamo strategie di studio a breve e lungo termine adatte all'età e alla fase, perché il filo dell'apprendimento non si interrompa mai, aiutando gli atleti a esprimere le proprie idee con sicurezza ai tornei internazionali e a restituire alla società le capacità costruite da professionisti, crescendo come leader con cui chiunque vuole collaborare.",
    fr: "Dès le plus jeune âge, même au cœur des entraînements et des compétitions, nous élaborons des stratégies d'étude à court et long terme adaptées à l'âge et à l'étape, afin que le fil de l'apprentissage ne se rompe jamais, en aidant les joueurs à exprimer leurs idées avec assurance lors des tournois internationaux et à rendre à la société les compétences acquises en tant que professionnels, pour devenir des leaders avec qui chacun veut travailler.",
    es: "Desde una edad temprana, incluso entre entrenamientos y competiciones, construimos estrategias de estudio a corto y largo plazo adaptadas a la edad y la etapa, para que el hilo del aprendizaje nunca se rompa, ayudando a los jugadores a expresar sus ideas con seguridad en los torneos internacionales y a devolver a la sociedad las capacidades adquiridas como profesionales, creciendo como líderes con quienes todos quieren colaborar.",
  },
  {
    ko: "GCM Academic Prep은 입단 선수의 현재 학업 및 언어 역량을 정밀 진단한 뒤, 맞춤형 1:1 영어 코칭, 국내 검정고시·미국 GED 대비 멘토링, 그리고 미국·영국·캐나다 3개국 온라인 고교 졸업장·대학 진학 과정을 훈련·대회 일정에 맞춰 함께 설계합니다.",
    en: "GCM Academic Prep precisely diagnoses each incoming player's academic and language ability, then designs — around their training and competition calendar — personalized 1:1 English coaching, mentoring for Korea's qualification exam and the U.S. GED, and online high-school diploma and university-pathway programs across three countries: the United States, the United Kingdom, and Canada.",
    zh: "GCM Academic Prep 在精准诊断入队选手当前学业与语言能力之后，围绕训练与赛事日程，共同设计定制化的 1:1 英语辅导、国内检定考试与美国 GED 备考辅导，以及美国·英国·加拿大三国的在线高中文凭与升学课程。",
    ja: "GCM Academic Prepは、入団選手の現在の学業・言語能力を精密に診断したうえで、トレーニング・大会の日程に合わせて、オーダーメイドの1:1英語コーチング、国内検定試験・米国GED対策メンタリング、そして米国・英国・カナダ3か国のオンライン高校卒業資格・大学進学課程を共に設計します。",
    it: "GCM Academic Prep diagnostica con precisione le attuali competenze accademiche e linguistiche di ogni nuovo atleta, poi progetta — intorno al calendario di allenamenti e gare — coaching di inglese 1:1 personalizzato, mentoring per l'esame di qualifica coreano e il GED statunitense, e programmi di diploma di scuola superiore online e di accesso universitario in tre Paesi: Stati Uniti, Regno Unito e Canada.",
    fr: "GCM Academic Prep diagnostique avec précision les compétences scolaires et linguistiques actuelles de chaque nouveau joueur, puis conçoit — autour du calendrier d'entraînements et de compétitions — un coaching d'anglais individuel sur mesure, un mentorat pour l'examen d'équivalence coréen et le GED américain, et des programmes de diplôme de lycée en ligne et d'accès à l'université dans trois pays : États-Unis, Royaume-Uni et Canada.",
    es: "GCM Academic Prep diagnostica con precisión las competencias académicas y lingüísticas actuales de cada nuevo jugador y luego diseña —en torno al calendario de entrenamientos y competiciones— coaching de inglés 1:1 personalizado, mentoría para el examen de equivalencia coreano y el GED estadounidense, y programas de diploma de secundaria en línea y de acceso universitario en tres países: Estados Unidos, Reino Unido y Canadá.",
  },
];

const S1_ITEMS: Item[] = [
  {
    title: {
      ko: "현재 역량 정밀 진단",
      en: "Precise diagnosis of current ability",
      zh: "当前能力精准诊断",
      ja: "現在の能力の精密診断",
      it: "Diagnosi precisa delle competenze attuali",
      fr: "Diagnostic précis des compétences actuelles",
      es: "Diagnóstico preciso de la capacidad actual",
    },
    body: {
      ko: "입단 시 4대 영역(읽기·듣기·쓰기·말하기)과 기존 학교 성적·학습 성향을 진단해 개인별 학습 로드맵을 수립합니다.",
      en: "At entry we assess the four skills (reading, listening, writing, speaking) along with existing school records and learning tendencies to build a personalized study roadmap.",
      zh: "入队时诊断四大领域（读·听·写·说）以及既有的学校成绩与学习倾向，据此制定个性化学习路线图。",
      ja: "入団時に4技能（読む・聞く・書く・話す）と既存の学校成績・学習傾向を診断し、個人別の学習ロードマップを策定します。",
      it: "All'ingresso valutiamo le quattro abilità (lettura, ascolto, scrittura, conversazione) insieme ai risultati scolastici esistenti e alle tendenze di apprendimento, per costruire una roadmap di studio personalizzata.",
      fr: "À l'arrivée, nous évaluons les quatre compétences (lecture, écoute, écriture, expression orale) ainsi que les résultats scolaires existants et les habitudes d'apprentissage, afin d'établir une feuille de route d'étude personnalisée.",
      es: "Al ingresar evaluamos las cuatro destrezas (lectura, comprensión auditiva, escritura, expresión oral) junto con el expediente escolar existente y las tendencias de aprendizaje, para elaborar una hoja de ruta de estudio personalizada.",
    },
  },
  {
    title: {
      ko: "초등·주니어 기초 및 사고력 강화",
      en: "Elementary & junior foundations and thinking skills",
      zh: "小学·少儿基础与思维能力强化",
      ja: "小学生・ジュニアの基礎と思考力の強化",
      it: "Basi e capacità di pensiero per bambini e junior",
      fr: "Fondations et capacités de réflexion pour les plus jeunes et juniors",
      es: "Bases y capacidad de razonamiento para niños y júniors",
    },
    body: {
      ko: "단순 진도 경쟁이 아닌 리딩·보카·그래머·라이팅의 균형 잡힌 학습으로 영어 사고력과 표현력을 다지며, 훈련과 대회 병행 중에도 학습 리듬이 끊기지 않게 관리합니다.",
      en: "Rather than a race through the syllabus, balanced work across reading, vocabulary, grammar and writing builds English thinking and expression — and we keep the learning rhythm unbroken even while training and competing.",
      zh: "并非单纯的进度竞赛，而是通过阅读·词汇·语法·写作的均衡学习，夯实英语思维与表达力；即便在训练与赛事并行期间，也让学习节奏不中断。",
      ja: "単なる進度競争ではなく、リーディング・ボキャブラリー・グラマー・ライティングのバランスの取れた学習で英語の思考力と表現力を鍛え、トレーニングと大会の並行中でも学習リズムが途切れないよう管理します。",
      it: "Non una corsa nel programma, ma un lavoro equilibrato su lettura, vocabolario, grammatica e scrittura che costruisce il pensiero e l'espressione in inglese, mantenendo ininterrotto il ritmo di studio anche tra allenamenti e gare.",
      fr: "Pas une course dans le programme, mais un travail équilibré sur la lecture, le vocabulaire, la grammaire et l'écriture qui construit la pensée et l'expression en anglais, en maintenant un rythme d'étude ininterrompu même entre entraînements et compétitions.",
      es: "No una carrera por el temario, sino un trabajo equilibrado de lectura, vocabulario, gramática y escritura que construye el pensamiento y la expresión en inglés, manteniendo el ritmo de estudio sin interrupciones incluso entre entrenamientos y competiciones.",
    },
  },
  {
    title: {
      ko: "레벨테스트 및 입학·국제학교 인터뷰 대비",
      en: "Level tests & admissions / international-school interview prep",
      zh: "分级测试与入学·国际学校面试准备",
      ja: "レベルテストおよび入学・国際学校インタビュー対策",
      it: "Test di livello e preparazione a colloqui di ammissione / scuole internazionali",
      fr: "Tests de niveau et préparation aux entretiens d'admission / écoles internationales",
      es: "Pruebas de nivel y preparación de entrevistas de admisión / escuelas internacionales",
    },
    body: {
      ko: "국내외 주요 영어·국제학교 입학시험과 레벨테스트를 앞두고 리딩·라이팅·스몰토크·모의 인터뷰를 단기간에 집중 준비합니다.",
      en: "Ahead of major English and international-school entrance exams and level tests at home and abroad, we intensively prepare reading, writing, small talk and mock interviews in a short window.",
      zh: "面向国内外主要英语·国际学校入学考试与分级测试，在短期内集中准备阅读·写作·日常对话·模拟面试。",
      ja: "国内外の主要な英語・国際学校の入学試験やレベルテストに向けて、リーディング・ライティング・スモールトーク・模擬面接を短期間で集中的に準備します。",
      it: "In vista dei principali esami di ammissione di inglese e delle scuole internazionali e dei test di livello in patria e all'estero, prepariamo intensivamente lettura, scrittura, small talk e colloqui simulati in breve tempo.",
      fr: "En vue des principaux examens d'admission en anglais et des écoles internationales ainsi que des tests de niveau au pays et à l'étranger, nous préparons intensivement la lecture, l'écriture, la conversation et les entretiens simulés en peu de temps.",
      es: "De cara a los principales exámenes de admisión de inglés y de escuelas internacionales y a las pruebas de nivel en el país y en el extranjero, preparamos intensivamente lectura, escritura, conversación y entrevistas simuladas en poco tiempo.",
    },
  },
  {
    title: {
      ko: "입시 공인어학 및 스피치 역량",
      en: "Standardized tests & speech ability for admissions",
      zh: "升学公认语言考试与演讲能力",
      ja: "入試公認語学およびスピーチ力",
      it: "Esami linguistici ufficiali per l'ammissione e capacità di speech",
      fr: "Tests de langue officiels pour l'admission et compétences oratoires",
      es: "Exámenes oficiales de idioma para admisión y competencia oratoria",
    },
    body: {
      ko: "TOEFL, Duolingo English Test(DET), TOEIC 등 목표 시험 대비와 함께 학술 영어(Academic Reading·Writing·Speaking), 국제대회 전후 인터뷰 및 스피치 대회 발표 역량을 단계별로 끌어올립니다.",
      en: "Alongside target exams such as TOEFL, the Duolingo English Test (DET) and TOEIC, we raise academic English (reading, writing, speaking) and the ability to handle interviews around international tournaments and deliver speech-contest presentations, step by step.",
      zh: "在备考 TOEFL、Duolingo English Test(DET)、TOEIC 等目标考试的同时，分阶段提升学术英语（Academic Reading·Writing·Speaking）、国际赛事前后的采访以及演讲比赛的表达能力。",
      ja: "TOEFL、Duolingo English Test(DET)、TOEICなどの目標試験対策とともに、学術英語(Academic Reading・Writing・Speaking)、国際大会前後のインタビューやスピーチ大会での発表力を段階的に引き上げます。",
      it: "Oltre agli esami obiettivo come TOEFL, Duolingo English Test (DET) e TOEIC, eleviamo passo dopo passo l'inglese accademico (reading, writing, speaking) e la capacità di gestire interviste intorno ai tornei internazionali e presentazioni nei concorsi di speech.",
      fr: "Parallèlement aux examens visés tels que le TOEFL, le Duolingo English Test (DET) et le TOEIC, nous élevons progressivement l'anglais académique (lecture, écriture, expression orale) et la capacité à gérer les interviews autour des tournois internationaux et les présentations lors des concours d'éloquence.",
      es: "Junto con los exámenes objetivo como TOEFL, Duolingo English Test (DET) y TOEIC, elevamos paso a paso el inglés académico (lectura, escritura, expresión oral) y la capacidad de afrontar entrevistas en torno a los torneos internacionales y presentaciones en concursos de oratoria.",
    },
  },
];

const S2_PROGRAMS: Program[] = [
  {
    no: "1",
    title: {
      ko: "미국 고교 졸업장·학점 & NCAA 진학 과정",
      en: "U.S. high-school diploma & credits, and the NCAA pathway",
      zh: "美国高中文凭·学分与 NCAA 升学课程",
      ja: "米国高校卒業資格・単位 & NCAA進学課程",
      it: "Diploma e crediti di scuola superiore USA e percorso NCAA",
      fr: "Diplôme et crédits de lycée américain et parcours NCAA",
      es: "Diploma y créditos de secundaria de EE. UU. y vía NCAA",
    },
    items: [
      {
        ko: "학점 이관(Credit Transfer) 기반 조기·복수 졸업장: 기존에 이수한 학교 성적 및 학점 평가를 바탕으로 필요한 교과목을 이수해, 국내 학업과 병행하는 복수 고교 졸업장(Dual Diploma) 또는 조기 졸업을 추진할 수 있습니다.",
        en: "Early / dual diplomas based on credit transfer: building on evaluated prior school records and credits, players complete the needed courses to pursue a dual high-school diploma alongside their Korean studies, or early graduation.",
        zh: "基于学分转移(Credit Transfer)的提前·双文凭：以既有学校成绩与学分评估为基础修读所需科目，可在与国内学业并行的同时取得双高中文凭(Dual Diploma)或提前毕业。",
        ja: "単位移行(Credit Transfer)に基づく早期・複数卒業資格：既に履修した学校成績および単位評価をもとに必要な科目を履修し、国内学業と並行する複数高校卒業資格(Dual Diploma)または早期卒業を進めることができます。",
        it: "Diplomi anticipati / doppi basati sul trasferimento di crediti: sulla base di risultati e crediti pregressi valutati, gli atleti completano i corsi necessari per ottenere un doppio diploma di scuola superiore insieme agli studi coreani, oppure la laurea anticipata.",
        fr: "Diplômes anticipés / doubles fondés sur le transfert de crédits : à partir des résultats et crédits antérieurs évalués, les joueurs suivent les cours nécessaires pour obtenir un double diplôme de lycée en parallèle de leurs études coréennes, ou une obtention anticipée.",
        es: "Diplomas anticipados / dobles basados en la transferencia de créditos: a partir de los expedientes y créditos previos evaluados, los jugadores completan los cursos necesarios para obtener un doble diploma de secundaria junto con sus estudios coreanos, o una graduación anticipada.",
      },
      {
        ko: "NCAA 공인 교과목(NCAA Approved Courses) 이수: 미국 대학 스포츠 협회(NCAA) 자격 기준에 부합하는 공인 교과목 및 학업 관리를 통해 미국 대학 진학 및 체육 장학생 요건을 체계적으로 준비합니다.",
        en: "NCAA Approved Courses: through approved coursework and academic management that meet NCAA eligibility standards, we systematically prepare for U.S. university admission and athletic-scholarship requirements.",
        zh: "修读 NCAA 公认科目(NCAA Approved Courses)：通过符合美国大学体育协会(NCAA)资格标准的公认科目与学业管理，系统准备美国大学升学及体育奖学金资格。",
        ja: "NCAA公認科目(NCAA Approved Courses)の履修：全米大学体育協会(NCAA)の資格基準に適合する公認科目および学業管理を通じて、米国大学進学および体育奨学生要件を体系的に準備します。",
        it: "Corsi approvati NCAA (NCAA Approved Courses): attraverso corsi approvati e una gestione accademica conformi agli standard di idoneità NCAA, prepariamo sistematicamente l'ammissione all'università USA e i requisiti per le borse di studio sportive.",
        fr: "Cours approuvés NCAA (NCAA Approved Courses) : grâce à des cours approuvés et à un suivi scolaire conformes aux normes d'éligibilité de la NCAA, nous préparons méthodiquement l'admission à l'université américaine et les conditions de bourse sportive.",
        es: "Cursos aprobados por la NCAA (NCAA Approved Courses): mediante cursos aprobados y una gestión académica que cumplen los estándares de elegibilidad de la NCAA, preparamos de forma sistemática la admisión a la universidad de EE. UU. y los requisitos de beca deportiva.",
      },
      {
        ko: "고교 재학 중 대학 학점 선이수: 준비된 학생은 고교 과정과 함께 온라인 대학 과목을 수강해 선제적으로 학점을 확보할 수 있습니다.",
        en: "College credits earned during high school: ready students can take online college courses alongside their high-school program to secure credits in advance.",
        zh: "高中在读期间预修大学学分：有准备的学生可在高中课程之外选修在线大学科目，提前积累学分。",
        ja: "高校在学中の大学単位の先取り履修：準備ができた学生は高校課程とともにオンライン大学科目を受講し、先行して単位を確保できます。",
        it: "Crediti universitari durante la scuola superiore: gli studenti pronti possono seguire corsi universitari online insieme al programma della scuola superiore per acquisire crediti in anticipo.",
        fr: "Crédits universitaires pendant le lycée : les élèves prêts peuvent suivre des cours universitaires en ligne en parallèle du programme du lycée pour obtenir des crédits à l'avance.",
        es: "Créditos universitarios durante la secundaria: los estudiantes preparados pueden cursar asignaturas universitarias en línea junto con el programa de secundaria para obtener créditos por adelantado.",
      },
    ],
  },
  {
    no: "2",
    title: {
      ko: "영국 대학 예비·편입 과정",
      en: "U.K. university foundation & transfer pathways",
      zh: "英国大学预科·插班课程",
      ja: "英国大学予備・編入課程",
      it: "Percorsi di foundation e trasferimento per università del Regno Unito",
      fr: "Parcours de foundation et de transfert vers les universités du Royaume-Uni",
      es: "Vías de foundation y transferencia a universidades del Reino Unido",
    },
    items: [
      {
        ko: "International Foundation Year(대학 예비 과정): 고교 수료 및 일정 학업·어학 기준 충족 시 전공 기초 과목과 아카데믹 영어를 이수한 뒤, 협약된 영국 대학 학부 1학년으로 진학하는 과정입니다.",
        en: "International Foundation Year: on completing high school and meeting set academic and language standards, students take foundational major courses and academic English, then progress into Year 1 of a partner U.K. university.",
        zh: "International Foundation Year(大学预科课程)：完成高中学业并满足一定学业·语言标准后，修读专业基础科目与学术英语，随后升入签约英国大学本科一年级的课程。",
        ja: "International Foundation Year(大学予備課程)：高校修了および一定の学業・語学基準を満たした場合、専攻基礎科目とアカデミック英語を履修した後、協定校である英国大学の学部1年次へ進学する課程です。",
        it: "International Foundation Year: completata la scuola superiore e soddisfatti determinati requisiti accademici e linguistici, gli studenti seguono corsi di base del proprio indirizzo e inglese accademico, per poi accedere al primo anno di un'università partner nel Regno Unito.",
        fr: "International Foundation Year : après l'obtention du lycée et le respect de certains critères scolaires et linguistiques, les étudiants suivent des cours fondamentaux de leur filière et de l'anglais académique, puis intègrent la première année d'une université partenaire au Royaume-Uni.",
        es: "International Foundation Year: tras finalizar la secundaria y cumplir ciertos requisitos académicos y lingüísticos, los estudiantes cursan asignaturas básicas de su especialidad e inglés académico, para luego acceder al primer año de una universidad asociada en el Reino Unido.",
      },
      {
        ko: "International Year One(국제 1학년 편입 과정): 일정 학력 요건을 갖춘 학생이 집중 과정을 마친 뒤 영국 대학 학사 2학년으로 진입해 학업 기간과 비용 효율을 높일 수 있는 진학 경로입니다.",
        en: "International Year One: students who meet the required academic standards complete an intensive program and enter Year 2 of a U.K. bachelor's degree, improving both time and cost efficiency.",
        zh: "International Year One(国际大一插班课程)：具备一定学力条件的学生在完成集中课程后，直接进入英国大学本科二年级，从而提升学习周期与费用效率的升学路径。",
        ja: "International Year One(国際1年次編入課程)：一定の学力要件を備えた学生が集中課程を修了した後、英国大学の学士2年次へ編入し、学習期間と費用効率を高められる進学経路です。",
        it: "International Year One: gli studenti che soddisfano i requisiti accademici completano un programma intensivo ed entrano al secondo anno di una laurea triennale nel Regno Unito, migliorando efficienza di tempo e costi.",
        fr: "International Year One : les étudiants qui remplissent les conditions scolaires suivent un programme intensif et entrent en deuxième année d'une licence au Royaume-Uni, améliorant l'efficacité en temps et en coûts.",
        es: "International Year One: los estudiantes que cumplen los requisitos académicos completan un programa intensivo e ingresan al segundo año de un grado en el Reino Unido, mejorando la eficiencia de tiempo y costes.",
      },
    ],
  },
  {
    no: "3",
    title: {
      ko: "캐나다 온라인 정규 고교 졸업장(OSSD) 과정",
      en: "Canada online accredited high-school diploma (OSSD)",
      zh: "加拿大在线正规高中文凭(OSSD)课程",
      ja: "カナダ・オンライン正規高校卒業資格(OSSD)課程",
      it: "Diploma di scuola superiore canadese online riconosciuto (OSSD)",
      fr: "Diplôme de lycée canadien en ligne reconnu (OSSD)",
      es: "Diploma de secundaria canadiense en línea acreditado (OSSD)",
    },
    items: [
      {
        ko: "온라인 OSSD 취득: 캐나다 온타리오주 교육과정 기반 온라인 수업을 통해 온타리오 정규 고등학교 졸업장(OSSD)을 취득하고 북미 및 해외 대학 진학 자격을 갖추는 과정입니다.",
        en: "Earning the OSSD online: through online courses based on Ontario's curriculum, students earn the Ontario Secondary School Diploma (OSSD) and qualify for university admission in North America and beyond.",
        zh: "在线取得 OSSD：通过基于加拿大安大略省课程的在线课程，取得安大略正规高中毕业文凭(OSSD)，并具备北美及海外大学的升学资格。",
        ja: "オンラインでのOSSD取得：カナダ・オンタリオ州のカリキュラムに基づくオンライン授業を通じて、オンタリオ正規高校卒業資格(OSSD)を取得し、北米および海外大学への進学資格を備える課程です。",
        it: "Ottenere l'OSSD online: tramite corsi online basati sul curriculum dell'Ontario, gli studenti conseguono l'Ontario Secondary School Diploma (OSSD) e ottengono i requisiti per l'ammissione universitaria in Nord America e altrove.",
        fr: "Obtenir l'OSSD en ligne : grâce à des cours en ligne fondés sur le programme de l'Ontario, les élèves obtiennent l'Ontario Secondary School Diploma (OSSD) et remplissent les conditions d'admission universitaire en Amérique du Nord et ailleurs.",
        es: "Obtener el OSSD en línea: mediante cursos en línea basados en el currículo de Ontario, los estudiantes obtienen el Ontario Secondary School Diploma (OSSD) y cumplen los requisitos de admisión universitaria en Norteamérica y otros lugares.",
      },
      {
        ko: "기존 이수 학력 인정 및 과정 중심 평가: 기존 학업 이력 평가를 통해 이수 과목 부담을 줄일 수 있으며, 단일 시험 위주가 아닌 과제·에세이·발표·프로젝트 등 과정 중심 평가 구조로 훈련·대회와 학업의 균형을 맞추기 유리합니다.",
        en: "Prior-learning recognition and process-based assessment: evaluating prior academic history can reduce the course load, and because assessment is process-based — assignments, essays, presentations and projects rather than a single exam — it's easier to balance academics with training and competition.",
        zh: "既有学历认定与过程导向评估：通过对既往学业经历的评估可减轻修课负担；评估不以单一考试为主，而采用作业·论文·发表·项目等过程导向结构，有利于兼顾训练·赛事与学业。",
        ja: "既履修学歴の認定と過程中心の評価：既存の学業履歴の評価により履修科目の負担を軽減でき、単一試験中心ではなく課題・エッセイ・発表・プロジェクトなど過程中心の評価構造で、トレーニング・大会と学業の両立に有利です。",
        it: "Riconoscimento degli studi pregressi e valutazione basata sul processo: valutando il percorso accademico precedente si può ridurre il carico di corsi, e poiché la valutazione è basata sul processo — compiti, saggi, presentazioni e progetti anziché un unico esame — è più facile bilanciare studio, allenamenti e gare.",
        fr: "Reconnaissance des acquis et évaluation axée sur le processus : évaluer le parcours scolaire antérieur peut réduire la charge de cours, et comme l'évaluation repose sur le processus — devoirs, essais, présentations et projets plutôt qu'un seul examen —, il est plus facile de concilier études, entraînements et compétitions.",
        es: "Reconocimiento de estudios previos y evaluación basada en el proceso: evaluar el historial académico previo puede reducir la carga de asignaturas y, al basarse la evaluación en el proceso —trabajos, ensayos, presentaciones y proyectos en lugar de un único examen—, es más fácil compaginar estudios, entrenamientos y competiciones.",
      },
    ],
  },
  {
    no: "4",
    title: {
      ko: "국내 검정고시 & 미국 GED 대비 멘토링·가이드",
      en: "Mentoring & guidance for Korea's qualification exam & the U.S. GED",
      zh: "国内检定考试与美国 GED 备考辅导·指导",
      ja: "国内検定試験 & 米国GED対策メンタリング・ガイド",
      it: "Mentoring e guida per l'esame di qualifica coreano e il GED statunitense",
      fr: "Mentorat et accompagnement pour l'examen d'équivalence coréen et le GED américain",
      es: "Mentoría y guía para el examen de equivalencia coreano y el GED estadounidense",
    },
    items: [
      {
        ko: "유연한 학력 취득 선택지 지원: 학교 출석이나 기존 학제 운영 방식이 선수 일정과 맞지 않거나 보다 효율적인 학력 취득 경로를 원하는 경우, 국내 검정고시와 미국 GED 준비를 위한 코칭·멘토링·학습 가이드를 제공합니다.",
        en: "Flexible credential options: when school attendance or a conventional school system doesn't fit a player's schedule, or when a more efficient route to a credential is preferred, we provide coaching, mentoring and study guidance for Korea's qualification exam and the U.S. GED.",
        zh: "支持灵活的学历取得选项：当上学出勤或既有学制运作方式与选手日程不符，或希望选择更高效的学历取得路径时，提供备考国内检定考试与美国 GED 的辅导·指导与学习方案。",
        ja: "柔軟な学歴取得の選択肢を支援：学校への出席や既存の学制の運営方式が選手の日程に合わない場合、またはより効率的な学歴取得経路を望む場合、国内検定試験と米国GED準備のためのコーチング・メンタリング・学習ガイドを提供します。",
        it: "Opzioni flessibili per il titolo di studio: quando la frequenza scolastica o un sistema scolastico tradizionale non si adatta al calendario dell'atleta, o quando si preferisce un percorso più efficiente, forniamo coaching, mentoring e guida allo studio per l'esame di qualifica coreano e il GED statunitense.",
        fr: "Options souples pour le diplôme : lorsque la présence scolaire ou un système scolaire classique ne convient pas au calendrier du joueur, ou qu'une voie plus efficace est souhaitée, nous proposons coaching, mentorat et accompagnement pour l'examen d'équivalence coréen et le GED américain.",
        es: "Opciones flexibles para la titulación: cuando la asistencia escolar o un sistema educativo convencional no encaja con el calendario del jugador, o cuando se prefiere una vía más eficiente, ofrecemos coaching, mentoría y guía de estudio para el examen de equivalencia coreano y el GED estadounidense.",
      },
      {
        ko: "훈련·대회 일정에 맞춘 단계별 가이드: 시험 일정과 선수 컨디션에 맞춰 과목별 학습 우선순위와 멘토링 루틴을 조율해, 학업에 대한 막연한 부담 없이 다음 진학·진로 단계로 나아갈 수 있도록 돕습니다.",
        en: "Step-by-step guidance around training and competition: we tune subject priorities and mentoring routines to exam dates and the player's condition, so they can move on to the next admissions and career step without vague academic anxiety.",
        zh: "贴合训练·赛事日程的分阶段指导：根据考试日程与选手状态，调整各科目的学习优先级与辅导节奏，让选手不再对学业感到模糊的压力，顺利迈向下一个升学·职业阶段。",
        ja: "トレーニング・大会日程に合わせた段階別ガイド：試験日程と選手のコンディションに合わせて科目別の学習優先順位とメンタリングのルーティンを調整し、学業への漠然とした負担なく、次の進学・進路段階へ進めるよう支えます。",
        it: "Guida graduale intorno ad allenamenti e gare: adeguiamo le priorità delle materie e la routine di mentoring alle date d'esame e alla condizione dell'atleta, così da passare al successivo step di ammissione e carriera senza un vago peso accademico.",
        fr: "Accompagnement progressif autour des entraînements et compétitions : nous adaptons les priorités par matière et la routine de mentorat aux dates d'examen et à l'état du joueur, afin d'avancer vers la prochaine étape d'admission et de carrière sans angoisse scolaire diffuse.",
        es: "Guía gradual en torno a entrenamientos y competiciones: ajustamos las prioridades por asignatura y la rutina de mentoría a las fechas de examen y al estado del jugador, para avanzar al siguiente paso de admisión y carrera sin una vaga carga académica.",
      },
    ],
  },
];

const S3_STEPS: Item[] = [
  {
    title: {
      ko: "입단 진단 및 상담",
      en: "Entry diagnosis & consultation",
      zh: "入队诊断与咨询",
      ja: "入団診断およびカウンセリング",
      it: "Diagnosi d'ingresso e consulenza",
      fr: "Diagnostic d'entrée et conseil",
      es: "Diagnóstico de ingreso y asesoramiento",
    },
    body: {
      ko: "현재 영어 실력·성적표·훈련 및 대회 일정을 종합 분석해 적합한 국가, 학력 취득 방식, 학습 과정을 제안합니다.",
      en: "We analyze current English ability, school records, and training and competition schedules together to propose the right country, credential route and study program.",
      zh: "综合分析当前英语实力·成绩单·训练及赛事日程，提出合适的国家、学历取得方式与学习课程。",
      ja: "現在の英語力・成績表・トレーニングおよび大会日程を総合的に分析し、適した国・学歴取得方式・学習課程を提案します。",
      it: "Analizziamo insieme l'attuale livello di inglese, le pagelle e i calendari di allenamento e gara per proporre il Paese, il percorso verso il titolo e il programma di studio giusti.",
      fr: "Nous analysons ensemble le niveau d'anglais actuel, les bulletins et les calendriers d'entraînement et de compétition pour proposer le bon pays, la bonne voie vers le diplôme et le bon programme d'étude.",
      es: "Analizamos en conjunto el nivel de inglés actual, las calificaciones y los calendarios de entrenamiento y competición para proponer el país, la vía hacia la titulación y el programa de estudio adecuados.",
    },
  },
  {
    title: {
      ko: "개인별 커리큘럼 확정",
      en: "Personalized curriculum set",
      zh: "确定个性化课程",
      ja: "個人別カリキュラムの確定",
      it: "Definizione del curriculum personalizzato",
      fr: "Établissement du cursus personnalisé",
      es: "Definición del currículo personalizado",
    },
    body: {
      ko: "단기(레벨테스트·인터뷰·공인어학) 및 장기(미국·영국·캐나다 고교 졸업장·대학 진학 과정, 검정고시·GED) 목표에 맞춘 주간 계획을 세웁니다.",
      en: "We build a weekly plan matched to short-term goals (level tests, interviews, standardized tests) and long-term goals (U.S./U.K./Canada diplomas and university pathways, qualification exam / GED).",
      zh: "按短期（分级测试·面试·公认语言考试）与长期（美国·英国·加拿大高中文凭·升学课程、检定考试·GED）目标制定周计划。",
      ja: "短期(レベルテスト・面接・公認語学)および長期(米国・英国・カナダの高校卒業資格・大学進学課程、検定試験・GED)の目標に合わせた週間計画を立てます。",
      it: "Costruiamo un piano settimanale su misura per gli obiettivi a breve termine (test di livello, colloqui, esami ufficiali) e a lungo termine (diplomi e percorsi universitari di USA/UK/Canada, esame di qualifica / GED).",
      fr: "Nous élaborons un plan hebdomadaire adapté aux objectifs à court terme (tests de niveau, entretiens, examens officiels) et à long terme (diplômes et parcours universitaires USA/UK/Canada, examen d'équivalence / GED).",
      es: "Elaboramos un plan semanal adaptado a los objetivos a corto plazo (pruebas de nivel, entrevistas, exámenes oficiales) y a largo plazo (diplomas y vías universitarias de EE. UU./RU/Canadá, examen de equivalencia / GED).",
    },
  },
  {
    title: {
      ko: "상시 진도 및 피드백 관리",
      en: "Ongoing progress & feedback",
      zh: "常态化进度与反馈管理",
      ja: "常時の進度およびフィードバック管理",
      it: "Gestione continua di progressi e feedback",
      fr: "Gestion continue des progrès et des retours",
      es: "Gestión continua del progreso y la retroalimentación",
    },
    body: {
      ko: "온라인 과제·토론 평가와 맞춤 코칭을 연계해 학업 누락 없이 목표 점수와 학점을 쌓아갑니다.",
      en: "Linking online assignments and discussion assessments with tailored coaching, players accumulate target scores and credits with no gaps in their studies.",
      zh: "将在线作业·讨论评估与定制辅导相衔接，在不遗漏学业的情况下积累目标分数与学分。",
      ja: "オンライン課題・討論評価とオーダーメイドのコーチングを連携させ、学業の抜け漏れなく目標点数と単位を積み上げます。",
      it: "Collegando compiti e valutazioni di discussione online al coaching su misura, gli atleti accumulano punteggi e crediti obiettivo senza lacune negli studi.",
      fr: "En reliant les devoirs et évaluations de discussion en ligne à un coaching sur mesure, les joueurs accumulent les scores et crédits visés sans lacunes dans leurs études.",
      es: "Vinculando las tareas y evaluaciones de discusión en línea con un coaching a medida, los jugadores acumulan las puntuaciones y créditos objetivo sin lagunas en sus estudios.",
    },
  },
  {
    title: {
      ko: "대학 진학 및 커리어 연계",
      en: "University & career connection",
      zh: "大学升学与职业衔接",
      ja: "大学進学およびキャリア連携",
      it: "Accesso universitario e collegamento alla carriera",
      fr: "Accès à l'université et lien avec la carrière",
      es: "Acceso universitario y conexión con la carrera",
    },
    body: {
      ko: "진학·진로 상담과 맞물려 학업 기록을 완성하고, 한국을 대표하는 글로벌 인재이자 사회에서 함께하고 싶은 리더로 성장하도록 지원합니다.",
      en: "Together with admissions and career counseling, we complete the academic record and support each player's growth into a global talent who represents Korea and a leader others want beside them.",
      zh: "结合升学·职业咨询完善学业记录，支持其成长为代表韩国的全球人才，以及人人都愿与之同行的领袖。",
      ja: "進学・進路カウンセリングと噛み合わせて学業記録を完成させ、韓国を代表するグローバル人材、そして社会が共に歩みたいと思うリーダーへと成長できるよう支えます。",
      it: "Insieme alla consulenza su ammissione e carriera, completiamo il percorso accademico e sosteniamo la crescita di ciascun atleta come talento globale che rappresenta la Corea e leader che gli altri vogliono al proprio fianco.",
      fr: "Avec le conseil en admission et en carrière, nous complétons le dossier scolaire et soutenons la croissance de chaque joueur comme talent mondial représentant la Corée et leader que les autres veulent à leurs côtés.",
      es: "Junto con el asesoramiento de admisión y carrera, completamos el expediente académico y apoyamos el crecimiento de cada jugador como talento global que representa a Corea y líder al que los demás quieren a su lado.",
    },
  },
];

const PROMISE: Bi[] = [
  {
    ko: "우리가 이토록 세심하게 학업과 진로, 어학까지 함께 챙기는 이유는 단 하나입니다.",
    en: "There is only one reason we tend to academics, career and language this carefully.",
    zh: "我们之所以如此细致地连同学业、职业乃至语言一起悉心照顾，原因只有一个。",
    ja: "私たちがこれほど細やかに学業・進路・語学まで共に支える理由は、ただ一つです。",
    it: "C'è una sola ragione per cui ci prendiamo cura con tanta attenzione di studio, carriera e lingua.",
    fr: "Il n'y a qu'une seule raison pour laquelle nous prenons soin avec autant d'attention des études, de la carrière et de la langue.",
    es: "Hay una sola razón por la que cuidamos con tanto detalle los estudios, la carrera y el idioma.",
  },
  {
    ko: "선수가 코트 위에서 오직 테니스에만 온전히 몰입할 수 있도록, 그리고 눈앞의 한두 개 대회 결과에 일희일비하며 조급해하거나 시야가 좁아지지 않도록 든든한 안전망을 만들어 주기 위해서입니다.",
    en: "To build a dependable safety net so that on court, players can immerse themselves in tennis alone — and never grow anxious, hurried or narrow in view over the results of one or two tournaments in front of them.",
    zh: "那就是为选手筑起坚实的安全网，让他们在球场上只专注于网球本身，不因眼前一两场比赛的结果而患得患失、焦躁不安或视野变窄。",
    ja: "選手がコート上でテニスだけに全力で没頭できるように、そして目の前の一つ二つの大会の結果に一喜一憂して焦ったり視野が狭くなったりしないように、頼れる安全網をつくるためです。",
    it: "Costruire una rete di sicurezza affidabile perché in campo l'atleta possa immergersi solo nel tennis, senza farsi prendere da ansia, fretta o visione ristretta per il risultato di uno o due tornei davanti a sé.",
    fr: "Construire un filet de sécurité fiable pour qu'en match le joueur puisse se concentrer uniquement sur le tennis, sans céder à l'anxiété, à la précipitation ou à une vision étroite face au résultat d'un ou deux tournois.",
    es: "Construir una red de seguridad fiable para que en la pista el jugador pueda centrarse solo en el tenis, sin dejarse llevar por la ansiedad, las prisas o una visión estrecha ante el resultado de uno o dos torneos.",
  },
  {
    ko: "학업과 진로, 미래에 대한 불안은 GCM이 함께 고민하고 짊어지겠습니다. 선수가 당장의 성적표나 결과에 쫓기지 않고 더 큰 꿈과 긴 호흡으로 자신의 길을 걸어갈 수 있도록, 학부모님의 마음까지 안심시키는 가장 세심하고 단단한 One Team, GCM이 되겠습니다.",
    en: "The anxiety about academics, career and the future — GCM will carry it with you. So players can walk their own path with a bigger dream and a longer breath, unchased by the next report card or result, we will be the most attentive and steadfast One Team — GCM — that puts even parents' hearts at ease.",
    zh: "学业、职业与对未来的不安，GCM 会与你们一同思考、一同承担。为了让选手不被眼前的成绩单或结果追赶，而能以更大的梦想与更长的气息走自己的路，我们将成为连家长的心也一同安抚的、最细致而坚实的 One Team——GCM。",
    ja: "学業・進路・未来への不安は、GCMが共に悩み、共に背負います。選手が目の前の成績表や結果に追われることなく、より大きな夢と長い呼吸で自分の道を歩めるように、保護者の心まで安心させる、最もきめ細やかで揺るがないOne Team、GCMになります。",
    it: "L'ansia per studio, carriera e futuro: GCM la porterà con voi. Perché l'atleta possa percorrere la propria strada con un sogno più grande e un respiro più lungo, senza essere incalzato dalla prossima pagella o dal prossimo risultato, saremo la One Team più attenta e salda — GCM — che mette serenità persino nel cuore dei genitori.",
    fr: "L'angoisse liée aux études, à la carrière et à l'avenir, GCM la portera avec vous. Pour que le joueur avance sur son chemin avec un rêve plus grand et un souffle plus long, sans être poursuivi par le prochain bulletin ou résultat, nous serons la One Team la plus attentive et la plus solide — GCM — qui rassure jusqu'au cœur des parents.",
    es: "La ansiedad por los estudios, la carrera y el futuro, GCM la llevará con vosotros. Para que el jugador recorra su propio camino con un sueño más grande y un aliento más largo, sin verse perseguido por la próxima calificación o resultado, seremos el One Team más atento y firme —GCM— que tranquiliza incluso el corazón de los padres.",
  },
];

const UI = {
  s1Title: {
    ko: "입단 선수 정밀 진단 & 단계별 영어 코칭",
    en: "Precise diagnosis & step-by-step English coaching",
    zh: "入队选手精准诊断与分阶段英语辅导",
    ja: "入団選手の精密診断 & 段階別英語コーチング",
    it: "Diagnosi precisa e coaching di inglese per fasi",
    fr: "Diagnostic précis et coaching d'anglais par étapes",
    es: "Diagnóstico preciso y coaching de inglés por fases",
  },
  s1Lead: {
    ko: "선수의 현재 실력과 성장 단계에 따라 지금 당장 필요한 단기 목표와 장기 진학·커리어 목표를 현실적으로 조율합니다.",
    en: "We realistically align the short-term goals you need right now with long-term admissions and career goals, according to each player's current level and stage of growth.",
    zh: "根据选手当前的实力与成长阶段，务实地协调当下所需的短期目标与长期升学·职业目标。",
    ja: "選手の現在の実力と成長段階に応じて、今すぐ必要な短期目標と長期の進学・キャリア目標を現実的に調整します。",
    it: "Secondo il livello attuale e la fase di crescita di ogni atleta, allineiamo in modo realistico gli obiettivi a breve termine necessari ora con quelli a lungo termine di ammissione e carriera.",
    fr: "Selon le niveau actuel et l'étape de croissance de chaque joueur, nous alignons de façon réaliste les objectifs à court terme nécessaires maintenant avec les objectifs à long terme d'admission et de carrière.",
    es: "Según el nivel actual y la etapa de crecimiento de cada jugador, alineamos de forma realista los objetivos a corto plazo necesarios ahora con los de largo plazo de admisión y carrera.",
  },
  s2Title: {
    ko: "훈련·대회와 병행하는 학력·진학 과정",
    en: "Academic & pathway programs alongside training and competition",
    zh: "与训练·赛事并行的学历·升学课程",
    ja: "トレーニング・大会と並行する学歴・進学課程",
    it: "Programmi accademici e di accesso in parallelo ad allenamenti e gare",
    fr: "Programmes scolaires et d'accès en parallèle des entraînements et compétitions",
    es: "Programas académicos y de acceso en paralelo a entrenamientos y competiciones",
  },
  s2Lead: {
    ko: "국내외 대회와 전지훈련 일정이 유동적인 학생선수도 시간과 장소에 구애받지 않고 학업을 이어갈 수 있도록, 온라인 학습 시스템과 전담 학습 관리(주간 진도 점검·과제 피드백·화상 토론 평가)를 결합했습니다.",
    en: "So that student-athletes with fluid competition and training-camp schedules can keep studying regardless of time or place, we combine an online learning system with dedicated academic management — weekly progress checks, assignment feedback and video discussion assessments.",
    zh: "为让国内外赛事与集训日程多变的学生选手也能不受时间与地点限制地持续学业，我们将在线学习系统与专属学业管理（每周进度检查·作业反馈·视频讨论评估）相结合。",
    ja: "国内外の大会や合宿の日程が流動的な学生選手でも、時間や場所に縛られずに学業を続けられるよう、オンライン学習システムと専任の学業管理(週間進度チェック・課題フィードバック・ビデオ討論評価)を組み合わせました。",
    it: "Perché anche gli studenti-atleti con calendari di gara e ritiri variabili possano continuare a studiare indipendentemente da tempo e luogo, abbiamo unito un sistema di apprendimento online a una gestione accademica dedicata: controlli settimanali dei progressi, feedback sui compiti e valutazioni di discussione in video.",
    fr: "Pour que même les étudiants-athlètes aux calendriers de compétition et de stage variables puissent continuer à étudier quel que soit le lieu ou le moment, nous avons combiné un système d'apprentissage en ligne et un suivi scolaire dédié : contrôles hebdomadaires des progrès, retours sur les devoirs et évaluations de discussion en visio.",
    es: "Para que incluso los estudiantes-atletas con calendarios de competición y concentraciones variables puedan seguir estudiando sin importar el tiempo ni el lugar, combinamos un sistema de aprendizaje en línea con una gestión académica dedicada: controles semanales de progreso, retroalimentación de tareas y evaluaciones de discusión por videoconferencia.",
  },
  s3Title: {
    ko: "GCM Academic Prep 진행 절차",
    en: "How GCM Academic Prep works",
    zh: "GCM Academic Prep 实施流程",
    ja: "GCM Academic Prep の進行手順",
    it: "Come funziona GCM Academic Prep",
    fr: "Comment se déroule GCM Academic Prep",
    es: "Cómo funciona GCM Academic Prep",
  },
  promiseTitle: {
    ko: "학부모님과 선수에게 드리는 GCM의 약속",
    en: "GCM's promise to parents and players",
    zh: "GCM 对家长与选手的承诺",
    ja: "保護者と選手へのGCMの約束",
    it: "La promessa di GCM a genitori e atleti",
    fr: "La promesse de GCM aux parents et aux joueurs",
    es: "La promesa de GCM a padres y jugadores",
  },
  ctaConsult: {
    ko: "상담 문의하기",
    en: "Request a consultation",
    zh: "咨询预约",
    ja: "相談を申し込む",
    it: "Richiedi una consulenza",
    fr: "Demander un conseil",
    es: "Solicitar asesoramiento",
  },
  ctaTrack: {
    ko: "글로벌 커리어 트랙",
    en: "Global Career Track",
    zh: "全球职业发展路径",
    ja: "グローバルキャリアトラック",
    it: "Global Career Track",
    fr: "Global Career Track",
    es: "Global Career Track",
  },
} satisfies Record<string, Bi>;

export async function AcademicPrep() {
  const locale = await getLocale();
  const t = (b: Bi) => pick(locale, b);

  return (
    <>
      {/* HERO */}
      <Section
        tone="court"
        bgImage="/img/academic-hero.webp"
        bgImageAlt={t({ ko: "코트 끝에서 떠오르는 지평선을 바라보는 선수", en: "A player gazing toward the sunrise horizon from the edge of the court" })}
      >
        <div className="max-w-4xl">
          <span className="mb-5 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90">
            {t(HERO_BADGE)}
          </span>
          <SectionHeading onCourt eyebrow="GCM Academic Prep" title={t(HERO_TITLE)} lead={t(HERO_LEAD)} wideLead />
        </div>
      </Section>

      {/* INTRO */}
      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div className="space-y-5">
            {INTRO.map((p, i) => (
              <p key={i} className="break-keep text-base leading-loose text-ink/85">
                {t(p)}
              </p>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl border border-line shadow-sm">
            <Image
              src="/img/academic-intro.webp"
              alt={t({ ko: "멘토와 함께 학습 계획을 살펴보는 선수", en: "A player reviewing a study plan with a mentor" })}
              width={1600}
              height={1066}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      {/* 01 — 진단 & 영어 코칭 */}
      <Section>
        <SectionHeading eyebrow="01" title={t(UI.s1Title)} lead={t(UI.s1Lead)} wideLead />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {S1_ITEMS.map((it, i) => (
            <Reveal key={i} delay={i * 70} className="rounded-2xl border border-line bg-card/40 p-6">
              <h3 className="break-keep font-display text-lg font-bold text-court-bright">{t(it.title)}</h3>
              <p className="mt-3 break-keep text-sm leading-relaxed text-ink/85">{t(it.body)}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 02 — 학력·진학 과정 */}
      <Section tone="muted">
        <SectionHeading eyebrow="02 · US · UK · Canada · GED" title={t(UI.s2Title)} lead={t(UI.s2Lead)} wideLead />
        <div className="mt-12 space-y-8">
          {S2_PROGRAMS.map((p, i) => (
            <Reveal key={p.no} delay={i * 60} className="rounded-2xl border border-line bg-base/60 p-6 sm:p-8">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-sm font-semibold tabular-nums text-court">{p.no}</span>
                <h3 className="break-keep font-display text-xl font-bold">{t(p.title)}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {p.items.map((it, j) => (
                  <li key={j} className="flex gap-2.5 break-keep text-sm leading-relaxed text-ink/85">
                    <span className="mt-0.5 shrink-0 text-court">·</span>
                    <span>{t(it)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 03 — 진행 절차 */}
      <Section>
        <SectionHeading eyebrow="03 · Process" title={t(UI.s3Title)} />
        <div className="mt-12 space-y-8">
          {S3_STEPS.map((s, i) => (
            <Reveal key={i} delay={i * 60} className="border-t border-line pt-6">
              <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="break-keep font-display text-xl font-bold">{t(s.title)}</h3>
                </div>
                <p className="break-keep text-sm leading-relaxed text-muted">{t(s.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* GCM의 약속 */}
      <section className="relative scroll-mt-20 overflow-hidden py-16 text-white sm:py-24">
        <Image
          src="/img/pinky-promise.webp"
          alt={t({ ko: "코트 앞에서 새끼손가락을 걸고 약속하는 두 사람", en: "Two people linking pinky fingers in a promise by the court" })}
          fill
          sizes="100vw"
          className="pointer-events-none select-none object-cover object-center"
        />
        {/* 중앙 정렬 콘텐츠 가독성을 위한 어두운 오버레이 */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#180d08]/60" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/55"
        />
        <Container className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="break-keep font-display text-3xl font-bold sm:text-4xl">{t(UI.promiseTitle)}</h2>
            <div className="mt-6 space-y-5">
              {PROMISE.map((p, i) => (
                <p key={i} className="break-keep text-base leading-loose text-white/90">
                  {t(p)}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/contact" variant="lime">
                {t(UI.ctaConsult)}
              </Button>
              <Button href="/global-career-track" variant="outline-light">
                {t(UI.ctaTrack)}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
