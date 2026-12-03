import { Section, SectionHeading } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/**
 * Insights — 미래 인재상/학생선수 성과/실력 평가/미국 대학 진학에 관한
 * 신뢰할 수 있는 기관(WEF·NCAA·UTR)의 자료를 GCM 관점에서 정리한 근거 페이지.
 * 본문에 요약을 담고, 페이지 하단에 원문 링크를 모아 둔다.
 * 한국어/영어 우선 작성 — 나머지 로케일은 pick() 폴백(en) 후 번역으로 채운다.
 */

type Source = {
  category: string;
  org: string;
  title: string;
  summary: string;
  href: string;
};

export async function Insights() {
  const locale = await getLocale();

  const INTRO: string[] = [
    pick(locale, {
      ko: "GCM은 감성적인 메시지를 넘어, 객관적인 자료와 실제 진로 경로에 근거해 테니스 교육의 가치를 이야기하고자 합니다. 아래는 미래 인재상, 학생선수의 성장, 테니스 실력 평가, 그리고 미국 대학 진학과 관련해 신뢰할 수 있는 기관들이 발표한 자료를 GCM의 관점에서 정리한 것입니다.",
      en: "Beyond an emotional message, GCM wants to speak about the value of tennis education grounded in objective data and real career paths. Below is a GCM-perspective summary of materials published by trusted institutions on the future profile of talent, the growth of student-athletes, how tennis skill is measured, and admission to U.S. universities.",
      zh: "GCM 希望超越感性的讯息，基于客观的资料与真实的进路，来讲述网球教育的价值。以下是 GCM 从自身视角，对可信机构就未来人才形象、学生选手的成长、网球实力评估以及美国大学进学所发布资料的梳理。",
      ja: "GCMは感性的なメッセージを超えて、客観的な資料と実際の進路に基づき、テニス教育の価値を語りたいと考えています。以下は、未来の人材像、学生選手の成長、テニスの実力評価、そしてアメリカの大学進学に関して、信頼できる機関が発表した資料をGCMの視点で整理したものです。",
      it: "Al di là di un messaggio emotivo, GCM vuole parlare del valore dell'educazione tennistica basandosi su dati oggettivi e su percorsi professionali reali. Di seguito una sintesi, dal punto di vista di GCM, dei materiali pubblicati da istituzioni affidabili sul profilo del talento del futuro, sulla crescita degli studenti-atleti, su come si valuta l'abilità tennistica e sull'ammissione alle università statunitensi.",
      fr: "Au-delà d'un message émotionnel, GCM souhaite parler de la valeur de l'éducation par le tennis en s'appuyant sur des données objectives et des parcours professionnels réels. Vous trouverez ci-dessous une synthèse, du point de vue de GCM, des documents publiés par des institutions fiables sur le profil des talents de demain, la croissance des étudiants-athlètes, l'évaluation du niveau tennistique et l'admission dans les universités américaines.",
      es: "Más allá de un mensaje emocional, GCM quiere hablar del valor de la educación a través del tenis basándose en datos objetivos y en trayectorias profesionales reales. A continuación, una síntesis, desde la perspectiva de GCM, de los materiales publicados por instituciones fiables sobre el perfil del talento del futuro, el crecimiento de los estudiantes-atletas, cómo se evalúa el nivel tenístico y el acceso a las universidades de EE. UU.",
    }),
    pick(locale, {
      ko: "각 자료의 원문은 페이지 하단의 링크에서 직접 확인하실 수 있습니다. GCM은 이 자료들을 주기적으로 검토해 최신 내용을 업데이트해 나가겠습니다.",
      en: "You can read each original source directly via the links at the bottom of this page. GCM will review these materials periodically and keep them up to date.",
      zh: "各资料的原文可通过页面底部的链接直接查阅。GCM 将定期审阅这些资料，持续更新为最新内容。",
      ja: "各資料の原文は、ページ下部のリンクから直接ご確認いただけます。GCMはこれらの資料を定期的に見直し、最新の内容へと更新してまいります。",
      it: "Potete consultare direttamente il testo originale di ciascun documento tramite i link in fondo alla pagina. GCM rivedrà periodicamente questi materiali per mantenerli aggiornati.",
      fr: "Vous pouvez consulter directement le texte original de chaque document via les liens en bas de page. GCM réexaminera périodiquement ces documents afin de les tenir à jour.",
      es: "Puede consultar directamente el texto original de cada documento a través de los enlaces al final de la página. GCM revisará periódicamente estos materiales para mantenerlos actualizados.",
    }),
  ];

  const SOURCES: Source[] = [
    {
      category: pick(locale, {
        ko: "미래 역량",
        en: "Future Skills",
        zh: "未来能力",
        ja: "未来の力",
        it: "Competenze del futuro",
        fr: "Compétences d'avenir",
        es: "Competencias del futuro",
      }),
      org: "World Economic Forum",
      title: "Future of Jobs Report 2025 — Skills Outlook",
      summary: pick(locale, {
        ko: "세계경제포럼이 전 세계 기업을 조사해 발표한 보고서입니다. 기업들은 분석적 사고(69%), 회복탄력성·유연성(67%), 리더십·사회적 영향력(61%), 창의적 사고(57%)를 핵심 역량으로 꼽았습니다. 지식 습득 그 자체보다, 변화에 대응하고 사람들과 협력해 문제를 해결하는 역량이 중요해지고 있다는 뜻입니다. 테니스 훈련이 길러주는 역량과 미래 직업세계가 요구하는 역량 사이에는 분명한 접점이 있습니다. 다만 이 보고서가 테니스 경험이 해당 역량을 높인다는 인과관계를 직접 입증하는 것은 아닙니다.",
        en: "A report based on the World Economic Forum's survey of companies worldwide. Employers named analytical thinking (69%), resilience and flexibility (67%), leadership and social influence (61%), and creative thinking (57%) as core skills. The point is that what matters is less the acquisition of knowledge itself than the capacity to respond to change and solve problems in collaboration with others. There is a clear overlap between the capabilities tennis training develops and those the future world of work demands — though the report does not itself prove that tennis experience raises those capabilities.",
        zh: "这是世界经济论坛调查全球企业后发布的报告。企业将分析性思维（69%）、抗挫折力与灵活性（67%）、领导力与社会影响力（61%）、创造性思维（57%）列为核心能力。这意味着，比起知识的获取本身，应对变化、与他人协作解决问题的能力正变得更为重要。网球训练所培养的能力与未来职业世界所要求的能力之间，存在明显的交汇点。不过，这份报告本身并未直接证明网球经历会提升上述能力的因果关系。",
        ja: "世界経済フォーラムが世界中の企業を調査して発表した報告書です。企業は分析的思考（69%）、回復力・柔軟性（67%）、リーダーシップ・社会的影響力（61%）、創造的思考（57%）を核心的な力として挙げました。知識の習得そのものよりも、変化に対応し、人々と協力して問題を解決する力が重要になっているということです。テニスの訓練が育てる力と、未来の職業世界が求める力との間には明確な接点があります。ただし、この報告書がテニスの経験がこれらの力を高めるという因果関係を直接証明するものではありません。",
        it: "Un rapporto basato sull'indagine del World Economic Forum presso le aziende di tutto il mondo. I datori di lavoro hanno indicato come competenze fondamentali il pensiero analitico (69%), la resilienza e la flessibilità (67%), la leadership e l'influenza sociale (61%) e il pensiero creativo (57%). Significa che, più dell'acquisizione della conoscenza in sé, conta la capacità di rispondere al cambiamento e di risolvere i problemi collaborando con gli altri. Esiste un chiaro punto di contatto tra le capacità che l'allenamento tennistico sviluppa e quelle che il mondo del lavoro del futuro richiede. Tuttavia, il rapporto non dimostra di per sé un rapporto di causa-effetto per cui l'esperienza del tennis accresca tali capacità.",
        fr: "Un rapport fondé sur l'enquête du Forum économique mondial auprès d'entreprises du monde entier. Les employeurs ont cité comme compétences clés la pensée analytique (69%), la résilience et la flexibilité (67%), le leadership et l'influence sociale (61%) et la pensée créative (57%). Autrement dit, ce qui compte, c'est moins l'acquisition du savoir lui-même que la capacité à faire face au changement et à résoudre les problèmes en collaborant avec autrui. Il existe un point de rencontre évident entre les aptitudes que développe l'entraînement au tennis et celles qu'exige le monde du travail de demain. Ce rapport ne prouve toutefois pas en lui-même de lien de causalité selon lequel l'expérience du tennis augmenterait ces aptitudes.",
        es: "Un informe basado en la encuesta del Foro Económico Mundial a empresas de todo el mundo. Los empleadores señalaron como competencias clave el pensamiento analítico (69%), la resiliencia y la flexibilidad (67%), el liderazgo y la influencia social (61%) y el pensamiento creativo (57%). Esto significa que, más que la adquisición del conocimiento en sí, importa la capacidad de responder al cambio y de resolver problemas colaborando con los demás. Existe un claro punto de encuentro entre las capacidades que desarrolla el entrenamiento de tenis y las que exige el mundo laboral del futuro. No obstante, el informe no prueba por sí mismo una relación de causa y efecto según la cual la experiencia del tenis aumente dichas capacidades.",
      }),
      href: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/3-skills-outlook",
    },
    {
      category: pick(locale, {
        ko: "학생선수 성과",
        en: "Post-College Outcomes",
        zh: "学生选手成果",
        ja: "学生選手の成果",
        it: "Risultati degli studenti-atleti",
        fr: "Résultats des étudiants-athlètes",
        es: "Logros de los estudiantes-atletas",
      }),
      org: "NCAA × Gallup",
      title: "Undergraduate Experiences and Post-College Outcomes (2020)",
      summary: pick(locale, {
        ko: "전직 NCAA 학생선수 약 4,889명과 비선수 약 69,000명을 비교한 연구입니다. 학생선수는 대학원 이상 학위 취득(39% vs 32%)과 졸업 시 좋은 일자리 확보(33% vs 30%)에서 더 높게 나타났고, 목적의식·사회적 관계·공동체 및 신체적 웰빙에서도 더 나은 결과를 보였습니다. 스포츠 경험이 졸업 이후의 삶으로 이어질 수 있음을 보여주는 자료입니다. 다만 이는 미국 대학 스포츠 경험에 대한 조사이므로, 유소년 테니스 교육의 효과로 직접 환산할 수는 없습니다.",
        en: "A study comparing about 4,889 former NCAA student-athletes with roughly 69,000 non-athletes. Student-athletes were higher in attaining a graduate degree (39% vs 32%) and in having a good job lined up at graduation (33% vs 30%), and showed better outcomes in purpose, social ties, and community and physical well-being. It is evidence that sport experience can carry into life after graduation — though, being a study of U.S. collegiate sport, it cannot be translated directly into the effect of junior tennis education.",
        zh: "这是一项将约 4,889 名前 NCAA 学生选手与约 69,000 名非选手进行比较的研究。学生选手在取得研究生及以上学位（39% vs 32%）以及毕业时获得好工作（33% vs 30%）方面更高，在目的意识、社会关系、团体及身体健康方面也呈现出更好的结果。这份资料显示出体育经历能够延续至毕业之后的人生。不过，由于这是针对美国大学体育经历的调查，无法直接换算为幼年网球教育的成效。",
        ja: "元NCAA学生選手約4,889名と、非選手約69,000名を比較した研究です。学生選手は大学院以上の学位取得（39% vs 32%）と、卒業時に良い仕事を確保すること（33% vs 30%）でより高く表れ、目的意識・社会的なつながり・共同体および身体的なウェルビーイングでもより良い結果を示しました。スポーツの経験が卒業後の人生へとつながりうることを示す資料です。ただし、これはアメリカの大学スポーツの経験に関する調査であるため、幼少期のテニス教育の効果として直接換算することはできません。",
        it: "Uno studio che ha confrontato circa 4,889 ex studenti-atleti NCAA con circa 69,000 non atleti. Gli studenti-atleti risultavano più alti nel conseguimento di un titolo post-laurea (39% vs 32%) e nell'avere un buon lavoro assicurato alla laurea (33% vs 30%), e mostravano risultati migliori in senso di scopo, relazioni sociali, comunità e benessere fisico. È un documento che mostra come l'esperienza sportiva possa proseguire nella vita dopo la laurea. Trattandosi però di un'indagine sull'esperienza dello sport universitario statunitense, non può essere tradotta direttamente nell'effetto dell'educazione tennistica giovanile.",
        fr: "Une étude comparant environ 4,889 anciens étudiants-athlètes de la NCAA à environ 69,000 non-athlètes. Les étudiants-athlètes se situaient plus haut pour l'obtention d'un diplôme de troisième cycle (39% vs 32%) et pour le fait d'avoir un bon emploi assuré à la fin des études (33% vs 30%), et présentaient de meilleurs résultats en matière de sens du but, de relations sociales, de communauté et de bien-être physique. Ce document montre que l'expérience sportive peut se prolonger dans la vie après les études. Comme il s'agit toutefois d'une enquête sur l'expérience du sport universitaire américain, elle ne peut être directement convertie en effet de l'éducation par le tennis chez les jeunes.",
        es: "Un estudio que comparó a unos 4,889 exestudiantes-atletas de la NCAA con unos 69,000 no atletas. Los estudiantes-atletas resultaban más altos en la obtención de un título de posgrado (39% vs 32%) y en tener un buen empleo asegurado al graduarse (33% vs 30%), y mostraban mejores resultados en sentido de propósito, relaciones sociales, comunidad y bienestar físico. Es un documento que muestra que la experiencia deportiva puede prolongarse en la vida tras la graduación. No obstante, al tratarse de una encuesta sobre la experiencia del deporte universitario estadounidense, no puede convertirse directamente en el efecto de la educación tenística infantil.",
      }),
      href: "https://ncaaorg.s3.amazonaws.com/research/other/2020/2020RES_GallupNCAAOutcomes.pdf",
    },
    {
      category: pick(locale, {
        ko: "진로 준비도",
        en: "Career Readiness",
        zh: "进路准备度",
        ja: "進路への準備度",
        it: "Preparazione alla carriera",
        fr: "Préparation à la carrière",
        es: "Preparación para la carrera profesional",
      }),
      org: "NCAA",
      title: "Student-Athlete Career Readiness (2025 GOALS)",
      summary: pick(locale, {
        ko: "2만 명 이상의 대학 학생선수가 참여한 NCAA의 2025 GOALS 조사입니다. 응답자의 90% 이상이 스포츠 참여가 근면성·책임감·팀워크에 긍정적이거나 매우 긍정적인 영향을 미쳤다고 답했습니다. 또한 80% 이상이 목표 설정, 리더십, 시간 관리, 적응력, 압박 속 수행 능력을 스포츠 참여를 통해 발전시켰다고 응답했습니다.",
        en: "The NCAA's 2025 GOALS study, with more than 20,000 collegiate student-athletes taking part. Over 90% of respondents said that participating in sport had a positive or very positive effect on diligence, responsibility, and teamwork. More than 80% also said they had developed goal-setting, leadership, time management, adaptability, and the ability to perform under pressure through their participation.",
        zh: "这是有两万多名大学学生选手参与的 NCAA 2025 GOALS 调查。90% 以上的受访者表示，参与体育对勤勉、责任感与团队协作产生了积极或非常积极的影响。此外，80% 以上的人回答，他们通过参与体育提升了目标设定、领导力、时间管理、适应力以及在压力下的表现能力。",
        ja: "2万人以上の大学学生選手が参加したNCAAの2025 GOALS調査です。回答者の90%以上が、スポーツへの参加が勤勉さ・責任感・チームワークに肯定的またはとても肯定的な影響を与えたと答えました。さらに80%以上が、目標設定、リーダーシップ、時間管理、適応力、プレッシャーの中での遂行能力を、スポーツへの参加を通じて伸ばしたと回答しました。",
        it: "L'indagine 2025 GOALS della NCAA, a cui hanno partecipato oltre 20,000 studenti-atleti universitari. Oltre il 90% dei partecipanti ha dichiarato che la pratica sportiva ha avuto un effetto positivo o molto positivo su diligenza, senso di responsabilità e lavoro di squadra. Inoltre, più dell'80% ha risposto di aver sviluppato, attraverso la pratica sportiva, la definizione degli obiettivi, la leadership, la gestione del tempo, la capacità di adattamento e la capacità di rendere sotto pressione.",
        fr: "L'enquête 2025 GOALS de la NCAA, à laquelle ont participé plus de 20,000 étudiants-athlètes universitaires. Plus de 90% des participants ont déclaré que la pratique du sport avait eu un effet positif ou très positif sur l'assiduité, le sens des responsabilités et le travail d'équipe. En outre, plus de 80% ont répondu avoir développé, grâce à la pratique sportive, la définition d'objectifs, le leadership, la gestion du temps, la capacité d'adaptation et la capacité à être performant sous pression.",
        es: "La encuesta 2025 GOALS de la NCAA, en la que participaron más de 20,000 estudiantes-atletas universitarios. Más del 90% de los participantes afirmó que la práctica deportiva había tenido un efecto positivo o muy positivo en la diligencia, el sentido de la responsabilidad y el trabajo en equipo. Además, más del 80% respondió que había desarrollado, a través de la práctica deportiva, el establecimiento de objetivos, el liderazgo, la gestión del tiempo, la capacidad de adaptación y la capacidad de rendir bajo presión.",
      }),
      href: "https://www.ncaa.org/news/media-center-student-athletes-report-strong-confidence-in-career-readiness-future-opportunities/",
    },
    {
      category: pick(locale, {
        ko: "실력 평가",
        en: "Skill Rating",
        zh: "实力评估",
        ja: "実力評価",
        it: "Valutazione del livello",
        fr: "Évaluation du niveau",
        es: "Evaluación del nivel",
      }),
      org: "UTR Sports",
      title: "How UTR Rating Works",
      summary: pick(locale, {
        ko: "UTR(Universal Tennis Rating)은 전 세계 선수의 실력을 하나의 지표로 비교하는 국제 평가 시스템입니다. 상대와의 UTR 차이, 획득한 게임 비율, 경기 형식, 상대의 평가 신뢰도, 시간 경과에 따른 가중치를 종합해 최근 약 30경기(최근 12개월)를 반영합니다. 흔한 오해와 달리, 단순히 상위 선수와 겨룬다고 UTR이 자동으로 오르지는 않습니다. 예상보다 좋은 경기 성과를 내면 승패와 관계없이 평가가 오를 수 있습니다. 또한 UTR이 미국 대학 입학·장학의 유일한 기준인 것도 아닙니다.",
        en: "UTR (Universal Tennis Rating) is an international rating system that compares players worldwide on a single scale. It weighs the UTR gap with the opponent, the percentage of games won, the match format, the reliability of the opponent's rating, and time decay, reflecting roughly the last 30 matches (within the past 12 months). Contrary to a common misconception, simply playing higher-rated opponents does not automatically raise your UTR; performing better than expected can raise your rating regardless of win or loss. UTR is also not the sole criterion for U.S. college admission or scholarships.",
        zh: "UTR（Universal Tennis Rating）是以单一指标比较全世界选手实力的国际评估系统。它综合与对手的 UTR 差距、所赢得的局数比例、比赛形式、对手评分的可信度以及随时间推移的权重，反映最近约 30 场比赛（最近 12 个月）。与常见的误解不同，单纯与排名更高的选手对战并不会使 UTR 自动上升。若打出超出预期的比赛表现，无论胜负，评分都可能上升。此外，UTR 也并非美国大学入学与奖学金的唯一标准。",
        ja: "UTR（Universal Tennis Rating）は、世界中の選手の実力を一つの指標で比較する国際的な評価システムです。相手とのUTRの差、獲得したゲームの割合、試合形式、相手の評価の信頼度、時間の経過に応じた重み付けを総合し、直近の約30試合（直近12か月）を反映します。よくある誤解とは異なり、単に上位の選手と対戦するだけでUTRが自動的に上がるわけではありません。予想より良い試合成果を出せば、勝敗に関係なく評価が上がることがあります。また、UTRがアメリカの大学入学・奨学金の唯一の基準というわけでもありません。",
        it: "UTR (Universal Tennis Rating) è un sistema di valutazione internazionale che confronta i giocatori di tutto il mondo su un unico indice. Combina la differenza di UTR con l'avversario, la percentuale di game vinti, il formato dell'incontro, l'affidabilità della valutazione dell'avversario e un peso legato al passare del tempo, riflettendo all'incirca le ultime 30 partite (negli ultimi 12 mesi). Contrariamente a un'idea diffusa, affrontare semplicemente giocatori di livello superiore non fa salire automaticamente l'UTR. Se si ottiene una prestazione migliore del previsto, la valutazione può salire indipendentemente dalla vittoria o dalla sconfitta. Inoltre, l'UTR non è l'unico criterio per l'ammissione all'università o per le borse di studio negli Stati Uniti.",
        fr: "L'UTR (Universal Tennis Rating) est un système d'évaluation international qui compare les joueurs du monde entier sur un indice unique. Il combine l'écart d'UTR avec l'adversaire, le pourcentage de jeux remportés, le format du match, la fiabilité de l'évaluation de l'adversaire et une pondération liée au temps écoulé, en reflétant environ les 30 derniers matchs (sur les 12 derniers mois). Contrairement à une idée reçue, affronter simplement des joueurs mieux classés ne fait pas monter automatiquement l'UTR. Une performance meilleure que prévu peut faire monter l'évaluation, indépendamment de la victoire ou de la défaite. En outre, l'UTR n'est pas le seul critère d'admission à l'université ou d'attribution de bourses aux États-Unis.",
        es: "UTR (Universal Tennis Rating) es un sistema de evaluación internacional que compara a los jugadores de todo el mundo en un único índice. Combina la diferencia de UTR con el rival, el porcentaje de juegos ganados, el formato del partido, la fiabilidad de la valoración del rival y una ponderación según el paso del tiempo, reflejando aproximadamente los últimos 30 partidos (de los últimos 12 meses). Al contrario de lo que se cree comúnmente, enfrentarse simplemente a jugadores de nivel superior no hace subir el UTR de forma automática. Si se logra un rendimiento mejor de lo esperado, la valoración puede subir con independencia de la victoria o la derrota. Además, el UTR no es el único criterio para la admisión a la universidad ni para las becas en Estados Unidos.",
      }),
      href: "https://www.utrsports.net/pages/how-utr-works",
    },
    {
      category: pick(locale, {
        ko: "대학 자격",
        en: "Eligibility",
        zh: "大学资格",
        ja: "大学出場資格",
        it: "Idoneità universitaria",
        fr: "Éligibilité universitaire",
        es: "Elegibilidad universitaria",
      }),
      org: "NCAA",
      title: "International Student-Athlete Eligibility",
      summary: pick(locale, {
        ko: "국제 학생선수가 미국 대학 스포츠에 참여하려면 NCAA가 정한 학업·아마추어리즘 자격 요건을 충족해야 합니다. Division I과 II는 각각 국제 학생선수를 위한 학업 기준을 두고 있어, 경기력뿐 아니라 성적·영어·자격 심사를 함께 준비해야 합니다. 미국 대학 진학은 테니스 실력만으로 결정되지 않는다는 점을 보여줍니다.",
        en: "To compete in U.S. collegiate sport, international student-athletes must meet the academic and amateurism eligibility requirements set by the NCAA. Divisions I and II each maintain academic standards for international student-athletes, so beyond match performance a student must prepare grades, English, and eligibility certification together. It shows that admission to a U.S. university is not decided by tennis ability alone.",
        zh: "国际学生选手若要参加美国大学体育，必须满足 NCAA 所规定的学业与业余资格要求。Division I 与 II 各自为国际学生选手设有学业标准，因此除竞技水平外，还需一并准备成绩、英语与资格审查。这说明美国大学进学并非仅凭网球实力就能决定。",
        ja: "国際学生選手がアメリカの大学スポーツに参加するには、NCAAが定めた学業・アマチュアリズムの資格要件を満たさなければなりません。Division IとIIはそれぞれ国際学生選手のための学業基準を設けているため、競技力だけでなく、成績・英語・資格審査もあわせて準備する必要があります。アメリカの大学進学がテニスの実力だけで決まるわけではないことを示しています。",
        it: "Per competere nello sport universitario statunitense, gli studenti-atleti internazionali devono soddisfare i requisiti di idoneità accademica e di dilettantismo stabiliti dalla NCAA. Division I e II prevedono ciascuna propri standard accademici per gli studenti-atleti internazionali, perciò, oltre al rendimento agonistico, occorre preparare insieme i voti, l'inglese e la certificazione di idoneità. Dimostra che l'ammissione a un'università statunitense non è decisa dalla sola abilità tennistica.",
        fr: "Pour participer au sport universitaire américain, les étudiants-athlètes internationaux doivent satisfaire aux critères d'éligibilité académique et d'amateurisme fixés par la NCAA. Les Division I et II disposent chacune de leurs propres normes académiques pour les étudiants-athlètes internationaux ; aussi, au-delà du niveau de jeu, faut-il préparer à la fois les notes, l'anglais et la certification d'éligibilité. Cela montre que l'admission dans une université américaine ne se décide pas sur le seul niveau de tennis.",
        es: "Para participar en el deporte universitario estadounidense, los estudiantes-atletas internacionales deben cumplir los requisitos de elegibilidad académica y de amateurismo establecidos por la NCAA. Division I y II cuentan cada una con sus propios estándares académicos para los estudiantes-atletas internacionales, de modo que, además del rendimiento deportivo, hay que preparar también las notas, el inglés y la certificación de elegibilidad. Demuestra que la admisión a una universidad estadounidense no se decide solo por el nivel de tenis.",
      }),
      href: "https://www.ncaa.org/eligibility-center/initial-eligibility-requirements/international-student-athletes/",
    },
    {
      category: pick(locale, {
        ko: "장학",
        en: "Scholarships",
        zh: "奖学金",
        ja: "奨学金",
        it: "Borse di studio",
        fr: "Bourses d'études",
        es: "Becas",
      }),
      org: "NCAA",
      title: "Scholarships and Financial Aid",
      summary: pick(locale, {
        ko: "미국 대학 테니스는 장학금·재정 지원과 연결될 수 있습니다. 2025년 7월부터 적용된 Division I의 House 합의 관련 규정 변화로, 참여 학교는 종목별 로스터 한도 안에서 기존의 종목별 장학금 상한 대신 보다 유연하게 장학금을 제공할 수 있게 되었습니다. 다만 모든 학교가 동일하게 참여하거나 모든 선수가 장학금을 받는 것은 아니며, Division II는 별도의 장학금 규정을 따릅니다.",
        en: "U.S. college tennis can connect to scholarships and financial aid. Under the Division I rule changes tied to the House settlement, effective July 2025, participating schools can offer aid more flexibly within sport-by-sport roster limits, in place of the former per-sport scholarship caps. Not every school participates in the same way, however, and not every athlete receives a scholarship; Division II follows its own separate scholarship rules.",
        zh: "美国大学网球可能与奖学金和财政资助相连。随着自 2025 年 7 月起适用的 Division I 与 House 和解相关的规定变化，参与院校得以在各项目名单（roster）上限之内，取代原有的各项目奖学金上限，更为灵活地提供奖学金。不过，并非所有院校都以相同方式参与，也并非每位选手都能获得奖学金；Division II 则遵循另行规定的奖学金规则。",
        ja: "アメリカの大学テニスは、奨学金・財政支援とつながりうるものです。2025年7月から適用されたDivision IのHouse合意に関連する規定の変更により、参加校は種目ごとのロスター上限の範囲内で、従来の種目別の奨学金上限に代えて、より柔軟に奨学金を提供できるようになりました。ただし、すべての学校が同じように参加するわけでも、すべての選手が奨学金を受け取るわけでもなく、Division IIは別途の奨学金規定に従います。",
        it: "Il tennis universitario statunitense può essere collegato a borse di studio e aiuti finanziari. Con le modifiche normative legate all'accordo House della Division I, in vigore da luglio 2025, le scuole aderenti possono erogare gli aiuti in modo più flessibile entro i limiti di roster di ciascuno sport, al posto dei precedenti tetti di borse di studio per singolo sport. Non tutte le scuole, però, aderiscono allo stesso modo e non tutti gli atleti ricevono una borsa di studio; la Division II segue proprie e distinte regole sulle borse di studio.",
        fr: "Le tennis universitaire américain peut être lié à des bourses d'études et à des aides financières. Avec les changements de règles liés à l'accord House de la Division I, en vigueur depuis juillet 2025, les établissements participants peuvent accorder les aides de manière plus souple dans les limites d'effectif (roster) propres à chaque sport, à la place des anciens plafonds de bourses par sport. Toutefois, tous les établissements ne participent pas de la même façon et tous les athlètes ne reçoivent pas de bourse ; la Division II suit ses propres règles distinctes en matière de bourses.",
        es: "El tenis universitario estadounidense puede estar vinculado a becas y ayudas económicas. Con los cambios normativos ligados al acuerdo House de la Division I, vigentes desde julio de 2025, los centros participantes pueden conceder las ayudas de forma más flexible dentro de los límites de plantilla (roster) de cada deporte, en lugar de los antiguos topes de becas por deporte. No obstante, no todos los centros participan de la misma manera ni todos los atletas reciben una beca; la Division II sigue sus propias reglas de becas, distintas.",
      }),
      href: "https://www.ncaa.org/student-athletes/scholarships-and-financial-aid/",
    },
  ];

  const SOURCES_LABEL = pick(locale, {
    ko: "원문 보기",
    en: "Sources",
    zh: "查看原文",
    ja: "原文を見る",
    it: "Fonti",
    fr: "Sources",
    es: "Fuentes",
  });

  const SOURCES_NOTE = pick(locale, {
    ko: "아래 링크는 각 기관의 공식 페이지로 연결됩니다(새 창).",
    en: "The links below open each institution's official page (new tab).",
    zh: "以下链接将跳转至各机构的官方页面（新窗口）。",
    ja: "下記のリンクは、各機関の公式ページに移動します（新しいタブ）。",
    it: "I link qui sotto aprono la pagina ufficiale di ciascuna istituzione (nuova scheda).",
    fr: "Les liens ci-dessous ouvrent la page officielle de chaque institution (nouvel onglet).",
    es: "Los enlaces siguientes abren la página oficial de cada institución (pestaña nueva).",
  });

  return (
    <Section id="insights">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Insights"
          title={pick(locale, {
            ko: "근거로 보는 테니스의 가치",
            en: "The value of tennis, read through evidence",
            zh: "以依据审视网球的价值",
            ja: "根拠で見るテニスの価値",
            it: "Il valore del tennis, letto attraverso le evidenze",
            fr: "La valeur du tennis, lue à travers les preuves",
            es: "El valor del tenis, leído a través de la evidencia",
          })}
          lead={pick(locale, {
            ko: "미래 역량, 학생선수의 성장, 그리고 글로벌 진로에 관한 신뢰할 수 있는 자료들.",
            en: "Trusted materials on future skills, the growth of student-athletes, and global career paths.",
            zh: "关于未来能力、学生选手的成长以及全球进路的可信资料。",
            ja: "未来の力、学生選手の成長、そしてグローバルな進路に関する信頼できる資料。",
            it: "Materiali affidabili sulle competenze del futuro, sulla crescita degli studenti-atleti e sui percorsi professionali globali.",
            fr: "Des documents fiables sur les compétences de demain, la croissance des étudiants-athlètes et les parcours professionnels mondiaux.",
            es: "Materiales fiables sobre las competencias del futuro, el crecimiento de los estudiantes-atletas y las trayectorias profesionales globales.",
          })}
        />

        <div className="mt-10 space-y-5">
          {INTRO.map((p) => (
            <p key={p} className="text-base leading-relaxed text-ink/85">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-14 space-y-10">
          {SOURCES.map((s) => (
            <article key={s.href} className="border-l-2 border-court/30 pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court">
                {s.category}
              </p>
              <h3 className="mt-2 break-keep font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-muted">{s.org}</p>
              <p className="mt-4 text-base leading-relaxed text-ink/85">{s.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-court">
            {SOURCES_LABEL}
          </p>
          <p className="mt-2 text-sm text-muted">{SOURCES_NOTE}</p>
          <ul className="mt-5 space-y-4">
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 text-base font-semibold text-ink transition-colors hover:text-court"
                >
                  <span aria-hidden className="mt-0.5 text-court">→</span>
                  <span className="break-keep">
                    {s.org} — {s.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
