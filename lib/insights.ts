import type { I18nText } from "@/lib/i18n-pick";

/**
 * Insights 자료 데이터 — 인덱스(카드)와 개별 상세페이지가 공유하는 단일 소스.
 * category/teaser/body 는 7개 언어 I18nText, org/title/href 는 고정값(고유명사·URL).
 * 자료가 늘어나면 이 배열에 항목만 추가하면 카드·상세·사이트맵이 자동 반영된다.
 */

export type InsightSource = {
  slug: string;
  category: I18nText;
  org: string;
  title: string;
  /** 카드에 보여줄 짧은 핵심 한 줄 */
  teaser: I18nText;
  /** 상세페이지 본문(단락은 \n\n 로 구분) */
  body: I18nText;
  href: string;
  /** 카드 썸네일 + 상세페이지 히어로에 쓰는 이미지 (public 경로) */
  image: string;
};

export const INSIGHT_SOURCES: InsightSource[] = [
  {
    slug: "wef-future-of-jobs-2025",
    category: {
      ko: "미래 역량",
      en: "Future Skills",
      zh: "未来能力",
      ja: "未来の力",
      it: "Competenze del futuro",
      fr: "Compétences d'avenir",
      es: "Competencias del futuro",
    },
    org: "World Economic Forum",
    title: "Future of Jobs Report 2027 — Skills Outlook",
    teaser: {
      ko: "세계 기업들이 꼽은 미래 핵심 역량과 테니스가 길러주는 역량의 접점.",
      en: "Where the core future skills employers name meet the capabilities tennis builds.",
      zh: "全球企业所列的未来核心能力，与网球所培养能力的交汇点。",
      ja: "世界の企業が挙げた未来の核心的な力と、テニスが育てる力の接点。",
      it: "Dove le competenze chiave del futuro indicate dalle aziende incontrano ciò che il tennis sviluppa.",
      fr: "Là où les compétences d'avenir citées par les entreprises rejoignent ce que développe le tennis.",
      es: "Donde las competencias clave del futuro que señalan las empresas se encuentran con lo que desarrolla el tenis.",
    },
    body: {
      ko: "세계경제포럼이 1,500여 개 기업을 조사해 2026년 12월 발표한 최신 보고서입니다. 2032년까지 전 세계에서 순증 약 8,900만 개의 일자리가 생기는 한편, 노동자 7명 중 1명가량은 전환의 파도에서 뒤처질 위험이 있다고 봅니다. 핵심은 2027–2032년 사이 노동자 핵심 역량의 약 40%가 의미 있게 갱신되어야 한다는 점입니다. 웹 개발·소프트웨어 테스트 같은 기술 직군마저 줄어드는 가운데, 이전 판에서 기업들이 핵심으로 꼽았던 분석적 사고, 회복탄력성과 유연성, 리더십, 창의적 사고 같은 '사람다운' 역량의 중요성은 오히려 커집니다.\n\nGCM이 이 자료를 인사이트로 보는 이유는, 지식의 양이 아니라 '변화에 적응하고 다시 배우는 힘'이 미래의 승부처임을 공식 전망이 말해 주기 때문입니다. 테니스 코트는 바로 그 힘을 매일 연습하는 곳입니다 — 한 포인트마다 상황을 읽어 판단하고, 실점 뒤 곧바로 회복해 다시 집중하며, 코치·파트너와 호흡을 맞추는 일. GCM은 이 패턴을 유소년기부터 훈련에 의식적으로 설계해, 특정 직업이 사라져도 흔들리지 않는 '적응하는 사람'으로 아이가 자라도록 돕습니다.",
      en: "The World Economic Forum's latest report, released in December 2026 from a survey of more than 1,500 employers. It projects about 89 million net new jobs worldwide by 2032, while roughly one in seven workers risks being left behind by the transition. The core point: around 40% of workers' core skills will need meaningful updating between 2027 and 2032. Even technical roles such as web developers and software testers are set to shrink, while the 'human' capabilities the prior edition named as central — analytical thinking, resilience and flexibility, leadership, creative thinking — only grow in importance.\n\nGCM treats this as an insight because the official outlook says the decisive edge of the future is not the volume of knowledge but the power to adapt to change and learn again. A tennis court is exactly where that power is rehearsed daily — reading each point and deciding, recovering and refocusing right after a lost point, syncing with a coach and partner. GCM designs these patterns into training from the junior years, so that even as particular jobs disappear a child grows into an 'adaptive person' who is not easily shaken.",
      zh: "这是世界经济论坛调查1,500多家企业后、于2026年12月发布的最新报告。报告预计，到2032年全球将净增约8,900万个工作岗位，而大约每七名劳动者中就有一人面临在这轮转型中被落下的风险。核心在于：2027至2032年间，劳动者约40%的核心技能需要得到实质性更新。在网页开发、软件测试等技术岗位也趋于减少的同时，上一版中企业列为核心的分析性思维、抗挫折力与灵活性、领导力、创造性思维等'属于人的'能力，其重要性反而上升。\n\nGCM 之所以将其视为洞察，是因为这份官方展望表明：未来的胜负手不在于知识的多少，而在于适应变化、重新学习的能力。而网球场正是每天磨练这种能力的地方——逐分判断、失分后立刻恢复并重新专注、与教练和伙伴协调配合。GCM 从幼年起就有意识地把这些融入训练，让孩子即便某些职业消失，也能成长为不易动摇的'会适应的人'。",
      ja: "世界経済フォーラムが1,500社以上の企業を調査し、2026年12月に発表した最新の報告書です。2032年までに世界で純増約8,900万人分の雇用が生まれる一方、労働者のおよそ7人に1人は転換の波に取り残されるおそれがあるとしています。核心は、2027〜2032年の間に労働者の中核的な力の約40%が意味ある形で更新される必要がある、という点です。ウェブ開発やソフトウェアテストのような技術職さえ縮小するなかで、前の版で企業が中核に挙げた分析的思考、回復力と柔軟性、リーダーシップ、創造的思考といった『人間らしい』力の重要性はむしろ高まります。\n\nGCMがこれをインサイトと捉えるのは、未来の勝負どころが知識の量ではなく『変化に適応し、学び直す力』であることを公式の見通しが語っているからです。テニスコートはまさにその力を毎日鍛える場です——1ポイントごとに状況を読んで判断し、失点後すぐに立て直して集中し、コーチやパートナーと呼吸を合わせる。GCMはこのパターンを幼少期から訓練に意識的に設計し、特定の職業が消えても揺らがない『適応する人』へと子どもが育つよう支えます。",
      it: "Il più recente rapporto del World Economic Forum, pubblicato a dicembre 2026 su un'indagine presso oltre 1.500 datori di lavoro. Prevede circa 89 milioni di nuovi posti di lavoro netti nel mondo entro il 2032, mentre circa un lavoratore su sette rischia di restare indietro nella transizione. Il punto centrale: tra il 2027 e il 2032 circa il 40% delle competenze fondamentali dei lavoratori dovrà essere aggiornato in modo significativo. Mentre persino ruoli tecnici come sviluppatori web e tester di software sono destinati a ridursi, le capacità 'umane' che l'edizione precedente indicava come centrali — pensiero analitico, resilienza e flessibilità, leadership, pensiero creativo — crescono anzi di importanza.\n\nGCM lo considera un insight perché la previsione ufficiale dice che il vantaggio decisivo del futuro non è la quantità di conoscenza, ma la capacità di adattarsi al cambiamento e di imparare di nuovo. Il campo da tennis è proprio il luogo in cui quella capacità si allena ogni giorno: leggere ogni punto e decidere, recuperare e ritrovare la concentrazione subito dopo un punto perso, sintonizzarsi con allenatore e compagno. GCM inserisce questi schemi nell'allenamento fin dagli anni giovanili, così che, anche quando certi lavori scompaiono, il bambino cresca come una 'persona adattabile' che non si lascia scuotere facilmente.",
      fr: "Le dernier rapport du Forum économique mondial, publié en décembre 2026 à partir d'une enquête auprès de plus de 1 500 employeurs. Il prévoit environ 89 millions d'emplois nets supplémentaires dans le monde d'ici 2032, tandis qu'environ un travailleur sur sept risque d'être laissé de côté par la transition. L'essentiel : entre 2027 et 2032, près de 40 % des compétences fondamentales des travailleurs devront être actualisées de manière significative. Alors que même des métiers techniques comme développeur web et testeur de logiciels sont appelés à décliner, les capacités « humaines » que l'édition précédente citait comme centrales — pensée analytique, résilience et flexibilité, leadership, pensée créative — gagnent au contraire en importance.\n\nGCM y voit un insight parce que la prévision officielle affirme que l'avantage décisif de l'avenir n'est pas le volume de savoir, mais la capacité à s'adapter au changement et à réapprendre. Le court de tennis est précisément le lieu où cette capacité s'exerce chaque jour : lire chaque point et décider, se rétablir et se reconcentrer juste après un point perdu, se synchroniser avec l'entraîneur et le partenaire. GCM intègre ces schémas à l'entraînement dès le plus jeune âge, afin que, même lorsque certains métiers disparaissent, l'enfant grandisse en une « personne adaptable » que rien n'ébranle facilement.",
      es: "El informe más reciente del Foro Económico Mundial, publicado en diciembre de 2026 a partir de una encuesta a más de 1.500 empleadores. Prevé unos 89 millones de nuevos empleos netos en el mundo para 2032, mientras que alrededor de uno de cada siete trabajadores corre el riesgo de quedarse atrás en la transición. La clave: entre 2027 y 2032, cerca del 40% de las competencias fundamentales de los trabajadores tendrá que actualizarse de forma significativa. Mientras incluso puestos técnicos como desarrollador web y tester de software tienden a reducirse, las capacidades 'humanas' que la edición anterior señalaba como centrales —pensamiento analítico, resiliencia y flexibilidad, liderazgo, pensamiento creativo— ganan, al contrario, en importancia.\n\nGCM lo considera un insight porque la previsión oficial dice que la ventaja decisiva del futuro no es la cantidad de conocimiento, sino la capacidad de adaptarse al cambio y de volver a aprender. La pista de tenis es justamente donde esa capacidad se entrena cada día: leer cada punto y decidir, recuperarse y volver a concentrarse justo después de un punto perdido, sincronizarse con el entrenador y la pareja. GCM integra estos patrones en el entrenamiento desde los años infantiles, para que, aun cuando ciertos trabajos desaparezcan, el niño crezca como una 'persona adaptable' a la que nada hace tambalear con facilidad.",
    },
    href: "https://www.weforum.org/publications/the-future-of-jobs-report-2027/3-skills-outlook",
    image: "/img/insights/wef-future-of-jobs-2025-v2.webp",
  },
  {
    slug: "ncaa-gallup-outcomes",
    category: {
      ko: "학생선수 성과",
      en: "Post-College Outcomes",
      zh: "学生选手成果",
      ja: "学生選手の成果",
      it: "Risultati degli studenti-atleti",
      fr: "Résultats des étudiants-athlètes",
      es: "Logros de los estudiantes-atletas",
    },
    org: "NCAA × Gallup",
    title: "Undergraduate Experiences and Post-College Outcomes (2020)",
    teaser: {
      ko: "학생선수 경험이 졸업 이후의 성과로 이어진다는 대규모 비교 연구.",
      en: "A large comparative study showing student-athlete experience carries into post-graduation outcomes.",
      zh: "一项大规模比较研究，显示学生选手经历延续至毕业后的成果。",
      ja: "学生選手の経験が卒業後の成果へとつながることを示す大規模比較研究。",
      it: "Un ampio studio comparativo che mostra come l'esperienza da studente-atleta prosegua nei risultati dopo la laurea.",
      fr: "Une vaste étude comparative montrant que l'expérience d'étudiant-athlète se prolonge dans les résultats après les études.",
      es: "Un amplio estudio comparativo que muestra que la experiencia de estudiante-atleta se prolonga en los logros tras la graduación.",
    },
    body: {
      ko: "전직 NCAA 학생선수 약 4,889명과 비선수 약 69,000명을 비교한 연구입니다. 학생선수는 대학원 이상 학위 취득(39% vs 32%)과 졸업 시 좋은 일자리 확보(33% vs 30%)에서 더 높게 나타났고, 목적의식·사회적 관계·공동체 및 신체적 웰빙에서도 더 나은 결과를 보였습니다. 스포츠 경험이 졸업 이후의 삶으로 이어질 수 있음을 보여주는 자료입니다.\n\n이 자료가 인사이트인 이유는, 스포츠의 차이가 '졸업장'이 아니라 '졸업 이후의 삶'에서 나타난다는 점을 수치로 보여주기 때문입니다. 목적의식·관계·회복력은 성적표에 적히지 않지만 10년 뒤의 삶을 가르는 자산입니다. GCM이 대회 성적을 넘어 멘토링과 선수 커뮤니티, 졸업 이후까지 이어지는 진로 설계를 교육의 축으로 두는 이유가 여기 있습니다 — 눈앞의 결과가 아니라 아이의 긴 인생을 기준으로 삼기 때문입니다.",
      en: "A study comparing about 4,889 former NCAA student-athletes with roughly 69,000 non-athletes. Student-athletes were higher in attaining a graduate degree (39% vs 32%) and in having a good job lined up at graduation (33% vs 30%), and showed better outcomes in purpose, social ties, and community and physical well-being. It is evidence that sport experience can carry into life after graduation.\n\nThis is an insight because it puts numbers to the idea that sport makes its difference not in the diploma but in the life that follows it. Purpose, relationships and resilience never appear on a results sheet, yet they are the assets that shape life a decade later. That is why GCM builds mentoring, an athlete community, and career design that reaches past graduation into the core of its education — measuring success against a child's long life rather than the result in front of them.",
      zh: "这是一项将约 4,889 名前 NCAA 学生选手与约 69,000 名非选手进行比较的研究。学生选手在取得研究生及以上学位（39% vs 32%）以及毕业时获得好工作（33% vs 30%）方面更高，在目的意识、社会关系、团体及身体健康方面也呈现出更好的结果。这份资料显示出体育经历能够延续至毕业之后的人生。\n\n这份资料之所以成为洞察，是因为它用数据说明：体育的差别不在于那张文凭，而在于毕业之后的人生。目的感、人际关系与复原力不会写在成绩单上，却是决定十年后生活的资产。这正是 GCM 把超越比赛成绩的导师制、选手社群，以及延伸至毕业之后的生涯设计，置于教育核心的原因——因为它以孩子漫长的一生为标准，而非眼前的结果。",
      ja: "元NCAA学生選手約4,889名と、非選手約69,000名を比較した研究です。学生選手は大学院以上の学位取得（39% vs 32%）と、卒業時に良い仕事を確保すること（33% vs 30%）でより高く表れ、目的意識・社会的なつながり・共同体および身体的なウェルビーイングでもより良い結果を示しました。スポーツの経験が卒業後の人生へとつながりうることを示す資料です。\n\nこの資料がインサイトである理由は、スポーツの差が『卒業証書』ではなく『卒業後の人生』に現れることを数字で示しているからです。目的意識・人間関係・回復力は成績表には書かれませんが、10年後の人生を分ける資産です。GCMが大会成績を超えたメンタリングや選手コミュニティ、卒業後まで続く進路設計を教育の軸に据えるのは、まさにここに理由があります——目先の結果ではなく、子どもの長い人生を基準にしているからです。",
      it: "Uno studio che ha confrontato circa 4.889 ex studenti-atleti NCAA con circa 69.000 non atleti. Gli studenti-atleti risultavano più alti nel conseguimento di un titolo post-laurea (39% vs 32%) e nell'avere un buon lavoro assicurato alla laurea (33% vs 30%), e mostravano risultati migliori in senso di scopo, relazioni sociali, comunità e benessere fisico. È un documento che mostra come l'esperienza sportiva possa proseguire nella vita dopo la laurea.\n\nÈ un insight perché mette in cifre l'idea che lo sport faccia la differenza non nel diploma, ma nella vita che viene dopo. Senso di scopo, relazioni e resilienza non compaiono su un referto, eppure sono i beni che danno forma alla vita dieci anni più tardi. È per questo che GCM pone al centro della propria educazione il mentoring, una comunità di atleti e una progettazione del percorso che arriva oltre la laurea, misurando il successo sulla lunga vita di un bambino e non sul risultato davanti a sé.",
      fr: "Une étude comparant environ 4 889 anciens étudiants-athlètes de la NCAA à environ 69 000 non-athlètes. Les étudiants-athlètes se situaient plus haut pour l'obtention d'un diplôme de troisième cycle (39% vs 32%) et pour le fait d'avoir un bon emploi assuré à la fin des études (33% vs 30%), et présentaient de meilleurs résultats en matière de sens du but, de relations sociales, de communauté et de bien-être physique. Ce document montre que l'expérience sportive peut se prolonger dans la vie après les études.\n\nC'est un insight parce qu'il chiffre l'idée que le sport fait sa différence non dans le diplôme, mais dans la vie qui suit. Le sens du but, les relations et la résilience ne figurent sur aucune feuille de résultats, et pourtant ce sont les atouts qui façonnent la vie dix ans plus tard. C'est pourquoi GCM place au cœur de son éducation le mentorat, une communauté d'athlètes et une conception du parcours qui va au-delà des études, en mesurant la réussite à l'aune de la longue vie d'un enfant et non du résultat du moment.",
      es: "Un estudio que comparó a unos 4.889 exestudiantes-atletas de la NCAA con unos 69.000 no atletas. Los estudiantes-atletas resultaban más altos en la obtención de un título de posgrado (39% vs 32%) y en tener un buen empleo asegurado al graduarse (33% vs 30%), y mostraban mejores resultados en sentido de propósito, relaciones sociales, comunidad y bienestar físico. Es un documento que muestra que la experiencia deportiva puede prolongarse en la vida tras la graduación.\n\nEs un insight porque pone cifras a la idea de que el deporte marca su diferencia no en el diploma, sino en la vida posterior. El propósito, las relaciones y la resiliencia no aparecen en ninguna hoja de resultados y, sin embargo, son los activos que dan forma a la vida una década después. Por eso GCM pone en el centro de su educación la mentoría, una comunidad de atletas y un diseño de trayectoria que llega más allá de la graduación, midiendo el éxito según la larga vida de un niño y no según el resultado que tiene delante.",
    },
    href: "https://ncaaorg.s3.amazonaws.com/research/other/2020/2020RES_GallupNCAAOutcomes.pdf",
    image: "/img/insights/ncaa-gallup-outcomes-v2.webp",
  },
  {
    slug: "ncaa-career-readiness-2025",
    category: {
      ko: "진로 준비도",
      en: "Career Readiness",
      zh: "进路准备度",
      ja: "進路への準備度",
      it: "Preparazione alla carriera",
      fr: "Préparation à la carrière",
      es: "Preparación para la carrera profesional",
    },
    org: "NCAA",
    title: "Student-Athlete Career Readiness (2026 GOALS & SNAP)",
    teaser: {
      ko: "2만 명 이상이 답한, 스포츠가 길러준 책임감·리더십·적응력.",
      en: "More than 20,000 athletes on the responsibility, leadership, and adaptability that sport built.",
      zh: "两万多名选手的回答：体育所培养的责任感、领导力与适应力。",
      ja: "2万人以上が語る、スポーツが育てた責任感・リーダーシップ・適応力。",
      it: "Oltre 20,000 atleti raccontano il senso di responsabilità, la leadership e l'adattabilità costruiti dallo sport.",
      fr: "Plus de 20,000 athlètes évoquent le sens des responsabilités, le leadership et l'adaptabilité forgés par le sport.",
      es: "Más de 20,000 atletas hablan del sentido de responsabilidad, el liderazgo y la adaptabilidad que forjó el deporte.",
    },
    body: {
      ko: "NCAA가 2026년에 발표한 최신 자료로, GOALS 조사(5판, 493개교·2만여 명)와 Division I 중심의 SNAP 조사(158개교·5,600여 명)를 함께 담고 있습니다. GOALS 응답자의 90% 이상이 스포츠 참여가 근면성·책임감·팀워크에 긍정적이거나 매우 긍정적인 영향을 미쳤다고 답했고, 80% 이상이 목표 설정·리더십·시간 관리·적응력·압박 속 수행 능력을 스포츠로 길렀다고 답했습니다. SNAP에서는 참가자의 약 2/3가 진로 전망을 긍정적으로 봤지만, 상급생의 약 20%는 학교의 커리어 서비스를 한 번도 이용하지 않았습니다.\n\nGCM이 주목하는 지점은 두 가지입니다. 선수 본인들이 '스포츠가 나의 책임감·리더십·적응력을 키웠다'고 스스로 답했다는 사실, 그리고 '좋은 자질이 저절로 커리어로 이어지지는 않는다 — 준비하고 도움을 실제로 쓴 사람에게 열린다'는 메시지입니다. 그래서 GCM은 목표 설정·시간 관리·압박 속 수행을 훈련 안에 의도적으로 녹이는 동시에, 그 자질이 진학·진로라는 실제 기회로 연결되도록 컨설팅까지 설계합니다 — 자라난 역량이 성적표에서 멈추지 않도록.",
      en: "The NCAA's latest findings, released in 2026, combining the GOALS study (5th edition, 493 schools, more than 20,000 athletes) with the Division-I-focused SNAP study (158 schools, more than 5,600 athletes). Over 90% of GOALS respondents said sport had a positive or very positive effect on diligence, responsibility and teamwork, and over 80% said they had built goal-setting, leadership, time management, adaptability and the ability to perform under pressure through sport. In SNAP, about two-thirds felt positive about their career prospects — yet nearly 20% of juniors and above had never used their school's career services.\n\nWhat draws GCM's attention is twofold: that athletes themselves credit sport with building their responsibility, leadership and adaptability — and that good qualities do not turn into a career on their own; they open up for those who prepare and actually use the help available. So GCM deliberately folds goal-setting, time management and performing under pressure into training, and then designs the consulting that connects those qualities to real admissions and career opportunities — so the capacities a child grows do not stop at a results sheet.",
      zh: "这是NCAA于2026年发布的最新资料，汇集了GOALS调查（第5版，493所院校、两万多名选手）与以Division I为主的SNAP调查（158所院校、5,600多名选手）。GOALS受访者中，90%以上表示体育对勤勉、责任感与团队协作有积极或非常积极的影响，80%以上表示通过体育培养了目标设定、领导力、时间管理、适应力以及在压力下的表现能力。在SNAP中，约三分之二的人对自己的职业前景持积极态度，但高年级学生中近20%从未使用过学校的职业服务。\n\nGCM关注两点：一是选手本人把责任感、领导力与适应力归功于体育；二是优秀的素质并不会自动转化为职业——它只向那些做好准备、真正利用了可用资源的人敞开。因此GCM在有意把目标设定、时间管理与压力下的表现融入训练的同时，还设计相应的咨询，把这些素质连接到升学与职业的真实机会上——让孩子成长出的能力不止步于一张成绩单。",
      ja: "NCAAが2026年に発表した最新の資料で、GOALS調査（第5版、493校・2万人超）と、Division I中心のSNAP調査（158校・5,600人超）をあわせて収めています。GOALSの回答者の90%以上が、スポーツが勤勉さ・責任感・チームワークに肯定的またはとても肯定的な影響を与えたと答え、80%以上が目標設定・リーダーシップ・時間管理・適応力・プレッシャー下での遂行能力をスポーツで培ったと答えました。SNAPでは約3分の2が進路の見通しを前向きに捉えた一方、上級生の約20%は学校のキャリアサービスを一度も利用していませんでした。\n\nGCMが注目するのは二点です。選手自身が責任感・リーダーシップ・適応力をスポーツのおかげだと語っていること、そして『良い資質がひとりでにキャリアにつながるわけではない——準備し、使える支援を実際に使った人に開かれる』ということ。だからGCMは目標設定・時間管理・プレッシャー下での遂行を訓練に意図的に織り込むと同時に、その資質が進学・進路という実際の機会につながるようコンサルティングまで設計します——育った力が成績表で止まらないように。",
      it: "I dati più recenti della NCAA, pubblicati nel 2026, che uniscono lo studio GOALS (5ª edizione, 493 scuole, oltre 20.000 atleti) allo studio SNAP incentrato sulla Division I (158 scuole, oltre 5.600 atleti). Oltre il 90% dei partecipanti a GOALS ha detto che lo sport ha avuto un effetto positivo o molto positivo su diligenza, responsabilità e lavoro di squadra, e oltre l'80% ha dichiarato di aver sviluppato con lo sport la definizione degli obiettivi, la leadership, la gestione del tempo, l'adattabilità e la capacità di rendere sotto pressione. In SNAP, circa due terzi guardavano con ottimismo alle proprie prospettive di carriera, ma quasi il 20% degli studenti più avanzati non aveva mai usato i servizi di orientamento professionale della scuola.\n\nCiò che colpisce GCM è duplice: che siano gli atleti stessi ad attribuire allo sport la propria responsabilità, leadership e adattabilità — e che le buone qualità non si trasformino da sole in una carriera: si aprono per chi si prepara e usa davvero l'aiuto disponibile. Perciò GCM inserisce deliberatamente nell'allenamento la definizione degli obiettivi, la gestione del tempo e il rendere sotto pressione, e poi progetta la consulenza che collega quelle qualità a reali opportunità di ammissione e di carriera, così che le capacità che il bambino sviluppa non si fermino a un referto.",
      fr: "Les données les plus récentes de la NCAA, publiées en 2026, qui réunissent l'étude GOALS (5e édition, 493 établissements, plus de 20 000 athlètes) et l'étude SNAP centrée sur la Division I (158 établissements, plus de 5 600 athlètes). Plus de 90 % des participants à GOALS ont déclaré que le sport avait eu un effet positif ou très positif sur l'assiduité, le sens des responsabilités et le travail d'équipe, et plus de 80 % ont dit avoir développé par le sport la définition d'objectifs, le leadership, la gestion du temps, l'adaptabilité et la capacité à être performant sous pression. Dans SNAP, environ deux tiers voyaient leurs perspectives de carrière avec optimisme, mais près de 20 % des étudiants avancés n'avaient jamais utilisé les services d'orientation de leur établissement.\n\nCe qui retient l'attention de GCM est double : que les athlètes eux-mêmes attribuent au sport leur sens des responsabilités, leur leadership et leur adaptabilité — et que de bonnes qualités ne se transforment pas d'elles-mêmes en carrière : elles s'ouvrent à ceux qui se préparent et utilisent vraiment l'aide disponible. C'est pourquoi GCM intègre délibérément à l'entraînement la définition d'objectifs, la gestion du temps et la performance sous pression, puis conçoit l'accompagnement qui relie ces qualités à de réelles opportunités d'admission et de carrière — pour que les capacités développées par l'enfant ne s'arrêtent pas à une feuille de résultats.",
      es: "Los datos más recientes de la NCAA, publicados en 2026, que reúnen el estudio GOALS (5.ª edición, 493 centros, más de 20.000 atletas) y el estudio SNAP centrado en la Division I (158 centros, más de 5.600 atletas). Más del 90% de los participantes en GOALS dijo que el deporte tuvo un efecto positivo o muy positivo en la diligencia, la responsabilidad y el trabajo en equipo, y más del 80% afirmó haber desarrollado con el deporte el establecimiento de objetivos, el liderazgo, la gestión del tiempo, la adaptabilidad y la capacidad de rendir bajo presión. En SNAP, cerca de dos tercios veían con optimismo sus perspectivas profesionales, pero casi el 20% de los estudiantes avanzados nunca había usado los servicios de orientación profesional de su centro.\n\nLo que llama la atención de GCM es doble: que sean los propios atletas quienes atribuyen al deporte su responsabilidad, liderazgo y adaptabilidad — y que las buenas cualidades no se convierten por sí solas en una carrera: se abren para quienes se preparan y usan de verdad la ayuda disponible. Por eso GCM integra deliberadamente en el entrenamiento el establecimiento de objetivos, la gestión del tiempo y el rendir bajo presión, y luego diseña la asesoría que conecta esas cualidades con oportunidades reales de admisión y carrera, para que las capacidades que el niño desarrolla no se detengan en una hoja de resultados.",
    },
    href: "https://www.ncaa.org/news/2026/6/4/media-center-student-athletes-report-strong-confidence-in-career-readiness-future-opportunities.aspx",
    image: "/img/insights/ncaa-career-readiness-2025-v2.webp",
  },
  {
    slug: "utr-rating",
    category: {
      ko: "실력 평가",
      en: "Skill Rating",
      zh: "实力评估",
      ja: "実力評価",
      it: "Valutazione del livello",
      fr: "Évaluation du niveau",
      es: "Evaluación del nivel",
    },
    org: "UTR Sports",
    title: "How UTR Rating Works",
    teaser: {
      ko: "UTR 평가의 원리와 '상위 선수와 겨루면 오른다'는 오해 바로잡기.",
      en: "How UTR works, and correcting the myth that merely facing stronger players raises it.",
      zh: "UTR 评估的原理，以及纠正“与更强选手对战就会上升”的误解。",
      ja: "UTR評価の仕組みと、「上位の選手と対戦すれば上がる」という誤解の訂正。",
      it: "Come funziona davvero l'UTR e perché affrontare avversari più forti non basta a farlo salire.",
      fr: "Comment fonctionne réellement l'UTR et pourquoi affronter de meilleurs joueurs ne suffit pas à le faire monter.",
      es: "Cómo funciona realmente el UTR y por qué enfrentarse a jugadores mejores no basta para subirlo.",
    },
    body: {
      ko: "UTR(Universal Tennis Rating)은 전 세계 선수의 실력을 하나의 지표로 비교하는 국제 평가 시스템입니다. 상대와의 UTR 차이, 획득한 게임 비율, 경기 형식, 상대의 평가 신뢰도, 시간 경과에 따른 가중치를 종합해 최근 약 30경기(최근 12개월)를 반영합니다. 흔한 오해와 달리, 단순히 상위 선수와 겨룬다고 UTR이 자동으로 오르지는 않습니다. 예상보다 좋은 경기 성과를 내면 승패와 관계없이 평가가 오를 수 있습니다. 또한 UTR이 미국 대학 입학·장학의 유일한 기준인 것도 아닙니다.\n\n이 자료가 인사이트인 이유는, '상위 선수와 많이 붙으면 실력이 오른다'는 흔한 오해를 바로잡아 주기 때문입니다. UTR은 승패가 아니라 '기대 대비 실제 수행'을 보기에, 중요한 것은 상대가 누구냐가 아니라 매 경기에서 자기 기량을 끌어내는 일입니다. 그래서 GCM은 상대 고르기나 성적표의 숫자 올리기가 아니라, 경기 속 실제 수행과 발전 과정을 데이터로 읽어 훈련과 진학 컨설팅에 반영합니다 — 숫자를 좇는 대신, 그 숫자를 만든 실력을 키우기 위해서입니다.",
      en: "UTR (Universal Tennis Rating) is an international rating system that compares players worldwide on a single scale. It weighs the UTR gap with the opponent, the percentage of games won, the match format, the reliability of the opponent's rating, and time decay, reflecting roughly the last 30 matches (within the past 12 months). Contrary to a common misconception, simply playing higher-rated opponents does not automatically raise your UTR; performing better than expected can raise your rating regardless of win or loss. UTR is also not the sole criterion for U.S. college admission or scholarships.\n\nThis is an insight because it corrects a common myth — that merely playing stronger opponents raises your level. UTR reads not the win or loss but your performance against expectation, so what matters is not who the opponent is but drawing out your own game in every match. So GCM does not chase opponents or try to inflate a number on a sheet; it reads real in-match performance and the arc of improvement as data and feeds that into training and admissions consulting — building the ability behind the number instead of chasing the number itself.",
      zh: "UTR（Universal Tennis Rating）是以单一指标比较全世界选手实力的国际评估系统。它综合与对手的 UTR 差距、所赢得的局数比例、比赛形式、对手评分的可信度以及随时间推移的权重，反映最近约 30 场比赛（最近 12 个月）。与常见的误解不同，单纯与排名更高的选手对战并不会使 UTR 自动上升。若打出超出预期的比赛表现，无论胜负，评分都可能上升。此外，UTR 也并非美国大学入学与奖学金的唯一标准。\n\n这份资料之所以成为洞察，是因为它纠正了一个常见误解——以为只要多和更强的选手对战，水平就会提升。UTR 看的不是胜负，而是'相对于预期的实际表现'，因此重要的不是对手是谁，而是在每场比赛中发挥出自己的水平。因此 GCM 不去挑对手、也不去堆高成绩单上的数字，而是把比赛中的真实表现与进步过程作为数据来解读，并反映到训练与升学咨询中——不是追逐数字，而是培养支撑那个数字的实力。",
      ja: "UTR（Universal Tennis Rating）は、世界中の選手の実力を一つの指標で比較する国際的な評価システムです。相手とのUTRの差、獲得したゲームの割合、試合形式、相手の評価の信頼度、時間の経過に応じた重み付けを総合し、直近の約30試合（直近12か月）を反映します。よくある誤解とは異なり、単に上位の選手と対戦するだけでUTRが自動的に上がるわけではありません。予想より良い試合成果を出せば、勝敗に関係なく評価が上がることがあります。また、UTRがアメリカの大学入学・奨学金の唯一の基準というわけでもありません。\n\nこの資料がインサイトである理由は、『上位の選手と多く対戦すれば実力が上がる』というよくある誤解を正してくれるからです。UTRは勝敗ではなく『期待に対する実際の出来』を見るため、大切なのは相手が誰かではなく、毎試合で自分の力を引き出すことです。だからGCMは相手選びや成績表の数字の底上げではなく、試合中の実際の遂行と成長の過程をデータとして読み、訓練と進学コンサルティングに反映します——数字を追うのではなく、その数字を生み出す実力を育てるためです。",
      it: "UTR (Universal Tennis Rating) è un sistema di valutazione internazionale che confronta i giocatori di tutto il mondo su un unico indice. Combina la differenza di UTR con l'avversario, la percentuale di game vinti, il formato dell'incontro, l'affidabilità della valutazione dell'avversario e un peso legato al passare del tempo, riflettendo all'incirca le ultime 30 partite (negli ultimi 12 mesi). Contrariamente a un'idea diffusa, affrontare semplicemente giocatori di livello superiore non fa salire automaticamente l'UTR. Se si ottiene una prestazione migliore del previsto, la valutazione può salire indipendentemente dalla vittoria o dalla sconfitta. Inoltre, l'UTR non è l'unico criterio per l'ammissione all'università o per le borse di studio negli Stati Uniti.\n\nÈ un insight perché corregge un'idea diffusa: che basti affrontare avversari più forti per alzare il proprio livello. L'UTR non legge la vittoria o la sconfitta, ma la prestazione rispetto alle attese; ciò che conta non è chi sia l'avversario, ma tirare fuori il proprio gioco in ogni partita. Perciò GCM non insegue gli avversari né cerca di gonfiare un numero su un referto: legge come dati la prestazione reale in campo e il percorso di crescita, e li porta nell'allenamento e nella consulenza per l'ammissione — costruendo l'abilità dietro il numero invece di inseguire il numero stesso.",
      fr: "L'UTR (Universal Tennis Rating) est un système d'évaluation international qui compare les joueurs du monde entier sur un indice unique. Il combine l'écart d'UTR avec l'adversaire, le pourcentage de jeux remportés, le format du match, la fiabilité de l'évaluation de l'adversaire et une pondération liée au temps écoulé, en reflétant environ les 30 derniers matchs (sur les 12 derniers mois). Contrairement à une idée reçue, affronter simplement des joueurs mieux classés ne fait pas monter automatiquement l'UTR. Une performance meilleure que prévu peut faire monter l'évaluation, indépendamment de la victoire ou de la défaite. En outre, l'UTR n'est pas le seul critère d'admission à l'université ou d'attribution de bourses aux États-Unis.\n\nC'est un insight parce qu'il corrige une idée reçue : qu'il suffirait d'affronter des adversaires plus forts pour élever son niveau. L'UTR ne lit pas la victoire ou la défaite, mais la performance par rapport aux attentes ; ce qui compte n'est pas qui est l'adversaire, mais faire sortir son propre jeu à chaque match. C'est pourquoi GCM ne court pas après les adversaires et ne cherche pas à gonfler un chiffre sur une feuille : il lit comme des données la performance réelle en match et la trajectoire de progrès, et les intègre à l'entraînement et à l'accompagnement vers l'université — en bâtissant l'aptitude derrière le chiffre plutôt qu'en courant après le chiffre lui-même.",
      es: "UTR (Universal Tennis Rating) es un sistema de evaluación internacional que compara a los jugadores de todo el mundo en un único índice. Combina la diferencia de UTR con el rival, el porcentaje de juegos ganados, el formato del partido, la fiabilidad de la valoración del rival y una ponderación según el paso del tiempo, reflejando aproximadamente los últimos 30 partidos (de los últimos 12 meses). Al contrario de lo que se cree comúnmente, enfrentarse simplemente a jugadores de nivel superior no hace subir el UTR de forma automática. Si se logra un rendimiento mejor de lo esperado, la valoración puede subir con independencia de la victoria o la derrota. Además, el UTR no es el único criterio para la admisión a la universidad ni para las becas en Estados Unidos.\n\nEs un insight porque corrige una idea extendida: que bastaría con enfrentarse a rivales más fuertes para subir de nivel. El UTR no lee la victoria o la derrota, sino el rendimiento respecto a lo esperado; lo que importa no es quién sea el rival, sino sacar el propio juego en cada partido. Por eso GCM no persigue rivales ni intenta inflar un número en una hoja: lee como datos el rendimiento real en el partido y la trayectoria de progreso, y los incorpora al entrenamiento y a la asesoría de admisión, construyendo la capacidad detrás del número en lugar de perseguir el número en sí.",
    },
    href: "https://www.utrsports.net/pages/how-utr-works",
    image: "/img/insights/utr-rating-v2.webp",
  },
  {
    slug: "ncaa-international-eligibility",
    category: {
      ko: "대학 자격",
      en: "Eligibility",
      zh: "大学资格",
      ja: "大学出場資格",
      it: "Idoneità universitaria",
      fr: "Éligibilité universitaire",
      es: "Elegibilidad universitaria",
    },
    org: "NCAA",
    title: "International Student-Athlete Eligibility",
    teaser: {
      ko: "미국 대학 진학은 실력만이 아니라 성적·영어·자격까지.",
      en: "U.S. college admission takes more than skill — grades, English, and eligibility too.",
      zh: "美国大学进学不只看实力，还需成绩、英语与资格。",
      ja: "アメリカの大学進学は実力だけでなく、成績・英語・資格まで。",
      it: "L'ammissione all'università statunitense non è solo questione di livello: contano voti, inglese e idoneità.",
      fr: "L'admission dans une université américaine ne tient pas qu'au niveau : notes, anglais et éligibilité comptent aussi.",
      es: "La admisión a la universidad estadounidense no es solo cuestión de nivel: también cuentan notas, inglés y elegibilidad.",
    },
    body: {
      ko: "국제 학생선수가 미국 대학 스포츠(Division I·II)에 참여하려면 NCAA Eligibility Center에 등록하고 학업·아마추어리즘 자격 심사를 통과해야 합니다. 고교 코어 과목 성적을 제출하고, 입학을 위해 공인 영어 성적도 갖춰야 하며, 아마추어리즘 심사에서는 상금 수령·프로 계약 등 아마추어 지위를 위협하는 이력이 없는지 확인합니다. 즉 경기력뿐 아니라 성적·영어·자격을 함께 준비해야 하고, 미국 대학 진학은 테니스 실력만으로 결정되지 않는다는 점을 보여줍니다.\n\n이 자료가 인사이트인 이유는, 해외 대학이라는 선택지가 '테니스만 잘하면 되는' 길이 아님을 공식 기준으로 분명히 하기 때문입니다. 성적·영어·자격 심사를 함께 준비해야 하고, 그 준비는 결국 어릴 때부터 쌓은 습관에서 갈립니다. GCM이 코트 안 훈련과 함께 영어·학업·국제 감각을 병행하는 것은, 아이의 미래 선택지를 실제로 열어 두기 위한 설계입니다.",
      en: "To compete in U.S. collegiate sport (Divisions I and II), international student-athletes must register with the NCAA Eligibility Center and clear both academic and amateurism certification. They submit core-course grades, need recognized English scores for admission, and in the amateurism review are checked for anything that threatens amateur status, such as prize money or a professional contract. In other words, beyond match performance a student must prepare grades, English, and eligibility together — admission to a U.S. university is not decided by tennis ability alone.\n\nThis is an insight because, in official terms, it makes clear that the option of a U.S. university is not a 'just be good at tennis' path. Grades, English, and eligibility certification must be prepared together, and that preparation ultimately turns on habits built from a young age. GCM pairs on-court training with English, academics, and a global outlook precisely to keep a child's future options genuinely open.",
      zh: "国际学生选手若要参加美国大学体育（Division I 与 II），必须在 NCAA Eligibility Center 注册，并通过学业与业余资格审查。需提交高中核心课程成绩、为入学准备公认的英语成绩，业余资格审查还会核查是否有领取奖金、签订职业合同等威胁业余身份的经历。也就是说，除竞技水平外，还需一并准备成绩、英语与资格——这说明美国大学进学并非仅凭网球实力就能决定。\n\n这份资料之所以成为洞察，是因为它以官方标准明确：海外大学这一选择并不是'只要网球打得好'的路。成绩、英语与资格审查都要一并准备，而这种准备最终取决于从小养成的习惯。GCM 之所以在场上训练之外同时并行英语、学业与国际视野，正是为了真正为孩子保留未来的选择。",
      ja: "国際学生選手がアメリカの大学スポーツ（Division I・II）に参加するには、NCAA Eligibility Centerに登録し、学業・アマチュアリズムの資格審査を通過しなければなりません。高校のコア科目の成績を提出し、入学のために公認の英語スコアも必要で、アマチュアリズム審査では賞金受領やプロ契約などアマチュア資格を脅かす履歴がないかを確認します。つまり競技力だけでなく、成績・英語・資格をあわせて準備する必要があり、アメリカの大学進学がテニスの実力だけで決まるわけではないことを示しています。\n\nこの資料がインサイトである理由は、海外の大学という選択肢が『テニスさえうまければよい』道ではないことを公式の基準で明確にしているからです。成績・英語・資格審査をあわせて準備する必要があり、その準備は結局、幼い頃から積み重ねた習慣で差がつきます。GCMがコート内の訓練とともに英語・学業・国際感覚を並行させるのは、子どもの将来の選択肢を実際に開いておくための設計です。",
      it: "Per competere nello sport universitario statunitense (Division I e II), gli studenti-atleti internazionali devono registrarsi presso l'NCAA Eligibility Center e superare la certificazione sia accademica sia di dilettantismo. Presentano i voti delle materie fondamentali, hanno bisogno di punteggi d'inglese riconosciuti per l'ammissione e, nella verifica sul dilettantismo, vengono controllati per tutto ciò che minaccia lo status di dilettante, come premi in denaro o un contratto professionistico. In altre parole, oltre al rendimento agonistico occorre preparare insieme voti, inglese e idoneità: l'ammissione a un'università statunitense non è decisa dalla sola abilità tennistica.\n\nÈ un insight perché, in termini ufficiali, chiarisce che l'opzione di un'università statunitense non è una strada del tipo «basta essere bravi a tennis». Voti, inglese e certificazione di idoneità vanno preparati insieme, e quella preparazione dipende in fondo dalle abitudini costruite fin da piccoli. GCM affianca all'allenamento in campo l'inglese, lo studio e una mentalità internazionale proprio per tenere davvero aperte le opzioni future del bambino.",
      fr: "Pour participer au sport universitaire américain (Division I et II), les étudiants-athlètes internationaux doivent s'inscrire auprès du NCAA Eligibility Center et passer la certification à la fois académique et d'amateurisme. Ils soumettent les notes des matières fondamentales, ont besoin de scores d'anglais reconnus pour l'admission et, lors de l'examen d'amateurisme, sont contrôlés pour tout ce qui menace le statut d'amateur, comme des gains en argent ou un contrat professionnel. Autrement dit, au-delà du niveau de jeu, il faut préparer ensemble les notes, l'anglais et l'éligibilité : l'admission dans une université américaine ne se décide pas sur le seul niveau de tennis.\n\nC'est un insight parce qu'il établit, en termes officiels, que l'option d'une université américaine n'est pas une voie du type « il suffit d'être bon au tennis ». Les notes, l'anglais et la certification d'éligibilité doivent se préparer ensemble, et cette préparation tient en définitive aux habitudes bâties dès le plus jeune âge. Si GCM associe à l'entraînement sur le court l'anglais, les études et une ouverture internationale, c'est précisément pour garder réellement ouvertes les options futures de l'enfant.",
      es: "Para participar en el deporte universitario estadounidense (Division I y II), los estudiantes-atletas internacionales deben registrarse en el NCAA Eligibility Center y superar la certificación tanto académica como de amateurismo. Presentan las notas de las asignaturas fundamentales, necesitan puntuaciones de inglés reconocidas para la admisión y, en la revisión de amateurismo, se comprueba todo lo que amenace el estatus de amateur, como premios en metálico o un contrato profesional. Es decir, además del rendimiento deportivo hay que preparar juntas las notas, el inglés y la elegibilidad: la admisión a una universidad estadounidense no se decide solo por el nivel de tenis.\n\nEs un insight porque, en términos oficiales, deja claro que la opción de una universidad estadounidense no es un camino de 'basta con jugar bien al tenis'. Las notas, el inglés y la certificación de elegibilidad deben prepararse juntas, y esa preparación depende en el fondo de los hábitos construidos desde pequeño. GCM combina el entrenamiento en pista con el inglés, los estudios y una mentalidad internacional precisamente para mantener realmente abiertas las opciones futuras del niño.",
    },
    href: "https://www.ncaa.org/eligibility-center/initial-eligibility-requirements/international-student-athletes/",
    image: "/img/insights/ncaa-international-eligibility-v2.webp",
  },
  {
    slug: "ncaa-scholarships",
    category: {
      ko: "장학",
      en: "Scholarships",
      zh: "奖学金",
      ja: "奨学金",
      it: "Borse di studio",
      fr: "Bourses d'études",
      es: "Becas",
    },
    org: "NCAA",
    title: "Scholarships and Financial Aid",
    teaser: {
      ko: "미국 대학 테니스 장학금의 구조와 2026-27 로스터 한도(테니스 남녀 각 10명).",
      en: "How U.S. college tennis scholarships work, and the 2026-27 roster limits (10 each for men and women).",
      zh: "美国大学网球奖学金的结构，以及 2026-27 赛季的名单上限（网球男女各 10 人）。",
      ja: "アメリカの大学テニス奨学金の仕組みと、2026-27シーズンのロスター上限（テニスは男女各10名）。",
      it: "Come funzionano le borse di studio nel tennis universitario statunitense e i limiti di roster 2026-27 (10 per uomini e donne).",
      fr: "Comment fonctionnent les bourses du tennis universitaire américain et les limites d'effectif 2026-27 (10 par sexe).",
      es: "Cómo funcionan las becas del tenis universitario estadounidense y los límites de plantilla 2026-27 (10 por sexo).",
    },
    body: {
      ko: "미국 대학 테니스는 교육비를 지원받는 통로가 될 수 있지만, 그 구조는 2025년 House 합의로 크게 바뀌었고 2026-27 시즌에도 이어집니다. 합의에 참여한 Division I 학교는 종목별 장학금 상한을 없애는 대신 '로스터 한도' 안에서 선수에게 자유롭게 지원합니다. 테니스는 남녀 각 로스터 10명이 상한이며, 이 틀에서는 워크온(비장학 선수)도 로스터 수에 포함됩니다. 다만 모든 학교가 참여한 것은 아니고, 미참여교는 기존 상한(남자 4.5 환산·여자 8 헤드카운트)을 유지하며 Division II·III에는 로스터 한도가 적용되지 않습니다.\n\n이 자료가 인사이트인 이유는, '테니스를 하면 장학금을 받는다'는 막연한 기대가 아니라 제도의 실제 구조와 한계를 정확히 보여주기 때문입니다. 로스터가 10명으로 좁아졌다는 건 한 자리를 둔 경쟁이 더 치열해졌다는 뜻이고, 그래서 UTR·성적·영어·자격을 몇 년에 걸쳐 함께 쌓은 학생이 유리합니다. GCM이 어릴 때부터 경기력과 학업·영어·진학 자격을 한 흐름으로 설계하는 이유가 여기 있습니다 — 제도가 바뀌어도 흔들리지 않도록 아이의 선택지를 미리 넓혀 두기 위해서입니다.",
      en: "U.S. college tennis can be a channel toward the cost of education, but its structure changed sharply with the 2025 House settlement and carries into 2026-27. Division I schools in the settlement drop per-sport scholarship caps and instead fund athletes freely within a 'roster limit' — for tennis, 10 players each for men and women — and in this framework walk-ons count against that roster too. Not every school opted in; those that didn't keep the old caps (4.5 equivalencies for men, 8 head-count for women), and Divisions II and III are not subject to roster limits.\n\nThis is an insight because it shows the real structure and limits rather than a vague hope that 'playing tennis earns a scholarship.' A roster narrowed to 10 means sharper competition for each seat, which favors a student who has built UTR, grades, English and eligibility together over several years. That is exactly why GCM designs play, academics, English and admissions eligibility as one flow from an early age — to widen a child's options in advance so they hold steady even as the rules change.",
      zh: "美国大学网球可以成为获得教育费用支持的通道，但其结构在2025年的House和解后发生了重大变化，并延续至2026-27赛季。参与和解的Division I院校取消了各项目的奖学金上限，转而在'名单（roster）上限'之内自由地向选手提供资助——网球的名单上限为男女各10人，在这一框架下，走读生（非奖学金选手）也计入名单人数。不过并非所有院校都已加入；未加入的院校维持原有上限（男子4.5个等额、女子8个计人头），而Division II、III不受名单上限约束。\n\n这份资料之所以成为洞察，是因为它展示的是制度的真实结构与界限，而不是'打网球就能拿奖学金'的模糊期待。名单收窄到10人，意味着每一个席位的竞争更激烈，因此几年间把UTR、成绩、英语与资格一并积累起来的学生更占优势。这正是GCM从小就把竞技、学业、英语与升学资格作为一条主线来设计的原因——为了在制度变化时仍不动摇，提前为孩子拓宽选择。",
      ja: "アメリカの大学テニスは教育費の支援を受ける通路になり得ますが、その仕組みは2025年のHouse合意で大きく変わり、2026-27シーズンにも続きます。合意に参加したDivision Iの大学は、種目別の奨学金上限を撤廃し、代わりに『ロスター（名簿）上限』の範囲内で選手に自由に支援します。テニスは男女それぞれロスター10名が上限で、この枠組みではウォークオン（非奨学生）もロスター数に含まれます。ただしすべての大学が参加したわけではなく、未参加校は従来の上限（男子4.5換算・女子8ヘッドカウント）を維持し、Division II・IIIにはロスター上限が適用されません。\n\nこの資料がインサイトである理由は、『テニスをすれば奨学金がもらえる』という漠然とした期待ではなく、制度の実際の構造と限界を正確に示すからです。ロスターが10名に狭まったということは、一つの席をめぐる競争が激しくなったということであり、だからこそUTR・成績・英語・資格を数年かけて一緒に積み上げた学生が有利になります。GCMが幼い頃から競技力と学業・英語・進学資格を一つの流れとして設計するのは、まさにここに理由があります——制度が変わっても揺らがないよう、子どもの選択肢をあらかじめ広げておくためです。",
      it: "Il tennis universitario statunitense può essere un canale verso il costo dell'istruzione, ma la sua struttura è cambiata nettamente con l'accordo House del 2025 e prosegue nel 2026-27. Le scuole di Division I aderenti eliminano i tetti di borse di studio per singolo sport e finanziano invece gli atleti liberamente entro un 'limite di roster': per il tennis, 10 giocatori ciascuno per uomini e donne, e in questo quadro anche i walk-on (atleti non borsisti) rientrano nel conteggio del roster. Non tutte le scuole hanno aderito; quelle che non l'hanno fatto mantengono i vecchi tetti (4,5 equivalenze per gli uomini, 8 a testa per le donne), e le Division II e III non sono soggette ai limiti di roster.\n\nÈ un insight perché mostra la struttura e i limiti reali, non la vaga speranza che 'giocare a tennis faccia ottenere una borsa di studio'. Un roster ridotto a 10 significa una competizione più aspra per ogni posto, il che favorisce lo studente che ha costruito insieme, in più anni, UTR, voti, inglese e idoneità. È proprio per questo che GCM progetta gioco, studio, inglese e idoneità all'ammissione come un unico percorso fin da piccoli: per ampliare in anticipo le opzioni del bambino, così che reggano anche quando le regole cambiano.",
      fr: "Le tennis universitaire américain peut être un canal vers le coût des études, mais sa structure a nettement changé avec l'accord House de 2025 et se poursuit en 2026-27. Les établissements de Division I ayant adhéré suppriment les plafonds de bourses par sport et financent désormais librement les athlètes dans la limite d'un « effectif » (roster) — pour le tennis, 10 joueurs chez les hommes comme chez les femmes — et, dans ce cadre, les walk-ons (athlètes non boursiers) comptent aussi dans cet effectif. Tous les établissements n'ont pas adhéré ; ceux qui ne l'ont pas fait conservent les anciens plafonds (4,5 équivalences pour les hommes, 8 en nombre de têtes pour les femmes), et les Division II et III ne sont pas soumises aux limites d'effectif.\n\nC'est un insight parce qu'il montre la structure et les limites réelles, et non le vague espoir que « jouer au tennis rapporte une bourse ». Un effectif réduit à 10 signifie une concurrence plus vive pour chaque place, ce qui favorise l'élève qui a bâti ensemble, sur plusieurs années, UTR, notes, anglais et éligibilité. C'est précisément pourquoi GCM conçoit le jeu, les études, l'anglais et l'éligibilité à l'admission comme un seul parcours dès le plus jeune âge : pour élargir à l'avance les options de l'enfant, afin qu'elles tiennent même quand les règles changent.",
      es: "El tenis universitario estadounidense puede ser una vía hacia el coste de los estudios, pero su estructura cambió notablemente con el acuerdo House de 2025 y continúa en 2026-27. Los centros de Division I que se adhirieron eliminan los topes de becas por deporte y, en su lugar, financian a los atletas libremente dentro de un 'límite de plantilla' (roster): en tenis, 10 jugadores tanto en hombres como en mujeres, y en este marco los walk-ons (atletas sin beca) también cuentan en esa plantilla. No todos los centros se adhirieron; los que no lo hicieron mantienen los topes antiguos (4,5 equivalencias para hombres, 8 por cabeza para mujeres), y las Division II y III no están sujetas a los límites de plantilla.\n\nEs un insight porque muestra la estructura y los límites reales, y no la vaga esperanza de que 'jugar al tenis da una beca'. Una plantilla reducida a 10 significa una competencia más dura por cada plaza, lo que favorece al estudiante que ha construido juntos, durante varios años, UTR, notas, inglés y elegibilidad. Por eso GCM diseña el juego, los estudios, el inglés y la elegibilidad para la admisión como un solo recorrido desde una edad temprana: para ampliar de antemano las opciones del niño, de modo que se sostengan aun cuando cambian las reglas.",
    },
    href: "https://www.ncaa.org/student-athletes/scholarships-and-financial-aid/",
    image: "/img/insights/ncaa-scholarships-v2.webp",
  },
  {
    slug: "youth-sports-mental-health-2026",
    category: {
      ko: "심신 건강",
      en: "Mind & Body",
      zh: "身心健康",
      ja: "心身の健康",
      it: "Mente e corpo",
      fr: "Corps et esprit",
      es: "Mente y cuerpo",
    },
    org: "Systematic Reviews (2026)",
    title: "Sport, Mental Health, and the Environment That Decides It",
    teaser: {
      ko: "운동이 마음 건강에 좋은 건 '무엇'이 아니라 '어떻게'에 달려 있다 (2026 리뷰).",
      en: "Whether sport helps mental health depends not on what you do but how (2026 review).",
      zh: "运动是否有益心理健康，不取决于'做什么'，而取决于'怎么做'（2026 综述）。",
      ja: "運動が心の健康に良いかは『何を』ではなく『どのように』で決まる（2026レビュー）。",
      it: "Che lo sport faccia bene alla mente dipende non da cosa fai, ma da come (revisione 2026).",
      fr: "Que le sport aide le mental dépend non de ce que l'on fait, mais du comment (revue 2026).",
      es: "Que el deporte ayude a la mente depende no de qué haces, sino de cómo (revisión 2026).",
    },
    body: {
      ko: "2026년 발표된 한 체계적 문헌고찰은 '스포츠를 통한 정신건강(Mental Health through Sport)' 모델을 갱신하며, 운동 참여가 더 높은 자존감·삶의 만족도, 더 낮은 우울·불안과 연결된다는 근거를 정리했습니다. 특히 혼자 하는 운동보다 팀·그룹 환경에서 효과가 더 뚜렷했습니다. 다만 이 효과는 '운동을 한다'는 사실만으로 자동으로 생기지 않습니다. 지도 방식, 분위기, 관계 같은 환경의 질에 따라 좌우되며, 과도한 압박·과훈련·부정적 지도 환경에서는 이로움이 사라지거나 오히려 해가 될 수 있습니다.\n\n이 자료가 인사이트인 이유는, 운동의 심리적 효과가 '무엇을 하느냐'보다 '어떻게 하느냐'에 달려 있음을 보여주기 때문입니다. 같은 테니스라도 아이가 어떤 환경에서 배우느냐가 결과를 가릅니다. GCM이 성적만이 아니라 멘토링·또래 공동체·훈련과 쉼의 균형을 함께 설계하는 것은, 테니스가 실제로 아이의 마음을 키우는 '그릇'이 되도록 하기 위해서입니다.",
      en: "A 2026 systematic review updating the 'Mental Health through Sport' conceptual model gathered the evidence that taking part in sport is associated with higher self-esteem and life satisfaction and with lower depression and anxiety. The effect was clearer in team and group settings than in solitary exercise. Yet the benefit does not arise automatically from the mere fact of 'playing sport.' It turns on the quality of the environment — coaching style, climate, relationships — and under heavy pressure, overtraining, or a negative coaching environment the benefit can vanish or even reverse.\n\nThis is an insight because it shows that sport's psychological payoff depends less on what you do than on how you do it. Even with the same tennis, the environment a child learns in decides the outcome. GCM designs not only results but mentoring, a peer community, and a balance of training and rest — so that tennis becomes the 'container' in which a child's mind actually grows.",
      zh: "2026 年发表的一篇系统综述更新了'通过运动促进心理健康（Mental Health through Sport）'模型，梳理了参与运动与更高的自尊、生活满意度以及更低的抑郁、焦虑相关联的证据。相比独自运动，团队与群体环境中的效果更为明显。但这种益处并不会仅因'在运动'这一事实自动产生。它取决于环境的质量——指导方式、氛围、人际关系——在过度压力、过度训练或负面指导环境下，益处可能消失，甚至适得其反。\n\n这份资料之所以成为洞察，是因为它表明：运动的心理益处，与其说取决于'做什么'，不如说取决于'怎么做'。即便同样是网球，孩子在怎样的环境中学习，决定了结果。GCM 之所以不只设计成绩，还一并设计导师制、同伴社群以及训练与休息的平衡，正是为了让网球真正成为滋养孩子内心的'容器'。",
      ja: "2026年に発表されたあるシステマティックレビューは、『スポーツを通じた心の健康（Mental Health through Sport）』モデルを更新し、運動への参加がより高い自尊心・生活満足度、より低い抑うつ・不安と結びつくという根拠を整理しました。とりわけ、一人で行う運動よりもチーム・グループ環境で効果がより明確でした。ただしこの効果は、『運動をしている』という事実だけで自動的に生まれるわけではありません。指導の仕方、雰囲気、人間関係といった環境の質に左右され、過度の圧力・過剰トレーニング・否定的な指導環境では、利点が消えたり、むしろ害になったりすることもあります。\n\nこの資料がインサイトである理由は、運動の心理的効果が『何をするか』よりも『どのようにするか』にかかっていることを示すからです。同じテニスでも、子どもがどんな環境で学ぶかが結果を分けます。GCMが成績だけでなくメンタリング・仲間のコミュニティ・訓練と休息のバランスをあわせて設計するのは、テニスが実際に子どもの心を育てる『器』になるようにするためです。",
      it: "Una revisione sistematica del 2026, che aggiorna il modello concettuale 'Mental Health through Sport', ha raccolto le prove secondo cui praticare sport è associato a maggiore autostima e soddisfazione di vita e a minori depressione e ansia. L'effetto era più netto negli ambienti di squadra e di gruppo che nell'esercizio solitario. Tuttavia il beneficio non nasce automaticamente dal semplice fatto di 'fare sport': dipende dalla qualità dell'ambiente — stile di allenamento, clima, relazioni — e sotto forte pressione, sovrallenamento o un ambiente di coaching negativo il beneficio può svanire o addirittura rovesciarsi.\n\nÈ un insight perché mostra che il guadagno psicologico dello sport dipende meno da ciò che si fa che da come lo si fa. Anche con lo stesso tennis, l'ambiente in cui un bambino impara decide l'esito. GCM progetta non solo i risultati, ma anche il mentoring, una comunità di pari e un equilibrio tra allenamento e riposo — perché il tennis diventi il 'contenitore' in cui la mente del bambino cresce davvero.",
      fr: "Une revue systématique de 2026, qui actualise le modèle conceptuel « Mental Health through Sport », a rassemblé les données montrant que la pratique du sport est associée à une estime de soi et une satisfaction de vie plus élevées et à une dépression et une anxiété plus faibles. L'effet était plus net dans les cadres d'équipe et de groupe que dans l'exercice solitaire. Pourtant le bénéfice ne découle pas automatiquement du simple fait de « faire du sport » : il dépend de la qualité de l'environnement — style d'entraînement, climat, relations — et sous une forte pression, un surentraînement ou un environnement d'encadrement négatif, le bénéfice peut disparaître, voire s'inverser.\n\nC'est un insight parce qu'il montre que le bénéfice psychologique du sport tient moins à ce que l'on fait qu'à la manière dont on le fait. Même avec le même tennis, l'environnement dans lequel un enfant apprend décide du résultat. Si GCM conçoit non seulement les résultats, mais aussi le mentorat, une communauté de pairs et un équilibre entre entraînement et repos, c'est pour que le tennis devienne le « contenant » dans lequel l'esprit de l'enfant grandit réellement.",
      es: "Una revisión sistemática de 2026 que actualiza el modelo conceptual 'Mental Health through Sport' reunió la evidencia de que practicar deporte se asocia con una mayor autoestima y satisfacción con la vida y con una menor depresión y ansiedad. El efecto fue más claro en entornos de equipo y de grupo que en el ejercicio en solitario. Sin embargo, el beneficio no surge de forma automática por el mero hecho de 'hacer deporte': depende de la calidad del entorno —estilo de entrenamiento, clima, relaciones— y, bajo una presión intensa, el sobreentrenamiento o un entorno de entrenamiento negativo, el beneficio puede desaparecer o incluso invertirse.\n\nEs un insight porque muestra que el beneficio psicológico del deporte depende menos de qué se hace que de cómo se hace. Incluso con el mismo tenis, el entorno en el que un niño aprende decide el resultado. GCM diseña no solo los resultados, sino también la mentoría, una comunidad de pares y un equilibrio entre entrenamiento y descanso, para que el tenis se convierta en el 'recipiente' en el que la mente del niño crece de verdad.",
    },
    href: "https://systematicreviewsjournal.biomedcentral.com/articles/10.1186/s13643-026-03104-1",
    image: "/img/insights/youth-sports-mental-health-2026-v2.webp",
  },
];

export const INSIGHT_SLUGS: string[] = INSIGHT_SOURCES.map((s) => s.slug);

export function findInsight(slug: string): InsightSource | undefined {
  return INSIGHT_SOURCES.find((s) => s.slug === slug);
}
