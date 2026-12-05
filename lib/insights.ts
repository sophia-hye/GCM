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
    title: "Future of Jobs Report 2025 — Skills Outlook",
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
      ko: "세계경제포럼이 전 세계 기업을 조사해 발표한 보고서입니다. 기업들은 분석적 사고(69%), 회복탄력성·유연성(67%), 리더십·사회적 영향력(61%), 창의적 사고(57%)를 핵심 역량으로 꼽았습니다. 지식 습득 그 자체보다, 변화에 대응하고 사람들과 협력해 문제를 해결하는 역량이 중요해지고 있다는 뜻입니다. 테니스 훈련이 길러주는 역량과 미래 직업세계가 요구하는 역량 사이에는 분명한 접점이 있습니다. 다만 이 보고서가 테니스 경험이 해당 역량을 높인다는 인과관계를 직접 입증하는 것은 아닙니다.\n\nGCM이 이 자료를 인사이트로 보는 이유는, 테니스 코트가 바로 이 역량들을 매일 훈련하는 공간이기 때문입니다. 한 포인트마다 상황을 읽어 판단하고, 실점한 뒤 다시 집중하며, 코치·파트너와 호흡을 맞추는 과정을 GCM은 유소년기부터 의식적으로 설계해, 아이가 기술과 함께 '미래가 요구하는 사람'으로 자라게 합니다.",
      en: "A report based on the World Economic Forum's survey of companies worldwide. Employers named analytical thinking (69%), resilience and flexibility (67%), leadership and social influence (61%), and creative thinking (57%) as core skills. The point is that what matters is less the acquisition of knowledge itself than the capacity to respond to change and solve problems in collaboration with others. There is a clear overlap between the capabilities tennis training develops and those the future world of work demands — though the report does not itself prove that tennis experience raises those capabilities.\n\nGCM treats this as an insight because a tennis court is where these very capabilities are rehearsed daily. Reading each point and deciding, refocusing after a lost point, and syncing with a coach and partner are patterns GCM designs into training from the junior years, so a child grows not only in skill but into the kind of person the future calls for.",
      zh: "这是世界经济论坛调查全球企业后发布的报告。企业将分析性思维（69%）、抗挫折力与灵活性（67%）、领导力与社会影响力（61%）、创造性思维（57%）列为核心能力。这意味着，比起知识的获取本身，应对变化、与他人协作解决问题的能力正变得更为重要。网球训练所培养的能力与未来职业世界所要求的能力之间，存在明显的交汇点。不过，这份报告本身并未直接证明网球经历会提升上述能力的因果关系。\n\nGCM 之所以将其视为洞察，是因为网球场正是每天磨练这些能力的地方。逐分判断、失分后重新专注、与教练和伙伴协调配合——GCM 从幼年起就有意识地把这些融入训练，让孩子在技术之外，成长为未来所需要的人。",
      ja: "世界経済フォーラムが世界中の企業を調査して発表した報告書です。企業は分析的思考（69%）、回復力・柔軟性（67%）、リーダーシップ・社会的影響力（61%）、創造的思考（57%）を核心的な力として挙げました。知識の習得そのものよりも、変化に対応し、人々と協力して問題を解決する力が重要になっているということです。テニスの訓練が育てる力と、未来の職業世界が求める力との間には明確な接点があります。ただし、この報告書がテニスの経験がこれらの力を高めるという因果関係を直接証明するものではありません。\n\nGCMがこれをインサイトと捉えるのは、テニスコートこそがこれらの力を毎日鍛える場だからです。1ポイントごとに状況を読んで判断し、失点後にすぐ集中し直し、コーチやパートナーと呼吸を合わせる——その過程をGCMは幼少期から意識的に設計し、子どもが技術とともに『未来が求める人』へと育つよう支えます。",
      it: "Un rapporto basato sull'indagine del World Economic Forum presso le aziende di tutto il mondo. I datori di lavoro hanno indicato come competenze fondamentali il pensiero analitico (69%), la resilienza e la flessibilità (67%), la leadership e l'influenza sociale (61%) e il pensiero creativo (57%). Significa che, più dell'acquisizione della conoscenza in sé, conta la capacità di rispondere al cambiamento e di risolvere i problemi collaborando con gli altri. Esiste un chiaro punto di contatto tra le capacità che l'allenamento tennistico sviluppa e quelle che il mondo del lavoro del futuro richiede. Tuttavia, il rapporto non dimostra di per sé un rapporto di causa-effetto per cui l'esperienza del tennis accresca tali capacità.\n\nGCM lo considera un insight perché il campo da tennis è proprio il luogo in cui queste capacità si allenano ogni giorno. Leggere ogni punto e decidere, ritrovare la concentrazione dopo un punto perso e sintonizzarsi con allenatore e compagno sono schemi che GCM inserisce nell'allenamento fin dagli anni giovanili, così che il bambino cresca non solo nella tecnica ma nella persona che il futuro richiede.",
      fr: "Un rapport fondé sur l'enquête du Forum économique mondial auprès d'entreprises du monde entier. Les employeurs ont cité comme compétences clés la pensée analytique (69%), la résilience et la flexibilité (67%), le leadership et l'influence sociale (61%) et la pensée créative (57%). Autrement dit, ce qui compte, c'est moins l'acquisition du savoir lui-même que la capacité à faire face au changement et à résoudre les problèmes en collaborant avec autrui. Il existe un point de rencontre évident entre les aptitudes que développe l'entraînement au tennis et celles qu'exige le monde du travail de demain. Ce rapport ne prouve toutefois pas en lui-même de lien de causalité selon lequel l'expérience du tennis augmenterait ces aptitudes.\n\nGCM y voit un insight parce que le court de tennis est précisément le lieu où ces aptitudes s'exercent chaque jour. Lire chaque point et décider, se reconcentrer après un point perdu et se synchroniser avec l'entraîneur et le partenaire sont des schémas que GCM intègre à l'entraînement dès le plus jeune âge, afin que l'enfant grandisse non seulement en technique mais en la personne que l'avenir réclame.",
      es: "Un informe basado en la encuesta del Foro Económico Mundial a empresas de todo el mundo. Los empleadores señalaron como competencias clave el pensamiento analítico (69%), la resiliencia y la flexibilidad (67%), el liderazgo y la influencia social (61%) y el pensamiento creativo (57%). Esto significa que, más que la adquisición del conocimiento en sí, importa la capacidad de responder al cambio y de resolver problemas colaborando con los demás. Existe un claro punto de encuentro entre las capacidades que desarrolla el entrenamiento de tenis y las que exige el mundo laboral del futuro. No obstante, el informe no prueba por sí mismo una relación de causa y efecto según la cual la experiencia del tenis aumente dichas capacidades.\n\nGCM lo considera un insight porque la pista de tenis es justamente donde estas capacidades se entrenan cada día. Leer cada punto y decidir, volver a concentrarse tras un punto perdido y sincronizarse con el entrenador y la pareja son patrones que GCM integra en el entrenamiento desde los años infantiles, para que el niño crezca no solo en técnica sino en la persona que el futuro exige.",
    },
    href: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/",
    image: "/img/insights/wef-future-of-jobs-2025.webp",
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
      ko: "전직 NCAA 학생선수 약 4,889명과 비선수 약 69,000명을 비교한 연구입니다. 학생선수는 대학원 이상 학위 취득(39% vs 32%)과 졸업 시 좋은 일자리 확보(33% vs 30%)에서 더 높게 나타났고, 목적의식·사회적 관계·공동체 및 신체적 웰빙에서도 더 나은 결과를 보였습니다. 스포츠 경험이 졸업 이후의 삶으로 이어질 수 있음을 보여주는 자료입니다. 다만 이는 미국 대학 스포츠 경험에 대한 조사이므로, 유소년 테니스 교육의 효과로 직접 환산할 수는 없습니다.\n\n이 자료가 인사이트인 이유는, 스포츠 경험이 '졸업장'이 아니라 '졸업 이후의 삶'에서 차이를 만든다는 점을 수치로 보여주기 때문입니다. GCM이 지향하는 것도 당장의 대회 성적을 넘어, 아이가 목적의식과 관계·회복력을 갖춘 어른으로 자라는 긴 여정이며, '운동 경험이 사람에게 오래 남는다'는 이 방향성은 GCM의 교육 철학과 맞닿아 있습니다.",
      en: "A study comparing about 4,889 former NCAA student-athletes with roughly 69,000 non-athletes. Student-athletes were higher in attaining a graduate degree (39% vs 32%) and in having a good job lined up at graduation (33% vs 30%), and showed better outcomes in purpose, social ties, and community and physical well-being. It is evidence that sport experience can carry into life after graduation — though, being a study of U.S. collegiate sport, it cannot be translated directly into the effect of junior tennis education.\n\nThis is an insight because it puts numbers to the idea that sport makes its difference not in the diploma but in the life after it. What GCM aims at, too, lies beyond immediate tournament results — the longer journey of a child growing into an adult with purpose, relationships, and resilience — and this direction, that athletic experience stays with a person, aligns with GCM's educational philosophy.",
      zh: "这是一项将约 4,889 名前 NCAA 学生选手与约 69,000 名非选手进行比较的研究。学生选手在取得研究生及以上学位（39% vs 32%）以及毕业时获得好工作（33% vs 30%）方面更高，在目的意识、社会关系、团体及身体健康方面也呈现出更好的结果。这份资料显示出体育经历能够延续至毕业之后的人生。不过，由于这是针对美国大学体育经历的调查，无法直接换算为幼年网球教育的成效。\n\n这份资料之所以成为洞察，是因为它用数据说明：体育的差别不在于那张文凭，而在于毕业之后的人生。GCM 所追求的同样超越眼前的比赛成绩——是孩子成长为具备目标感、人际关系与复原力的成年人的漫长旅程；'运动经历会长久地留在一个人身上'这一方向，与 GCM 的教育理念相契合。",
      ja: "元NCAA学生選手約4,889名と、非選手約69,000名を比較した研究です。学生選手は大学院以上の学位取得（39% vs 32%）と、卒業時に良い仕事を確保すること（33% vs 30%）でより高く表れ、目的意識・社会的なつながり・共同体および身体的なウェルビーイングでもより良い結果を示しました。スポーツの経験が卒業後の人生へとつながりうることを示す資料です。ただし、これはアメリカの大学スポーツの経験に関する調査であるため、幼少期のテニス教育の効果として直接換算することはできません。\n\nこの資料がインサイトである理由は、スポーツの差が『卒業証書』ではなく『卒業後の人生』に現れることを数字で示しているからです。GCMが目指すのも目先の大会成績を超えた——目的意識や人間関係、回復力を備えた大人へと子どもが育つ長い道のりであり、『運動の経験は人に長く残る』というこの方向性は、GCMの教育理念と重なります。",
      it: "Uno studio che ha confrontato circa 4,889 ex studenti-atleti NCAA con circa 69,000 non atleti. Gli studenti-atleti risultavano più alti nel conseguimento di un titolo post-laurea (39% vs 32%) e nell'avere un buon lavoro assicurato alla laurea (33% vs 30%), e mostravano risultati migliori in senso di scopo, relazioni sociali, comunità e benessere fisico. È un documento che mostra come l'esperienza sportiva possa proseguire nella vita dopo la laurea. Trattandosi però di un'indagine sull'esperienza dello sport universitario statunitense, non può essere tradotta direttamente nell'effetto dell'educazione tennistica giovanile.\n\nÈ un insight perché mette in cifre l'idea che lo sport faccia la differenza non nel diploma, ma nella vita che viene dopo. Anche ciò a cui mira GCM va oltre il risultato immediato del torneo — il percorso più lungo di un bambino che diventa un adulto con senso di scopo, relazioni e resilienza — e questa direzione, per cui l'esperienza sportiva resta nella persona, coincide con la filosofia educativa di GCM.",
      fr: "Une étude comparant environ 4,889 anciens étudiants-athlètes de la NCAA à environ 69,000 non-athlètes. Les étudiants-athlètes se situaient plus haut pour l'obtention d'un diplôme de troisième cycle (39% vs 32%) et pour le fait d'avoir un bon emploi assuré à la fin des études (33% vs 30%), et présentaient de meilleurs résultats en matière de sens du but, de relations sociales, de communauté et de bien-être physique. Ce document montre que l'expérience sportive peut se prolonger dans la vie après les études. Comme il s'agit toutefois d'une enquête sur l'expérience du sport universitaire américain, elle ne peut être directement convertie en effet de l'éducation par le tennis chez les jeunes.\n\nC'est un insight parce qu'il chiffre l'idée que le sport fait sa différence non dans le diplôme, mais dans la vie qui suit. Ce que vise GCM dépasse lui aussi le résultat immédiat d'un tournoi — le plus long chemin d'un enfant qui devient un adulte doté de sens, de relations et de résilience — et cette orientation, selon laquelle l'expérience sportive demeure en la personne, rejoint la philosophie éducative de GCM.",
      es: "Un estudio que comparó a unos 4,889 exestudiantes-atletas de la NCAA con unos 69,000 no atletas. Los estudiantes-atletas resultaban más altos en la obtención de un título de posgrado (39% vs 32%) y en tener un buen empleo asegurado al graduarse (33% vs 30%), y mostraban mejores resultados en sentido de propósito, relaciones sociales, comunidad y bienestar físico. Es un documento que muestra que la experiencia deportiva puede prolongarse en la vida tras la graduación. No obstante, al tratarse de una encuesta sobre la experiencia del deporte universitario estadounidense, no puede convertirse directamente en el efecto de la educación tenística infantil.\n\nEs un insight porque pone cifras a la idea de que el deporte marca su diferencia no en el diploma, sino en la vida posterior. Lo que GCM persigue también va más allá del resultado inmediato de un torneo —el camino más largo de un niño que se convierte en un adulto con propósito, relaciones y resiliencia— y esta orientación, según la cual la experiencia deportiva permanece en la persona, coincide con la filosofía educativa de GCM.",
    },
    href: "https://ncaaorg.s3.amazonaws.com/research/other/2020/2020RES_GallupNCAAOutcomes.pdf",
    image: "/img/insights/ncaa-gallup-outcomes.webp",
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
    title: "Student-Athlete Career Readiness (2026 GOALS)",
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
      ko: "2만 명 이상의 대학 학생선수가 참여한 NCAA의 2026 GOALS 조사입니다. 응답자의 90% 이상이 스포츠 참여가 근면성·책임감·팀워크에 긍정적이거나 매우 긍정적인 영향을 미쳤다고 답했습니다. 또한 80% 이상이 목표 설정, 리더십, 시간 관리, 적응력, 압박 속 수행 능력을 스포츠 참여를 통해 발전시켰다고 응답했습니다.\n\nGCM이 주목하는 지점은, 선수 본인들이 '스포츠가 나의 책임감·리더십·적응력을 키웠다'고 스스로 답했다는 사실입니다. 코트에서 배우는 것이 기술만이 아니라 태도와 사람됨임을 당사자 관점에서 보여주며, GCM은 목표 설정·시간 관리·압박 속 수행을 훈련 안에 의도적으로 녹여 이 설문이 말하는 성장을 유소년 단계에서부터 경험하게 합니다.",
      en: "The NCAA's 2026 GOALS study, with more than 20,000 collegiate student-athletes taking part. Over 90% of respondents said that participating in sport had a positive or very positive effect on diligence, responsibility, and teamwork. More than 80% also said they had developed goal-setting, leadership, time management, adaptability, and the ability to perform under pressure through their participation.\n\nWhat draws GCM's attention is that the athletes themselves said sport had built their responsibility, leadership, and adaptability. From the participants' own point of view, this shows that what is learned on court is not only skill but attitude and character; GCM deliberately folds goal-setting, time management, and performing under pressure into training, so the growth this survey describes is experienced from the junior stage.",
      zh: "这是有两万多名大学学生选手参与的 NCAA 2026 GOALS 调查。90% 以上的受访者表示，参与体育对勤勉、责任感与团队协作产生了积极或非常积极的影响。此外，80% 以上的人回答，他们通过参与体育提升了目标设定、领导力、时间管理、适应力以及在压力下的表现能力。\n\nGCM 关注的一点是，选手本人回答说体育培养了他们的责任感、领导力与适应力。这从当事人的角度表明，在球场上学到的不只是技术，还有态度与品格；GCM 有意把目标设定、时间管理与压力下的表现融入训练，让这份调查所描述的成长，从幼年阶段就得以体验。",
      ja: "2万人以上の大学学生選手が参加したNCAAの2026 GOALS調査です。回答者の90%以上が、スポーツへの参加が勤勉さ・責任感・チームワークに肯定的またはとても肯定的な影響を与えたと答えました。さらに80%以上が、目標設定、リーダーシップ、時間管理、適応力、プレッシャーの中での遂行能力を、スポーツへの参加を通じて伸ばしたと回答しました。\n\nGCMが注目するのは、選手自身が『スポーツが自分の責任感・リーダーシップ・適応力を育てた』と答えている点です。コートで学ぶのが技術だけでなく態度や人間性であることを当事者の視点から示しており、GCMは目標設定・時間管理・プレッシャー下での遂行を訓練に意図的に織り込み、この調査が語る成長を幼少段階から経験させます。",
      it: "L'indagine 2026 GOALS della NCAA, a cui hanno partecipato oltre 20,000 studenti-atleti universitari. Oltre il 90% dei partecipanti ha dichiarato che la pratica sportiva ha avuto un effetto positivo o molto positivo su diligenza, senso di responsabilità e lavoro di squadra. Inoltre, più dell'80% ha risposto di aver sviluppato, attraverso la pratica sportiva, la definizione degli obiettivi, la leadership, la gestione del tempo, la capacità di adattamento e la capacità di rendere sotto pressione.\n\nCiò che colpisce GCM è che sono gli atleti stessi a dire che lo sport ha costruito il loro senso di responsabilità, la leadership e l'adattabilità. Dal punto di vista dei diretti interessati, questo mostra che ciò che si impara in campo non è solo tecnica ma atteggiamento e carattere; GCM inserisce deliberatamente nell'allenamento la definizione degli obiettivi, la gestione del tempo e il rendere sotto pressione, così che la crescita descritta da questa indagine si viva fin dalla fase giovanile.",
      fr: "L'enquête 2026 GOALS de la NCAA, à laquelle ont participé plus de 20,000 étudiants-athlètes universitaires. Plus de 90% des participants ont déclaré que la pratique du sport avait eu un effet positif ou très positif sur l'assiduité, le sens des responsabilités et le travail d'équipe. En outre, plus de 80% ont répondu avoir développé, grâce à la pratique sportive, la définition d'objectifs, le leadership, la gestion du temps, la capacité d'adaptation et la capacité à être performant sous pression.\n\nCe qui retient l'attention de GCM, c'est que les athlètes eux-mêmes déclarent que le sport a forgé leur sens des responsabilités, leur leadership et leur adaptabilité. Du point de vue des intéressés, cela montre que ce qui s'apprend sur le court n'est pas que technique, mais attitude et caractère ; GCM intègre délibérément à l'entraînement la définition d'objectifs, la gestion du temps et la performance sous pression, afin que la croissance décrite par cette enquête se vive dès le plus jeune âge.",
      es: "La encuesta 2026 GOALS de la NCAA, en la que participaron más de 20,000 estudiantes-atletas universitarios. Más del 90% de los participantes afirmó que la práctica deportiva había tenido un efecto positivo o muy positivo en la diligencia, el sentido de la responsabilidad y el trabajo en equipo. Además, más del 80% respondió que había desarrollado, a través de la práctica deportiva, el establecimiento de objetivos, el liderazgo, la gestión del tiempo, la capacidad de adaptación y la capacidad de rendir bajo presión.\n\nLo que llama la atención de GCM es que son los propios atletas quienes afirman que el deporte forjó su responsabilidad, su liderazgo y su adaptabilidad. Desde el punto de vista de los implicados, esto muestra que lo que se aprende en la pista no es solo técnica, sino actitud y carácter; GCM integra deliberadamente en el entrenamiento el establecimiento de objetivos, la gestión del tiempo y el rendir bajo presión, para que el crecimiento que describe esta encuesta se viva desde la etapa infantil.",
    },
    href: "https://www.ncaa.org/news/media-center-student-athletes-report-strong-confidence-in-career-readiness-future-opportunities/",
    image: "/img/insights/ncaa-career-readiness-2025.webp",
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
      ko: "UTR(Universal Tennis Rating)은 전 세계 선수의 실력을 하나의 지표로 비교하는 국제 평가 시스템입니다. 상대와의 UTR 차이, 획득한 게임 비율, 경기 형식, 상대의 평가 신뢰도, 시간 경과에 따른 가중치를 종합해 최근 약 30경기(최근 12개월)를 반영합니다. 흔한 오해와 달리, 단순히 상위 선수와 겨룬다고 UTR이 자동으로 오르지는 않습니다. 예상보다 좋은 경기 성과를 내면 승패와 관계없이 평가가 오를 수 있습니다. 또한 UTR이 미국 대학 입학·장학의 유일한 기준인 것도 아닙니다.\n\n이 자료가 인사이트인 이유는, '상위 선수와 많이 붙으면 실력이 오른다'는 흔한 오해를 바로잡아 주기 때문입니다. UTR은 승패가 아니라 '기대 대비 실제 수행'을 보기에, 중요한 것은 상대가 누구냐가 아니라 매 경기에서 자기 기량을 끌어내는 일입니다. GCM이 성적표의 숫자보다 경기 속 실제 수행과 발전 과정을 중시하는 이유도 여기에 있습니다.",
      en: "UTR (Universal Tennis Rating) is an international rating system that compares players worldwide on a single scale. It weighs the UTR gap with the opponent, the percentage of games won, the match format, the reliability of the opponent's rating, and time decay, reflecting roughly the last 30 matches (within the past 12 months). Contrary to a common misconception, simply playing higher-rated opponents does not automatically raise your UTR; performing better than expected can raise your rating regardless of win or loss. UTR is also not the sole criterion for U.S. college admission or scholarships.\n\nThis is an insight because it corrects a common myth — that merely playing stronger opponents raises your level. UTR reads not the win or loss but your performance against expectation, so what matters is not who the opponent is but drawing out your own game in every match. That is also why GCM values real in-match performance and the arc of improvement over the number on a results sheet.",
      zh: "UTR（Universal Tennis Rating）是以单一指标比较全世界选手实力的国际评估系统。它综合与对手的 UTR 差距、所赢得的局数比例、比赛形式、对手评分的可信度以及随时间推移的权重，反映最近约 30 场比赛（最近 12 个月）。与常见的误解不同，单纯与排名更高的选手对战并不会使 UTR 自动上升。若打出超出预期的比赛表现，无论胜负，评分都可能上升。此外，UTR 也并非美国大学入学与奖学金的唯一标准。\n\n这份资料之所以成为洞察，是因为它纠正了一个常见误解——以为只要多和更强的选手对战，水平就会提升。UTR 看的不是胜负，而是'相对于预期的实际表现'，因此重要的不是对手是谁，而是在每场比赛中发挥出自己的水平。这也正是 GCM 比起成绩单上的数字，更看重比赛中的真实表现与进步过程的原因。",
      ja: "UTR（Universal Tennis Rating）は、世界中の選手の実力を一つの指標で比較する国際的な評価システムです。相手とのUTRの差、獲得したゲームの割合、試合形式、相手の評価の信頼度、時間の経過に応じた重み付けを総合し、直近の約30試合（直近12か月）を反映します。よくある誤解とは異なり、単に上位の選手と対戦するだけでUTRが自動的に上がるわけではありません。予想より良い試合成果を出せば、勝敗に関係なく評価が上がることがあります。また、UTRがアメリカの大学入学・奨学金の唯一の基準というわけでもありません。\n\nこの資料がインサイトである理由は、『上位の選手と多く対戦すれば実力が上がる』というよくある誤解を正してくれるからです。UTRは勝敗ではなく『期待に対する実際の出来』を見るため、大切なのは相手が誰かではなく、毎試合で自分の力を引き出すことです。GCMが成績表の数字よりも試合中の実際の遂行と成長の過程を重視するのも、ここに理由があります。",
      it: "UTR (Universal Tennis Rating) è un sistema di valutazione internazionale che confronta i giocatori di tutto il mondo su un unico indice. Combina la differenza di UTR con l'avversario, la percentuale di game vinti, il formato dell'incontro, l'affidabilità della valutazione dell'avversario e un peso legato al passare del tempo, riflettendo all'incirca le ultime 30 partite (negli ultimi 12 mesi). Contrariamente a un'idea diffusa, affrontare semplicemente giocatori di livello superiore non fa salire automaticamente l'UTR. Se si ottiene una prestazione migliore del previsto, la valutazione può salire indipendentemente dalla vittoria o dalla sconfitta. Inoltre, l'UTR non è l'unico criterio per l'ammissione all'università o per le borse di studio negli Stati Uniti.\n\nÈ un insight perché corregge un'idea diffusa: che basti affrontare avversari più forti per alzare il proprio livello. L'UTR non legge la vittoria o la sconfitta, ma la prestazione rispetto alle attese; ciò che conta non è chi sia l'avversario, ma tirare fuori il proprio gioco in ogni partita. È anche per questo che GCM dà più valore alla prestazione reale in campo e al percorso di crescita che al numero su un referto.",
      fr: "L'UTR (Universal Tennis Rating) est un système d'évaluation international qui compare les joueurs du monde entier sur un indice unique. Il combine l'écart d'UTR avec l'adversaire, le pourcentage de jeux remportés, le format du match, la fiabilité de l'évaluation de l'adversaire et une pondération liée au temps écoulé, en reflétant environ les 30 derniers matchs (sur les 12 derniers mois). Contrairement à une idée reçue, affronter simplement des joueurs mieux classés ne fait pas monter automatiquement l'UTR. Une performance meilleure que prévu peut faire monter l'évaluation, indépendamment de la victoire ou de la défaite. En outre, l'UTR n'est pas le seul critère d'admission à l'université ou d'attribution de bourses aux États-Unis.\n\nC'est un insight parce qu'il corrige une idée reçue : qu'il suffirait d'affronter des adversaires plus forts pour élever son niveau. L'UTR ne lit pas la victoire ou la défaite, mais la performance par rapport aux attentes ; ce qui compte n'est pas qui est l'adversaire, mais faire sortir son propre jeu à chaque match. C'est aussi pourquoi GCM accorde plus de valeur à la performance réelle en match et à la trajectoire de progrès qu'au chiffre d'une feuille de résultats.",
      es: "UTR (Universal Tennis Rating) es un sistema de evaluación internacional que compara a los jugadores de todo el mundo en un único índice. Combina la diferencia de UTR con el rival, el porcentaje de juegos ganados, el formato del partido, la fiabilidad de la valoración del rival y una ponderación según el paso del tiempo, reflejando aproximadamente los últimos 30 partidos (de los últimos 12 meses). Al contrario de lo que se cree comúnmente, enfrentarse simplemente a jugadores de nivel superior no hace subir el UTR de forma automática. Si se logra un rendimiento mejor de lo esperado, la valoración puede subir con independencia de la victoria o la derrota. Además, el UTR no es el único criterio para la admisión a la universidad ni para las becas en Estados Unidos.\n\nEs un insight porque corrige una idea extendida: que bastaría con enfrentarse a rivales más fuertes para subir de nivel. El UTR no lee la victoria o la derrota, sino el rendimiento respecto a lo esperado; lo que importa no es quién sea el rival, sino sacar el propio juego en cada partido. Por eso también GCM valora más el rendimiento real en el partido y la trayectoria de progreso que el número de una hoja de resultados.",
    },
    href: "https://www.utrsports.net/pages/how-utr-works",
    image: "/img/insights/utr-rating.webp",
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
      ko: "국제 학생선수가 미국 대학 스포츠에 참여하려면 NCAA가 정한 학업·아마추어리즘 자격 요건을 충족해야 합니다. Division I과 II는 각각 국제 학생선수를 위한 학업 기준을 두고 있어, 경기력뿐 아니라 성적·영어·자격 심사를 함께 준비해야 합니다. 미국 대학 진학은 테니스 실력만으로 결정되지 않는다는 점을 보여줍니다.\n\n이 자료가 인사이트인 이유는, 해외 대학이라는 선택지가 '테니스만 잘하면 되는' 길이 아님을 공식 기준으로 분명히 하기 때문입니다. 성적·영어·자격 심사를 함께 준비해야 하고, 그 준비는 결국 어릴 때부터 쌓은 습관에서 갈립니다. GCM이 코트 안 훈련과 함께 영어·학업·국제 감각을 병행하는 것은, 아이의 미래 선택지를 실제로 열어 두기 위한 설계입니다.",
      en: "To compete in U.S. collegiate sport, international student-athletes must meet the academic and amateurism eligibility requirements set by the NCAA. Divisions I and II each maintain academic standards for international student-athletes, so beyond match performance a student must prepare grades, English, and eligibility certification together. It shows that admission to a U.S. university is not decided by tennis ability alone.\n\nThis is an insight because, in official terms, it makes clear that the option of a U.S. university is not a 'just be good at tennis' path. Grades, English, and eligibility certification must be prepared together, and that preparation ultimately turns on habits built from a young age. GCM pairs on-court training with English, academics, and a global outlook precisely to keep a child's future options genuinely open.",
      zh: "国际学生选手若要参加美国大学体育，必须满足 NCAA 所规定的学业与业余资格要求。Division I 与 II 各自为国际学生选手设有学业标准，因此除竞技水平外，还需一并准备成绩、英语与资格审查。这说明美国大学进学并非仅凭网球实力就能决定。\n\n这份资料之所以成为洞察，是因为它以官方标准明确：海外大学这一选择并不是'只要网球打得好'的路。成绩、英语与资格审查都要一并准备，而这种准备最终取决于从小养成的习惯。GCM 之所以在场上训练之外同时并行英语、学业与国际视野，正是为了真正为孩子保留未来的选择。",
      ja: "国際学生選手がアメリカの大学スポーツに参加するには、NCAAが定めた学業・アマチュアリズムの資格要件を満たさなければなりません。Division IとIIはそれぞれ国際学生選手のための学業基準を設けているため、競技力だけでなく、成績・英語・資格審査もあわせて準備する必要があります。アメリカの大学進学がテニスの実力だけで決まるわけではないことを示しています。\n\nこの資料がインサイトである理由は、海外の大学という選択肢が『テニスさえうまければよい』道ではないことを公式の基準で明確にしているからです。成績・英語・資格審査をあわせて準備する必要があり、その準備は結局、幼い頃から積み重ねた習慣で差がつきます。GCMがコート内の訓練とともに英語・学業・国際感覚を並行させるのは、子どもの将来の選択肢を実際に開いておくための設計です。",
      it: "Per competere nello sport universitario statunitense, gli studenti-atleti internazionali devono soddisfare i requisiti di idoneità accademica e di dilettantismo stabiliti dalla NCAA. Division I e II prevedono ciascuna propri standard accademici per gli studenti-atleti internazionali, perciò, oltre al rendimento agonistico, occorre preparare insieme i voti, l'inglese e la certificazione di idoneità. Dimostra che l'ammissione a un'università statunitense non è decisa dalla sola abilità tennistica.\n\nÈ un insight perché, in termini ufficiali, chiarisce che l'opzione di un'università statunitense non è una strada del tipo «basta essere bravi a tennis». Voti, inglese e certificazione di idoneità vanno preparati insieme, e quella preparazione dipende in fondo dalle abitudini costruite fin da piccoli. GCM affianca all'allenamento in campo l'inglese, lo studio e una mentalità internazionale proprio per tenere davvero aperte le opzioni future del bambino.",
      fr: "Pour participer au sport universitaire américain, les étudiants-athlètes internationaux doivent satisfaire aux critères d'éligibilité académique et d'amateurisme fixés par la NCAA. Les Division I et II disposent chacune de leurs propres normes académiques pour les étudiants-athlètes internationaux ; aussi, au-delà du niveau de jeu, faut-il préparer à la fois les notes, l'anglais et la certification d'éligibilité. Cela montre que l'admission dans une université américaine ne se décide pas sur le seul niveau de tennis.\n\nC'est un insight parce qu'il établit, en termes officiels, que l'option d'une université américaine n'est pas une voie du type « il suffit d'être bon au tennis ». Les notes, l'anglais et la certification d'éligibilité doivent se préparer ensemble, et cette préparation tient en définitive aux habitudes bâties dès le plus jeune âge. Si GCM associe à l'entraînement sur le court l'anglais, les études et une ouverture internationale, c'est précisément pour garder réellement ouvertes les options futures de l'enfant.",
      es: "Para participar en el deporte universitario estadounidense, los estudiantes-atletas internacionales deben cumplir los requisitos de elegibilidad académica y de amateurismo establecidos por la NCAA. Division I y II cuentan cada una con sus propios estándares académicos para los estudiantes-atletas internacionales, de modo que, además del rendimiento deportivo, hay que preparar también las notas, el inglés y la certificación de elegibilidad. Demuestra que la admisión a una universidad estadounidense no se decide solo por el nivel de tenis.\n\nEs un insight porque, en términos oficiales, deja claro que la opción de una universidad estadounidense no es un camino de 'basta con jugar bien al tenis'. Las notas, el inglés y la certificación de elegibilidad deben prepararse juntas, y esa preparación depende en el fondo de los hábitos construidos desde pequeño. GCM combina el entrenamiento en pista con el inglés, los estudios y una mentalidad internacional precisamente para mantener realmente abiertas las opciones futuras del niño.",
    },
    href: "https://www.ncaa.org/eligibility-center/initial-eligibility-requirements/international-student-athletes/",
    image: "/img/insights/ncaa-international-eligibility.webp",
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
      ko: "미국 대학 테니스 장학금의 구조와 2025년 규정 변화.",
      en: "How U.S. college tennis scholarships work, and what changed in 2025.",
      zh: "美国大学网球奖学金的结构，以及 2025 年的规定变化。",
      ja: "アメリカの大学テニス奨学金の仕組みと、2025年の規定変更。",
      it: "Come funzionano le borse di studio nel tennis universitario statunitense e cosa è cambiato nel 2025.",
      fr: "Comment fonctionnent les bourses du tennis universitaire américain et ce qui a changé en 2025.",
      es: "Cómo funcionan las becas del tenis universitario estadounidense y qué cambió en 2025.",
    },
    body: {
      ko: "미국 대학 테니스는 장학금·재정 지원과 연결될 수 있습니다. 2025년 7월부터 적용된 Division I의 House 합의 관련 규정 변화로, 참여 학교는 종목별 로스터 한도 안에서 기존의 종목별 장학금 상한 대신 보다 유연하게 장학금을 제공할 수 있게 되었습니다. 다만 모든 학교가 동일하게 참여하거나 모든 선수가 장학금을 받는 것은 아니며, Division II는 별도의 장학금 규정을 따릅니다.\n\n이 자료가 인사이트인 이유는, 테니스가 교육 비용을 지원받는 통로가 될 수 있음을 공식 규정으로 보여주기 때문입니다. 다만 규정은 계속 바뀌고 모두에게 보장되지도 않기에, 막연한 기대가 아니라 정확한 구조 이해가 필요합니다. GCM은 이런 제도를 아이와 가정이 미리 이해하고 준비하도록 돕는 것을 교육의 한 부분으로 봅니다.",
      en: "U.S. college tennis can connect to scholarships and financial aid. Under the Division I rule changes tied to the House settlement, effective July 2025, participating schools can offer aid more flexibly within sport-by-sport roster limits, in place of the former per-sport scholarship caps. Not every school participates in the same way, however, and not every athlete receives a scholarship; Division II follows its own separate scholarship rules.\n\nThis is an insight because it shows, in official terms, that tennis can become a channel for support toward the cost of education. But the rules keep changing and are not guaranteed to everyone, so what is needed is an accurate grasp of the structure rather than a vague hope. GCM treats helping a child and family understand and prepare for these systems in advance as part of its education.",
      zh: "美国大学网球可能与奖学金和财政资助相连。随着自 2025 年 7 月起适用的 Division I 与 House 和解相关的规定变化，参与院校得以在各项目名单（roster）上限之内，取代原有的各项目奖学金上限，更为灵活地提供奖学金。不过，并非所有院校都以相同方式参与，也并非每位选手都能获得奖学金；Division II 则遵循另行规定的奖学金规则。\n\n这份资料之所以成为洞察，是因为它以官方规定表明：网球可以成为获得教育费用支持的通道。但规定不断变化，也并非人人都有保障，因此需要的不是模糊的期待，而是对结构的准确理解。GCM 把帮助孩子与家庭提前理解并为这些制度做准备，视为教育的一部分。",
      ja: "アメリカの大学テニスは、奨学金・財政支援とつながりうるものです。2025年7月から適用されたDivision IのHouse合意に関連する規定の変更により、参加校は種目ごとのロスター上限の範囲内で、従来の種目別の奨学金上限に代えて、より柔軟に奨学金を提供できるようになりました。ただし、すべての学校が同じように参加するわけでも、すべての選手が奨学金を受け取るわけでもなく、Division IIは別途の奨学金規定に従います。\n\nこの資料がインサイトである理由は、テニスが教育費の支援を受ける通路になりうることを公式の規定で示しているからです。ただし規定は変わり続け、すべての人に保証されるわけでもないため、漠然とした期待ではなく、仕組みの正確な理解が必要です。GCMは、こうした制度を子どもと家庭が前もって理解し準備できるよう支えることを、教育の一部と捉えています。",
      it: "Il tennis universitario statunitense può essere collegato a borse di studio e aiuti finanziari. Con le modifiche normative legate all'accordo House della Division I, in vigore da luglio 2025, le scuole aderenti possono erogare gli aiuti in modo più flessibile entro i limiti di roster di ciascuno sport, al posto dei precedenti tetti di borse di studio per singolo sport. Non tutte le scuole, però, aderiscono allo stesso modo e non tutti gli atleti ricevono una borsa di studio; la Division II segue proprie e distinte regole sulle borse di studio.\n\nÈ un insight perché mostra, in termini ufficiali, che il tennis può diventare un canale di sostegno al costo dell'istruzione. Ma le regole cambiano di continuo e non sono garantite a tutti, perciò serve una comprensione precisa del meccanismo, non una vaga speranza. GCM considera parte della propria educazione aiutare il bambino e la famiglia a capire e a prepararsi per tempo a questi sistemi.",
      fr: "Le tennis universitaire américain peut être lié à des bourses d'études et à des aides financières. Avec les changements de règles liés à l'accord House de la Division I, en vigueur depuis juillet 2025, les établissements participants peuvent accorder les aides de manière plus souple dans les limites d'effectif (roster) propres à chaque sport, à la place des anciens plafonds de bourses par sport. Toutefois, tous les établissements ne participent pas de la même façon et tous les athlètes ne reçoivent pas de bourse ; la Division II suit ses propres règles distinctes en matière de bourses.\n\nC'est un insight parce qu'il montre, en termes officiels, que le tennis peut devenir un canal de soutien au coût des études. Mais les règles changent sans cesse et ne sont garanties à personne ; il faut donc une compréhension précise du mécanisme plutôt qu'un espoir vague. GCM considère comme faisant partie de son éducation le fait d'aider l'enfant et la famille à comprendre et à se préparer à l'avance à ces dispositifs.",
      es: "El tenis universitario estadounidense puede estar vinculado a becas y ayudas económicas. Con los cambios normativos ligados al acuerdo House de la Division I, vigentes desde julio de 2025, los centros participantes pueden conceder las ayudas de forma más flexible dentro de los límites de plantilla (roster) de cada deporte, en lugar de los antiguos topes de becas por deporte. No obstante, no todos los centros participan de la misma manera ni todos los atletas reciben una beca; la Division II sigue sus propias reglas de becas, distintas.\n\nEs un insight porque muestra, en términos oficiales, que el tenis puede convertirse en una vía de apoyo para el coste de los estudios. Pero las reglas cambian constantemente y no están garantizadas para todos, así que hace falta una comprensión precisa de la estructura y no una esperanza vaga. GCM considera parte de su educación ayudar al niño y a la familia a entender y prepararse de antemano para estos sistemas.",
    },
    href: "https://www.ncaa.org/student-athletes/scholarships-and-financial-aid/",
    image: "/img/insights/ncaa-scholarships.webp",
  },
];

export const INSIGHT_SLUGS: string[] = INSIGHT_SOURCES.map((s) => s.slug);

export function findInsight(slug: string): InsightSource | undefined {
  return INSIGHT_SOURCES.find((s) => s.slug === slug);
}
