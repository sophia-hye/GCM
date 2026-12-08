import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

/**
 * Why Junior Tennis — AI 시대에 유소년에게 테니스를 가르치는 이유(교육 철학 선언문).
 * 퇴고 완료된 한국어 원문을 7개 로케일로 다국어화한다.
 */

type CareerItem = { label: string; body: string };

type Block = { heading: string; paras: string[]; careers?: CareerItem[] };

export async function WhyJuniorTennis() {
  const locale = await getLocale();

  const INTRO: string[] = [
    pick(locale, {
      ko: "테니스를 가르치는 이유는 꼭 선수를 만들기 위해서가 아닙니다. 스스로 판단하고 결과에 승복하는 단단한 내면, AI 시대가 가장 원하는 실전 역량(Work Intelligence)을 길러주기 위함입니다.",
      en: "The reason we teach tennis is not necessarily to make a professional player. It is to nurture a steady inner strength that judges for itself and accepts the outcome, the real-world capability (Work Intelligence) that the AI era wants most.",
      zh: "我们教孩子打网球，并不一定是为了把他培养成职业选手。而是为了培养他能自己判断、坦然接受结果的坚实内心，也就是 AI 时代最渴求的实战能力（Work Intelligence）。",
      ja: "テニスを教える理由は、必ずしも選手を育てるためではありません。自分で判断し、結果を受け入れる揺るがない内面、すなわちAI時代が最も求める実践力（Work Intelligence）を育むためです。",
      it: "Insegniamo il tennis non necessariamente per formare un atleta professionista, ma per coltivare una solidità interiore capace di giudicare da sé e di accettare l'esito: la capacità pratica (Work Intelligence) che l'era dell'AI desidera più di ogni altra.",
      fr: "Si nous enseignons le tennis, ce n'est pas forcément pour former un joueur professionnel. C'est pour cultiver une solidité intérieure qui sait juger par elle-même et accepter le résultat, cette compétence concrète (Work Intelligence) que l'ère de l'IA recherche avant tout.",
      es: "Enseñamos tenis no necesariamente para formar a un jugador profesional, sino para cultivar una firmeza interior capaz de juzgar por sí misma y de aceptar el resultado: la capacidad práctica (Work Intelligence) que más anhela la era de la IA.",
    }),
    pick(locale, {
      ko: "AI가 지식과 정답을 순식간에 찾아내는 시대가 오면서, 정해진 답을 맞히는 능력(Academic Intelligence)만으로는 아이의 미래를 온전히 설명하기 어려워졌습니다. 이제 중요한 것은 낯선 변수 속에서 스스로 중심을 잡고 문제를 해결하는 실질적인 힘입니다.",
      en: "As we enter an era in which AI finds knowledge and correct answers in an instant, the ability to arrive at a set answer (Academic Intelligence) alone can no longer fully account for a child's future. What matters now is the real power to find one's own balance and solve problems amid unfamiliar variables.",
      zh: "当 AI 能够瞬间找到知识与标准答案的时代来临，仅凭答对既定答案的能力（Academic Intelligence），已难以完整描绘孩子的未来。如今真正重要的，是在陌生变量中稳住自我、解决问题的实质能力。",
      ja: "AIが知識や正解を瞬時に見つけ出す時代が訪れ、決められた答えを導き出す力（Academic Intelligence）だけでは、子どもの未来を十分に語れなくなりました。いま大切なのは、見知らぬ変化の中でも自ら軸を保ち、問題を解決していく実質的な力です。",
      it: "Ora che l'AI trova conoscenze e risposte corrette in un istante, la sola capacità di indovinare la risposta giusta (Academic Intelligence) non basta più a spiegare appieno il futuro di un bambino. Ciò che conta oggi è la forza concreta di trovare il proprio equilibrio e risolvere i problemi in mezzo a variabili ignote.",
      fr: "À l'heure où l'IA trouve le savoir et les bonnes réponses en un instant, la seule aptitude à donner une réponse convenue (Academic Intelligence) ne suffit plus à décrire pleinement l'avenir d'un enfant. Ce qui compte désormais, c'est la force concrète de garder son équilibre et de résoudre les problèmes face à des variables inconnues.",
      es: "Ahora que la IA encuentra el conocimiento y las respuestas correctas en un instante, la sola capacidad de acertar una respuesta prefijada (Academic Intelligence) ya no basta para explicar del todo el futuro de un niño. Lo que importa ahora es la fuerza real de mantener el propio centro y resolver problemas en medio de variables desconocidas.",
    }),
    pick(locale, {
      ko: "각자의 자리에서 성실하게 아이의 성장을 돕는 모든 가정의 노력은 충분히 존중받아야 합니다. 그 과정 속에서 많은 부모님들이 아이를 사랑하는 가장 건강하고 현명한 방식으로 테니스를 선택하는 이유는 명확합니다.",
      en: "The efforts of every family that faithfully supports a child's growth, each in its own way, deserve full respect. And it is clear why, along that path, so many parents choose tennis as the healthiest and wisest way to love their child.",
      zh: "每个家庭都在各自的位置上，尽心尽力地陪伴孩子成长，这份努力都值得被充分尊重。而在这一过程中，许多父母之所以把网球视为爱孩子最健康、最明智的方式，理由十分清晰。",
      ja: "それぞれの場所で、誠実に子どもの成長を支えるすべての家庭の努力は、十分に尊重されるべきです。その歩みの中で、多くの保護者が子どもを愛する最も健やかで賢明な方法としてテニスを選ぶ理由は、明確です。",
      it: "Va rispettato pienamente l'impegno di ogni famiglia che, a suo modo, accompagna con dedizione la crescita di un bambino. E lungo questo cammino è chiaro perché tanti genitori scelgano il tennis come il modo più sano e saggio di amare il proprio figlio.",
      fr: "L'engagement de chaque famille qui soutient fidèlement la croissance de son enfant, chacune à sa manière, mérite tout notre respect. Et l'on comprend aisément pourquoi, sur ce chemin, tant de parents choisissent le tennis comme la façon la plus saine et la plus avisée d'aimer leur enfant.",
      es: "El esfuerzo de cada familia que, a su manera, acompaña con dedicación el crecimiento de un niño merece todo el respeto. Y es claro por qué, en ese camino, tantos padres eligen el tenis como la forma más sana y sensata de amar a su hijo.",
    }),
  ];

  const BLOCKS: Block[] = [
    {
      heading: pick(locale, {
        ko: "1. AI 시대 더욱 중요해지는 인간 중심 역량: 실전 역량(Work Intelligence)",
        en: "1. The human-centered capabilities that matter more in the AI era: real-world capability (Work Intelligence)",
        zh: "1. AI 时代愈发重要的人本能力：实战能力（Work Intelligence）",
        ja: "1. AI時代にいっそう重要になる人間中心の力：実践力（Work Intelligence）",
        it: "1. Le capacità umane che contano di più nell'era dell'AI: la capacità pratica (Work Intelligence)",
        fr: "1. Les capacités humaines qui comptent davantage à l'ère de l'IA : la compétence concrète (Work Intelligence)",
        es: "1. Las capacidades humanas que cobran más importancia en la era de la IA: la capacidad práctica (Work Intelligence)",
      }),
      paras: [
        pick(locale, {
          ko: "세계경제포럼(WEF)의 2025년 「미래 일자리 보고서(Future of Jobs Report)」는 분석적 사고, 회복탄력성, 유연성과 민첩성, 리더십과 사회적 영향력을 미래의 핵심 직무 역량으로 제시합니다. GCM은 이처럼 지식을 실제 상황에 적용하고, 불확실한 환경에서 판단하며, 사람들과 협력해 문제를 해결하고 결과를 만들어내는 실전 역량을 'Work Intelligence'라 부릅니다. AI는 방대한 데이터를 요약해 줄 수 있지만, 현장의 긴장감 속에서 직접 결정을 내리고 그 결과에 책임지는 인간 고유의 실행력까지는 대신할 수 없습니다.",
          en: "The World Economic Forum (WEF)'s 2025 'Future of Jobs Report' identifies analytical thinking, resilience, flexibility and agility, and leadership and social influence as core skills for the future of work. GCM calls this kind of real-world capability—applying knowledge to real situations, judging in uncertain conditions, collaborating with others to solve problems and produce results—'Work Intelligence.' AI can summarize vast amounts of data, but it cannot stand in for the uniquely human power to make decisions firsthand amid the tension of the moment and take responsibility for the outcome.",
          zh: "世界经济论坛（WEF）2025 年《未来就业报告（Future of Jobs Report）》将分析性思维、抗挫折力、灵活性与敏捷性、领导力与社会影响力列为未来的核心职能力。GCM 将这种把知识应用于真实情境、在不确定环境中判断、与他人协作解决问题并创造成果的实战能力，称为 'Work Intelligence'。AI 虽能归纳海量数据，却无法替代人类在现场紧张之中亲自做出决断、并为结果负责的独有执行力。",
          ja: "世界経済フォーラム（WEF）の2025年「仕事の未来レポート（Future of Jobs Report）」は、分析的思考、回復力、柔軟性と機敏性、リーダーシップと社会的影響力を、これからの核心となる職務能力として挙げています。GCMは、このように知識を実際の状況に応用し、不確実な環境で判断し、人々と協力して問題を解決し成果を生み出す実践力を「Work Intelligence」と呼びます。AIは膨大なデータを要約できても、現場の緊張の中で自ら決断を下し、その結果に責任を負う人間固有の実行力までは代わりにはなれません。",
          it: "Il 'Future of Jobs Report' 2025 del World Economic Forum (WEF) indica il pensiero analitico, la resilienza, la flessibilità e l'agilità, la leadership e l'influenza sociale come competenze chiave per il futuro del lavoro. GCM chiama 'Work Intelligence' proprio questa capacità pratica: applicare le conoscenze a situazioni reali, decidere in contesti incerti, collaborare con gli altri per risolvere problemi e produrre risultati. L'AI può riassumere enormi quantità di dati, ma non può sostituire la forza propriamente umana di decidere in prima persona nella tensione del momento e di assumersi la responsabilità del risultato.",
          fr: "Le « Future of Jobs Report » 2025 du Forum économique mondial (WEF) désigne la pensée analytique, la résilience, la flexibilité et l'agilité, le leadership et l'influence sociale comme compétences clés pour l'avenir du travail. GCM appelle « Work Intelligence » précisément cette compétence concrète : appliquer le savoir à des situations réelles, juger dans l'incertitude, collaborer avec autrui pour résoudre des problèmes et produire des résultats. L'IA peut résumer d'immenses volumes de données, mais elle ne saurait remplacer cette force proprement humaine de décider soi-même dans la tension de l'instant et d'assumer la responsabilité du résultat.",
          es: "El 'Future of Jobs Report' 2025 del Foro Económico Mundial (WEF) señala el pensamiento analítico, la resiliencia, la flexibilidad y la agilidad, y el liderazgo y la influencia social como competencias clave para el futuro del trabajo. GCM llama 'Work Intelligence' precisamente a esta capacidad práctica: aplicar el conocimiento a situaciones reales, juzgar en entornos inciertos, colaborar con otros para resolver problemas y generar resultados. La IA puede resumir enormes cantidades de datos, pero no puede sustituir la fuerza propiamente humana de decidir en primera persona en medio de la tensión del momento y responsabilizarse del resultado.",
        }),
        pick(locale, {
          ko: "테니스는 유소년기부터 이 실전 역량을 가장 밀도 높게 훈련할 수 있는 종목입니다. 코트 안에는 대신 싸워줄 동료도, 매 순간 지시를 내려줄 코치도 없습니다. 관중의 시선과 승패의 부담을 온전히 혼자 감당하며, 경기 상황을 지속적으로 읽고 스스로 판단을 내려야 합니다.",
          en: "Tennis is the sport in which this real-world capability can be trained most intensively from an early age. On the court there is no teammate to fight in your place, and no coach to issue instructions at every moment. Bearing the gaze of the crowd and the weight of winning or losing entirely alone, a child must continuously read the state of play and make the call for themselves.",
          zh: "网球正是能够从幼年起最高密度地锤炼这种实战能力的运动。球场上没有可以代替自己上场的队友，也没有每时每刻下达指令的教练。孩子要独自承受观众的目光与胜负的压力，持续读懂比赛局势，并自己做出判断。",
          ja: "テニスは、幼少期からこの実践力を最も密度高く鍛えられる競技です。コートの中には代わりに戦ってくれる仲間も、一瞬ごとに指示を出してくれるコーチもいません。観客の視線と勝敗の重圧をひとりで引き受けながら、試合の状況を絶えず読み取り、自ら判断を下さなければなりません。",
          it: "Il tennis è lo sport in cui questa capacità pratica può essere allenata nel modo più intenso fin dall'infanzia. In campo non c'è un compagno che combatta al tuo posto, né un allenatore che dia istruzioni in ogni istante. Portando da solo lo sguardo del pubblico e il peso della vittoria o della sconfitta, il bambino deve leggere di continuo l'andamento del gioco e decidere da sé.",
          fr: "Le tennis est le sport où cette compétence concrète peut s'entraîner avec le plus d'intensité dès le plus jeune âge. Sur le court, aucun coéquipier ne se bat à votre place, aucun entraîneur ne donne d'instructions à chaque instant. Supportant seul le regard du public et le poids de la victoire ou de la défaite, l'enfant doit lire sans cesse le déroulement du jeu et décider par lui-même.",
          es: "El tenis es el deporte en el que esta capacidad práctica puede entrenarse con mayor intensidad desde la infancia. En la pista no hay un compañero que luche por ti, ni un entrenador que dé instrucciones en cada momento. Soportando a solas la mirada del público y el peso de ganar o perder, el niño debe leer continuamente el desarrollo del juego y decidir por sí mismo.",
        }),
        pick(locale, {
          ko: "한 번의 실수에 쉽게 무너지지 않고, 한 번의 득점에 들뜨지 않으며, 일희일비하지 않는 평정심을 유지하는 과정에서 아이는 교과서 밖의 진짜 문제해결력과 회복탄력성(Resilience)을 체득하게 됩니다.",
          en: "In learning not to crumble at a single mistake, not to get carried away by a single point, and to keep a composure that does not swing with every high and low, a child comes to truly embody problem-solving and resilience (Resilience) that no textbook can teach.",
          zh: "在不因一次失误而轻易崩溃、不因一次得分而忘乎所以、始终保持不为一时得失所动的平常心的过程中，孩子得以切身习得课本之外真正的解决问题能力与抗挫折力（Resilience）。",
          ja: "一度のミスで簡単に崩れず、一度の得点で浮つかず、一喜一憂しない平常心を保つ過程で、子どもは教科書の外にある本物の問題解決力と回復力（Resilience）を体得していきます。",
          it: "Imparando a non crollare per un singolo errore, a non esaltarsi per un singolo punto e a mantenere una serenità che non oscilla a ogni alto e basso, il bambino fa proprie una vera capacità di risolvere i problemi e la resilienza (Resilience) che nessun libro di testo può insegnare.",
          fr: "En apprenant à ne pas s'effondrer pour une seule erreur, à ne pas s'emballer pour un seul point et à garder un calme qui ne vacille pas au gré des hauts et des bas, l'enfant s'approprie une véritable capacité à résoudre les problèmes et une résilience (Resilience) qu'aucun manuel ne peut enseigner.",
          es: "Al aprender a no derrumbarse por un solo error, a no exaltarse por un solo punto y a mantener una serenidad que no oscila con cada altibajo, el niño llega a hacer suyas una verdadera capacidad de resolver problemas y una resiliencia (Resilience) que ningún libro de texto puede enseñar.",
        }),
      ],
    },
    {
      heading: pick(locale, {
        ko: "2. 테니스 문화가 가르치는 지성과 매너",
        en: "2. The intellect and manners that tennis culture teaches",
        zh: "2. 网球文化所教予的智识与风度",
        ja: "2. テニス文化が教える知性とマナー",
        it: "2. L'intelletto e le buone maniere che la cultura del tennis insegna",
        fr: "2. L'intelligence et les bonnes manières qu'enseigne la culture du tennis",
        es: "2. El intelecto y los modales que enseña la cultura del tenis",
      }),
      paras: [
        pick(locale, {
          ko: "테니스는 지적인 사고력과 절제된 매너를 갖춘 사람일수록 더 오래, 더 깊이 즐길 수 있는 종목입니다. 화려한 외형이 아니라, 바로 그 문화가 테니스의 본질입니다.",
          en: "Tennis is a sport that those with intellectual thinking and disciplined manners can enjoy longer and more deeply. Its essence lies not in outward splendor, but precisely in that culture.",
          zh: "网球是一项越具备理性思考与自制风度的人，越能长久、深入享受的运动。它的本质不在于外在的华丽，而正在于这种文化。",
          ja: "テニスは、知的な思考力と節度あるマナーを備えた人ほど、より長く、より深く楽しめる競技です。華やかな外見ではなく、まさにその文化こそがテニスの本質です。",
          it: "Il tennis è uno sport che chi possiede un pensiero intelligente e maniere misurate può godere più a lungo e più in profondità. La sua essenza non sta nello splendore esteriore, ma proprio in quella cultura.",
          fr: "Le tennis est un sport que l'on savoure d'autant plus longtemps et profondément que l'on possède une réflexion intelligente et des manières mesurées. Son essence ne réside pas dans l'éclat extérieur, mais précisément dans cette culture.",
          es: "El tenis es un deporte que, cuanto más pensamiento intelectual y modales mesurados se tienen, más tiempo y más hondamente se disfruta. Su esencia no está en el esplendor exterior, sino precisamente en esa cultura.",
        }),
        pick(locale, {
          ko: "테니스는 심판의 개입보다 선수 스스로의 양심과 공정성이 우선시되는 문화를 가지고 있습니다. 상대의 좋은 플레이를 인정할 줄 아는 여유, 감정을 앞세우지 않는 태도, 그리고 경기의 결과에 핑계 대지 않고 깨끗하게 승복하는 자세가 기본이 되어야만 게임을 이어갈 수 있습니다.",
          en: "Tennis has a culture in which a player's own conscience and fairness take precedence over the intervention of an umpire. Only with the grace to acknowledge an opponent's good play, an attitude that does not let emotion take the lead, and a readiness to accept the result cleanly without making excuses can the game go on.",
          zh: "网球拥有一种将选手自身的良知与公正置于裁判介入之上的文化。唯有具备认可对手精彩表现的从容、不让情绪占据上风的态度，以及不为比赛结果找借口、坦然认输的姿态，这些成为基本修养，比赛才能延续下去。",
          ja: "テニスには、審判の介入よりも選手自身の良心と公正さが優先される文化があります。相手の good play を認められる余裕、感情を前面に出さない態度、そして試合の結果に言い訳をせず潔く受け入れる姿勢が基本として備わってこそ、ゲームを続けていけるのです。",
          it: "Il tennis ha una cultura in cui la coscienza e la correttezza del giocatore vengono prima dell'intervento dell'arbitro. Solo con la signorilità di riconoscere il bel gioco dell'avversario, un atteggiamento che non lascia prevalere l'emozione e la disponibilità ad accettare l'esito con lealtà, senza cercare scuse, la partita può proseguire.",
          fr: "Le tennis possède une culture où la conscience et le fair-play du joueur priment sur l'intervention de l'arbitre. Ce n'est qu'avec l'élégance de reconnaître le beau jeu de l'adversaire, une attitude qui ne laisse pas l'émotion l'emporter et la disposition à accepter le résultat avec droiture, sans chercher d'excuses, que le match peut se poursuivre.",
          es: "El tenis tiene una cultura en la que la conciencia y la equidad del propio jugador priman sobre la intervención del árbitro. Solo con la generosidad de reconocer el buen juego del rival, una actitud que no deja que la emoción tome la delantera y la disposición a aceptar el resultado con nobleza, sin poner excusas, puede continuar el partido.",
        }),
        pick(locale, {
          ko: "어릴 때부터 스스로 생각하고 결과에 승복하는 테니스의 문화를 익힌 아이들은, 코트 안팎 어디서나 신뢰받는 반듯한 리더로 성장하는 든든한 바탕을 갖게 됩니다.",
          en: "Children who absorb from an early age the culture of tennis, thinking for themselves and accepting the result, gain a solid foundation for growing into upright, trusted leaders both on and off the court.",
          zh: "自幼便习得网球这种自主思考、坦然接受结果之文化的孩子，将拥有坚实的根基，无论在场内场外都能成长为备受信赖、品行端正的领导者。",
          ja: "幼い頃から自ら考え、結果を受け入れるテニスの文化を身につけた子どもは、コートの内外どこでも信頼される折り目正しいリーダーへと成長する、確かな土台を手にします。",
          it: "I bambini che assorbono fin da piccoli la cultura del tennis — pensare con la propria testa e accettare l'esito — acquisiscono una base solida per diventare leader retti e affidabili, dentro e fuori dal campo.",
          fr: "Les enfants qui assimilent dès le plus jeune âge la culture du tennis — penser par soi-même et accepter le résultat — acquièrent un socle solide pour devenir des leaders droits et dignes de confiance, sur le court comme en dehors.",
          es: "Los niños que asimilan desde pequeños la cultura del tenis —pensar por sí mismos y aceptar el resultado— adquieren una base sólida para convertirse en líderes íntegros y dignos de confianza, dentro y fuera de la pista.",
        }),
      ],
    },
    {
      heading: pick(locale, {
        ko: "3. 미국 명문대와 글로벌 기준이 주목하는 '웰라운드(Well-rounded)' 인재상",
        en: "3. The 'Well-rounded' profile that top U.S. universities and global standards value",
        zh: "3. 美国名校与全球标准所看重的“全面发展（Well-rounded）”人才形象",
        ja: "3. アメリカの名門大学とグローバル基準が注目する「ウェルラウンド（Well-rounded）」な人材像",
        it: "3. Il profilo 'Well-rounded' che le migliori università statunitensi e gli standard globali apprezzano",
        fr: "3. Le profil « Well-rounded » que valorisent les grandes universités américaines et les standards internationaux",
        es: "3. El perfil 'Well-rounded' que valoran las mejores universidades de EE. UU. y los estándares globales",
      }),
      paras: [
        pick(locale, {
          ko: "AI가 정답을 대신 만들어 주는 시대로 갈수록 교육과 채용의 기준도 달라지고 있습니다. 학업 역량만이 아니라, 학업 외 활동과 공동체 경험을 통해 보여줄 수 있는 성장과 스스로 문제를 해결하는 역량이 점점 더 중요해지는 이유도 여기에 있습니다. 정답을 맞히는 것을 넘어, 자신의 사고 과정을 스스로 설명하고 증명할 수 있는 힘이 평가의 중심으로 옮겨가고 있습니다.",
          en: "The more we move toward an era in which AI produces the answers for us, the more the criteria for education and hiring are changing. This is precisely why what matters more and more is not academic ability alone, but the growth a child can show through activities beyond the classroom and through community, and the capacity to solve problems on one's own. Beyond arriving at the right answer, the ability to explain and prove one's own thinking process is moving to the center of how people are assessed.",
          zh: "越是走向由 AI 代为给出答案的时代，教育与招聘的标准也越在改变。这正是为何越来越重要的，不只是学业能力，更是通过课外活动与团体经历所能展现的成长，以及自主解决问题的能力。比起答对标准答案，能够自己说明并证明自身思考过程的能力，正逐渐成为评价的核心。",
          ja: "AIが答えを代わりに作り出す時代へ進むほど、教育と採用の基準も変わりつつあります。学業の力だけでなく、学業以外の活動や共同体の経験を通じて示せる成長、そして自ら問題を解決する力が、ますます重要になっているのもそのためです。正解を導くこと以上に、自分の思考の過程を自ら説明し、証明できる力が評価の中心へと移りつつあります。",
          it: "Più ci avviciniamo a un'epoca in cui è l'AI a produrre le risposte al posto nostro, più cambiano i criteri dell'istruzione e delle assunzioni. È proprio per questo che conta sempre di più non la sola capacità accademica, ma la crescita che un ragazzo sa mostrare attraverso le attività extrascolastiche e la comunità, e la capacità di risolvere i problemi da sé. Oltre ad arrivare alla risposta giusta, la capacità di spiegare e dimostrare il proprio processo di pensiero si sta spostando al centro della valutazione.",
          fr: "Plus nous entrons dans une ère où l'IA produit les réponses à notre place, plus les critères de l'éducation et du recrutement évoluent. C'est précisément pourquoi ce qui compte de plus en plus, ce n'est pas la seule aptitude scolaire, mais la croissance qu'un enfant sait montrer à travers les activités extrascolaires et la vie en communauté, ainsi que la capacité à résoudre les problèmes par soi-même. Au-delà de trouver la bonne réponse, l'aptitude à expliquer et à démontrer son propre raisonnement se déplace au cœur de l'évaluation.",
          es: "Cuanto más avanzamos hacia una era en la que la IA produce las respuestas por nosotros, más cambian los criterios de la educación y la contratación. Por eso mismo importa cada vez más no solo la capacidad académica, sino el crecimiento que un niño puede mostrar a través de actividades fuera del aula y de la comunidad, y la capacidad de resolver problemas por uno mismo. Más allá de acertar la respuesta correcta, la capacidad de explicar y demostrar el propio proceso de pensamiento se está desplazando al centro de la evaluación.",
        }),
        pick(locale, {
          ko: "유소년 시절의 단체 생활과 투어, 국제 대회 참가 경험은 일반적인 학습 환경에서는 얻기 어려운 살아있는 자산입니다. 다양한 배경을 가진 또래 선수들과 함께 생활하고 부딪히며 자연스럽게 공동체 의식과 국제적 감각을 익히기 때문입니다.",
          en: "The experience of group life, touring, and competing in international tournaments during childhood is a living asset hard to gain in an ordinary learning environment. For by living and clashing with peer players from diverse backgrounds, a child naturally acquires a sense of community and an international outlook.",
          zh: "幼年时期的团体生活、巡回赛与参加国际赛事的经历，是在一般学习环境中难以获得的鲜活财富。因为孩子与来自不同背景的同龄选手一同生活、相互切磋，自然而然地培养出团体意识与国际视野。",
          ja: "幼少期の団体生活やツアー、国際大会への出場経験は、一般的な学習環境では得がたい生きた財産です。さまざまな背景を持つ同世代の選手とともに生活し、ぶつかり合う中で、自然に共同体意識と国際感覚を身につけていくからです。",
          it: "L'esperienza della vita di gruppo, dei tornei e delle competizioni internazionali durante l'infanzia è un patrimonio vivo, difficile da acquisire in un normale ambiente di studio. Vivendo e misurandosi con coetanei provenienti da contesti diversi, il bambino sviluppa in modo naturale un senso di comunità e una sensibilità internazionale.",
          fr: "L'expérience de la vie de groupe, des tournées et des compétitions internationales durant l'enfance est un capital vivant, difficile à acquérir dans un cadre d'apprentissage ordinaire. Car en vivant et en se confrontant à des camarades joueurs d'horizons variés, l'enfant développe naturellement un sens de la communauté et une ouverture internationale.",
          es: "La experiencia de la vida en grupo, las giras y la participación en torneos internacionales durante la infancia es un activo vivo, difícil de conseguir en un entorno de aprendizaje corriente. Porque al convivir y medirse con compañeros de orígenes diversos, el niño adquiere de forma natural un sentido de comunidad y una mirada internacional.",
        }),
        pick(locale, {
          ko: "여기에 GCM이 테니스 훈련과 함께 병행하는 실전 영어 트레이닝은 아이의 미래 선택지를 한층 더 넓혀줍니다. 국제 대회 현장이나 해외 인터뷰 등 어떤 상황에서도 자신이 어떤 선수인지 당당하게 표현하고 누구와든 막힘없이 소통할 수 있도록, GCM에서는 입단 시 자체 제작한 전용 영어 워크북을 제공하고 체계적인 어학 코칭을 함께 진행합니다. 유소년기부터 코트 안팎에서 영어로 직접 소통하며 언어에 대한 두려움을 없앤 아이들은, 훗날 선수의 길뿐만 아니라 사회의 다양한 전문 분야로 나아갈 수 있는 탄탄한 기반을 갖게 됩니다.",
          en: "On top of this, the practical English training that GCM runs alongside tennis practice broadens a child's future options even further. So that they can confidently express who they are as a player and communicate with anyone without hesitation in any setting, from an international tournament venue to an overseas interview, GCM provides its own purpose-built English workbook upon enrollment and carries out systematic language coaching together with it. Children who, from an early age, communicate directly in English both on and off the court and shed any fear of the language gain a firm foundation to move not only toward a player's path but also into a wide range of professional fields in society.",
          zh: "在此之上，GCM 与网球训练同步进行的实战英语训练，更进一步拓宽了孩子未来的选择。为使孩子无论身处国际赛场还是海外采访等任何场合，都能自信地表达自己是怎样的选手、与任何人都畅通无阻地沟通，GCM 在入队时提供自主编制的专用英语练习册，并同步开展系统的语言辅导。自幼便在场内场外以英语直接交流、消除了语言恐惧的孩子，日后不仅在选手之路上，也在社会的各类专业领域中，都将拥有稳固的根基。",
          ja: "さらに、GCMがテニスの練習と並行して行う実践英語トレーニングは、子どもの将来の選択肢を一段と広げます。国際大会の現場や海外インタビューなど、どんな場面でも自分がどんな選手なのかを堂々と表現し、誰とでも淀みなく意思を通わせられるよう、GCMでは入団時に自社制作の専用英語ワークブックを提供し、体系的な語学コーチングをあわせて行います。幼少期からコートの内外で英語で直接やり取りし、言語への恐れをなくした子どもは、のちに選手の道だけでなく、社会のさまざまな専門分野へ進んでいける確かな基盤を手にします。",
          it: "A ciò si aggiunge l'allenamento di inglese pratico che GCM porta avanti in parallelo con gli allenamenti di tennis, ampliando ancora di più le opzioni future del bambino. Affinché possa esprimere con sicurezza che tipo di giocatore è e comunicare con chiunque senza esitazioni in qualsiasi situazione — dal campo di un torneo internazionale a un'intervista all'estero — GCM fornisce all'ingresso un workbook di inglese dedicato, realizzato internamente, e conduce insieme un coaching linguistico sistematico. I bambini che fin da piccoli comunicano direttamente in inglese dentro e fuori dal campo, liberandosi dal timore della lingua, acquisiscono una base solida per avviarsi non solo alla carriera di atleta, ma anche verso i più diversi campi professionali della società.",
          fr: "À cela s'ajoute l'entraînement d'anglais pratique que GCM mène de front avec les séances de tennis, élargissant encore davantage les options futures de l'enfant. Afin qu'il puisse exprimer avec assurance quel joueur il est et communiquer avec quiconque sans la moindre hésitation, en toute situation — du site d'un tournoi international à une interview à l'étranger —, GCM fournit à l'inscription un cahier d'anglais dédié, conçu en interne, et assure parallèlement un coaching linguistique méthodique. Les enfants qui, dès le plus jeune âge, communiquent directement en anglais sur le court comme en dehors et se défont de toute peur de la langue acquièrent un socle solide pour s'engager non seulement sur la voie du joueur, mais aussi vers les domaines professionnels les plus variés de la société.",
          es: "A ello se suma el entrenamiento de inglés práctico que GCM lleva a cabo en paralelo con los entrenamientos de tenis, que amplía aún más las opciones de futuro del niño. Para que pueda expresar con seguridad qué clase de jugador es y comunicarse con cualquiera sin titubeos en cualquier situación —desde el escenario de un torneo internacional hasta una entrevista en el extranjero—, GCM entrega al ingresar un cuaderno de inglés propio, creado internamente, y desarrolla junto a él un coaching lingüístico sistemático. Los niños que desde pequeños se comunican directamente en inglés dentro y fuera de la pista y pierden el miedo al idioma adquieren una base sólida para encaminarse no solo hacia la senda del jugador, sino también hacia los más diversos campos profesionales de la sociedad.",
        }),
      ],
      careers: [
        {
          label: pick(locale, {
            ko: "의료 및 생명과학 분야 (의사, 스포츠 의학, 재활·바이오 연구)",
            en: "Medicine and life sciences (physicians, sports medicine, rehabilitation and bio research)",
            zh: "医疗与生命科学领域（医生、运动医学、康复与生物研究）",
            ja: "医療・生命科学分野（医師、スポーツ医学、リハビリ・バイオ研究）",
            it: "Medicina e scienze della vita (medici, medicina dello sport, riabilitazione e ricerca biologica)",
            fr: "Médecine et sciences du vivant (médecins, médecine du sport, rééducation et recherche biologique)",
            es: "Medicina y ciencias de la vida (médicos, medicina deportiva, rehabilitación e investigación biológica)",
          }),
          body: pick(locale, {
            ko: "자신의 신체 변화와 컨디션을 직접 관리하고 부상을 극복해 본 경험은, 향후 의학이나 헬스케어 분야로 진출했을 때 데이터 너머의 실질적인 해결책을 찾는 깊은 통찰력이 됩니다.",
            en: "The experience of managing one's own physical changes and condition firsthand and of overcoming injury becomes a deep insight for finding real solutions beyond the data, should a child later go into medicine or healthcare.",
            zh: "亲自管理自身的身体变化与状态、并战胜伤病的经历，在日后进入医学或医疗健康领域时，会成为在数据之外寻找切实解决方案的深刻洞察力。",
            ja: "自分の身体の変化やコンディションを自ら管理し、怪我を乗り越えた経験は、将来医学やヘルスケア分野へ進んだとき、データの先にある実質的な解決策を見出す深い洞察力になります。",
            it: "L'esperienza di gestire in prima persona i cambiamenti e la condizione del proprio corpo e di superare un infortunio diventa un'intuizione profonda per trovare soluzioni concrete al di là dei dati, se il bambino un domani si dedicherà alla medicina o alla sanità.",
            fr: "L'expérience de gérer soi-même les évolutions et l'état de son corps et de surmonter une blessure devient une intuition profonde pour trouver des solutions concrètes au-delà des données, si l'enfant s'oriente plus tard vers la médecine ou la santé.",
            es: "La experiencia de gestionar en primera persona los cambios y el estado del propio cuerpo y de superar una lesión se convierte en una intuición profunda para hallar soluciones reales más allá de los datos, si el niño se dedica después a la medicina o la salud.",
          }),
        },
        {
          label: pick(locale, {
            ko: "미디어 및 커뮤니케이션 분야 (저널리스트, PD, 콘텐츠 기획)",
            en: "Media and communication (journalists, producers, content planning)",
            zh: "媒体与传播领域（记者、制片人、内容策划）",
            ja: "メディア・コミュニケーション分野（ジャーナリスト、PD、コンテンツ企画）",
            it: "Media e comunicazione (giornalisti, produttori, ideazione di contenuti)",
            fr: "Médias et communication (journalistes, réalisateurs, conception de contenus)",
            es: "Medios y comunicación (periodistas, productores, planificación de contenidos)",
          }),
          body: pick(locale, {
            ko: "긴장감 넘치는 현장에서 자신을 표현하고 승부의 과정을 경험해 본 아이들은, 사람의 심리를 읽고 설득력 있는 메시지를 전달하는 미디어·커뮤니케이션 전문가로서 강점을 발휘합니다.",
            en: "Children who have expressed themselves in tension-filled settings and lived through the process of competition show real strengths as media and communication professionals who read people's psychology and deliver persuasive messages.",
            zh: "曾在充满紧张感的现场表达自我、亲历胜负过程的孩子，日后作为能够洞察人心、传递有说服力讯息的媒体与传播专业人才，将展现出独到的优势。",
            ja: "緊張感あふれる現場で自分を表現し、勝負の過程を経験してきた子どもは、人の心理を読み、説得力あるメッセージを届けるメディア・コミュニケーションの専門家として強みを発揮します。",
            it: "I bambini che si sono espressi in contesti carichi di tensione e hanno vissuto il processo della competizione mostrano punti di forza come professionisti dei media e della comunicazione, capaci di leggere la psicologia delle persone e di trasmettere messaggi persuasivi.",
            fr: "Les enfants qui se sont exprimés dans des contextes chargés de tension et ont vécu le déroulé de la compétition révèlent de réels atouts comme professionnels des médias et de la communication, aptes à lire la psychologie des gens et à transmettre des messages convaincants.",
            es: "Los niños que se han expresado en entornos cargados de tensión y han vivido el proceso de la competición muestran verdaderas fortalezas como profesionales de los medios y la comunicación, capaces de leer la psicología de las personas y transmitir mensajes persuasivos.",
          }),
        },
        {
          label: pick(locale, {
            ko: "비즈니스, 금융 및 테크 분야 (전략 컨설턴트, 벤처캐피탈, 글로벌 기업)",
            en: "Business, finance and tech (strategy consultants, venture capital, global companies)",
            zh: "商业、金融与科技领域（战略顾问、风险投资、全球企业）",
            ja: "ビジネス・金融・テック分野（戦略コンサルタント、ベンチャーキャピタル、グローバル企業）",
            it: "Business, finanza e tech (consulenti strategici, venture capital, aziende globali)",
            fr: "Affaires, finance et tech (consultants en stratégie, capital-risque, entreprises internationales)",
            es: "Negocios, finanzas y tecnología (consultores de estrategia, capital riesgo, empresas globales)",
          }),
          body: pick(locale, {
            ko: "불확실한 상황에서 확률을 계산하고 리스크를 감수하며 결정을 내리는 테니스의 과정은 비즈니스 현장과 닮아 있습니다. 어릴 때부터 익힌 국제 매너와 영어 소통 능력은 국경 없는 업무 환경에서 그대로 활용할 수 있는 역량이 됩니다.",
            en: "The process of tennis, where one calculates the odds, takes on risk, and makes decisions in uncertain situations, closely resembles the world of business. The international manners and English communication skills acquired from an early age become capabilities that can be put to direct use in a borderless work environment.",
            zh: "在不确定的情形下计算概率、承担风险并做出决断的网球过程，与商业现场颇为相似。自幼习得的国际礼仪与英语沟通能力，在没有国界的工作环境中会成为可以直接运用的能力。",
            ja: "不確実な状況で確率を計算し、リスクを引き受けて決断を下すテニスの過程は、ビジネスの現場とよく似ています。幼い頃から身につけた国際的なマナーと英語でのコミュニケーション力は、国境のない仕事環境でそのまま活かせる力になります。",
            it: "Il processo del tennis — calcolare le probabilità, assumersi il rischio e decidere in situazioni incerte — somiglia molto al mondo degli affari. Le buone maniere internazionali e la capacità di comunicare in inglese acquisite fin da piccoli diventano competenze utilizzabili direttamente in un ambiente di lavoro senza confini.",
            fr: "Le déroulé du tennis — calculer les probabilités, assumer le risque et décider en situation incertaine — ressemble beaucoup au monde des affaires. Les manières internationales et l'aptitude à communiquer en anglais acquises dès le plus jeune âge deviennent des compétences directement mobilisables dans un environnement de travail sans frontières.",
            es: "El proceso del tenis —calcular las probabilidades, asumir el riesgo y decidir en situaciones inciertas— se asemeja mucho al mundo de los negocios. Los modales internacionales y la capacidad de comunicarse en inglés adquiridos desde pequeño se convierten en competencias que pueden emplearse directamente en un entorno de trabajo sin fronteras.",
          }),
        },
        {
          label: pick(locale, {
            ko: "스포츠 산업 및 국제 행정 분야 (스포츠 에이전시, 데이터 분석, 국제 기구)",
            en: "Sports industry and international administration (sports agencies, data analysis, international organizations)",
            zh: "体育产业与国际行政领域（体育经纪、数据分析、国际机构）",
            ja: "スポーツ産業・国際行政分野（スポーツエージェンシー、データ分析、国際機関）",
            it: "Industria dello sport e amministrazione internazionale (agenzie sportive, analisi dei dati, organizzazioni internazionali)",
            fr: "Industrie du sport et administration internationale (agences sportives, analyse de données, organisations internationales)",
            es: "Industria del deporte y administración internacional (agencias deportivas, análisis de datos, organismos internacionales)",
          }),
          body: pick(locale, {
            ko: "AI 기반 경기 분석 솔루션을 다루는 스포츠 테크부터 글로벌 투어 운영, 국제 스포츠 기구 행정에 이르기까지, 현장 경험과 어학 능력을 함께 갖춘 인재의 가치는 매우 높습니다.",
            en: "From sports tech that handles AI-based match-analysis solutions to the operation of global tours and the administration of international sports bodies, the value of talent that combines on-the-ground experience with language skills is very high.",
            zh: "从处理基于 AI 的赛事分析方案的体育科技，到全球巡回赛运营、国际体育机构行政，兼具现场经验与语言能力的人才，其价值都极为可观。",
            ja: "AIを活用した試合分析ソリューションを扱うスポーツテックから、グローバルツアーの運営、国際スポーツ機関の行政に至るまで、現場経験と語学力をあわせ持つ人材の価値は非常に高いものです。",
            it: "Dalla sports tech che gestisce soluzioni di analisi delle partite basate sull'AI, all'organizzazione di tour globali, fino all'amministrazione degli enti sportivi internazionali, il valore di un talento che unisce esperienza sul campo e competenze linguistiche è altissimo.",
            fr: "De la sports tech qui gère des solutions d'analyse de matchs fondées sur l'IA à l'organisation de circuits mondiaux et à l'administration des instances sportives internationales, la valeur d'un talent qui allie expérience de terrain et compétences linguistiques est très élevée.",
            es: "Desde la sports tech que maneja soluciones de análisis de partidos basadas en IA hasta la operación de giras globales y la administración de organismos deportivos internacionales, el valor de un talento que combina experiencia de campo con competencias lingüísticas es altísimo.",
          }),
        },
      ],
    },
    {
      heading: pick(locale, {
        ko: "4. 먼저 경험하고, 나중에 진로를 결정해도 늦지 않습니다",
        en: "4. Experience it first; it is never too late to decide on a path later",
        zh: "4. 先去体验，日后再决定方向也不晚",
        ja: "4. まず経験し、進路は後から決めても遅くありません",
        it: "4. Prima l'esperienza: non è mai troppo tardi per scegliere una strada in seguito",
        fr: "4. Faire l'expérience d'abord : il n'est jamais trop tard pour choisir sa voie ensuite",
        es: "4. Primero la experiencia: nunca es tarde para decidir el camino después",
      }),
      paras: [
        pick(locale, {
          ko: "테니스를 시작한다는 것은 어린 나이에 진로를 하나로 고정해 두는 일이 아닙니다. 아이가 어릴 때 테니스를 경험하며 재능과 성장을 쌓아 둔 뒤, 시간이 흐르면서 선수나 지도자는 물론이고 학업이나 다른 전문 분야로 진로를 선택하더라도 전혀 늦지 않습니다.",
          en: "To start tennis is not to lock a child's path into a single track at a young age. After a child experiences tennis early and builds up talent and growth, it is in no way too late to choose, as time goes on, a path as a player or coach, or just as well in academics or another professional field.",
          zh: "开始打网球，并不意味着在年幼时就把人生道路固定为唯一一条。孩子在年幼时体验网球、积累天赋与成长之后，随着时间推移，无论选择成为选手、教练，还是走向学业或其他专业领域，都丝毫不算晚。",
          ja: "テニスを始めるということは、幼い年齢で進路を一つに固定してしまうことではありません。子どもが幼いうちにテニスを経験し、才能と成長を積み重ねておけば、時間が経つなかで選手や指導者はもちろん、学業や別の専門分野へ進路を選んでも、まったく遅くはありません。",
          it: "Iniziare il tennis non significa fissare la strada di un bambino su un unico binario in tenera età. Dopo che il bambino ha sperimentato il tennis da piccolo e ha accumulato talento e crescita, non è affatto tardi per scegliere, con il passare del tempo, la via dell'atleta o dell'allenatore, così come quella degli studi o di un altro campo professionale.",
          fr: "Commencer le tennis, ce n'est pas enfermer dès le plus jeune âge la voie d'un enfant dans une seule direction. Après qu'un enfant a découvert le tennis tôt et accumulé talent et progrès, il n'est en rien trop tard pour choisir, au fil du temps, la voie du joueur ou de l'entraîneur, tout comme celle des études ou d'un autre domaine professionnel.",
          es: "Empezar a jugar al tenis no significa fijar el camino de un niño en una sola vía a temprana edad. Después de que el niño experimente el tenis de pequeño y acumule talento y crecimiento, no es en absoluto tarde para elegir, con el paso del tiempo, la vía del jugador o del entrenador, igual que la de los estudios u otro campo profesional.",
        }),
        pick(locale, {
          ko: "오히려 코트 위에서 스스로 판단하고 승복하며 부딪혀 본 경험은 아이가 어떤 길을 선택하든 그 안에서 실질적인 역량을 발휘하게 만드는 단단한 밑거름이 됩니다.",
          en: "On the contrary, the experience of judging for oneself, accepting the outcome, and meeting challenges head-on out on the court becomes the firm groundwork that lets a child exercise real capability within whatever path they choose.",
          zh: "相反，在球场上自主判断、坦然认输、迎难而上的经历，无论孩子选择哪条路，都会成为让他在其中发挥切实能力的坚实根基。",
          ja: "むしろ、コートの上で自ら判断し、結果を受け入れ、ぶつかってきた経験は、子どもがどんな道を選んでも、その中で実質的な力を発揮させる確かな土台になります。",
          it: "Al contrario, l'esperienza di giudicare da sé, accettare l'esito e affrontare le sfide in campo diventa la base solida che consente a un bambino di mettere a frutto capacità concrete in qualunque strada scelga.",
          fr: "Au contraire, l'expérience de juger par soi-même, d'accepter le résultat et d'affronter les difficultés sur le court devient le socle solide qui permet à un enfant de déployer des compétences concrètes dans la voie qu'il choisit, quelle qu'elle soit.",
          es: "Al contrario, la experiencia de juzgar por uno mismo, aceptar el resultado y afrontar los retos en la pista se convierte en la base sólida que permite al niño desplegar capacidades reales en cualquier camino que elija.",
        }),
        pick(locale, {
          ko: "이미 아이와 함께 코트에서의 성장을 선택하신 부모님들께서는 아이의 평생을 지탱할 가장 건강한 자산을 만들어주고 계신 것입니다. 그리고 이제 막 아이에게 새로운 경험을 열어줄지 고민하시는 부모님들께도, 테니스는 아이의 숨겨진 잠재력을 발견하는 좋은 시작이 될 수 있습니다.",
          en: "Parents who have already chosen, together with their child, to grow on the court are building the healthiest asset that will support their child for a lifetime. And for parents who are just now weighing whether to open a new experience for their child, tennis can be a wonderful beginning for discovering the child's hidden potential.",
          zh: "那些已经与孩子一同选择在球场上成长的父母，正是在为孩子打造一份足以支撑其一生的、最健康的财富。而对于那些刚刚在思考是否为孩子开启一段新体验的父母，网球同样可以成为发现孩子潜藏天赋的美好开端。",
          ja: "すでにお子さまとともにコートでの成長を選ばれた保護者の方々は、お子さまの一生を支える最も健やかな財産をつくっておられます。そして、いままさにお子さまへ新しい経験を開いてあげるべきか悩んでおられる保護者の方々にとっても、テニスはお子さまの隠れた可能性を見つける良い出発点になり得ます。",
          it: "I genitori che hanno già scelto, insieme al loro bambino, di crescere in campo stanno costruendo il patrimonio più sano, capace di sostenere il figlio per tutta la vita. E anche per i genitori che proprio ora stanno valutando se aprire una nuova esperienza al loro bambino, il tennis può essere un ottimo inizio per scoprirne il potenziale nascosto.",
          fr: "Les parents qui ont déjà choisi, avec leur enfant, de grandir sur le court bâtissent le capital le plus sain, celui qui soutiendra leur enfant toute sa vie. Et pour les parents qui, tout juste, se demandent s'ils vont ouvrir une nouvelle expérience à leur enfant, le tennis peut être un beau commencement pour révéler son potentiel caché.",
          es: "Los padres que ya han elegido, junto a su hijo, crecer en la pista están construyendo el activo más sano, el que sostendrá a su hijo toda la vida. Y para los padres que justo ahora sopesan si abrir una nueva experiencia a su hijo, el tenis puede ser un hermoso comienzo para descubrir su potencial oculto.",
        }),
      ],
    },
  ];

  const CLOSING = pick(locale, {
    ko: "GCM은 아이들이 테니스를 통해 스스로 생각하고, 결과에 승복하며, 더 넓은 세상과 소통하는 인재로 자랄 수 있도록 바르고 체계적인 교육 환경으로 함께하겠습니다.",
    en: "Through tennis, GCM will walk alongside your children with an upright, systematic educational environment so that they can grow into people who think for themselves, accept the outcome, and communicate with a wider world.",
    zh: "GCM 将以端正而系统的教育环境相伴，让孩子们通过网球成长为能够自主思考、坦然接受结果、并与更广阔世界沟通的人才。",
    ja: "GCMは、子どもたちがテニスを通じて自ら考え、結果を受け入れ、より広い世界と通じ合える人材へと育っていけるよう、正しく体系的な教育環境とともに歩んでまいります。",
    it: "Attraverso il tennis, GCM accompagnerà i vostri bambini con un ambiente educativo corretto e sistematico, perché possano crescere come persone che pensano con la propria testa, accettano l'esito e comunicano con un mondo più ampio.",
    fr: "À travers le tennis, GCM accompagnera vos enfants avec un environnement éducatif droit et structuré, afin qu'ils grandissent en personnes qui pensent par elles-mêmes, acceptent le résultat et communiquent avec un monde plus vaste.",
    es: "A través del tenis, GCM acompañará a sus hijos con un entorno educativo íntegro y sistemático, para que crezcan como personas que piensan por sí mismas, aceptan el resultado y se comunican con un mundo más amplio.",
  });

  const REFERENCES: string[] = [
    pick(locale, {
      ko: "세계경제포럼(WEF) 「미래 일자리 보고서(Future of Jobs Report 2025)」: 분석적 사고, 회복탄력성, 유연성과 민첩성, 리더십과 사회적 영향력 등을 미래의 핵심 직무 역량으로 제시한 보고서.",
      en: "World Economic Forum (WEF), 'Future of Jobs Report 2025': a report identifying analytical thinking, resilience, flexibility and agility, and leadership and social influence as core skills for the future of work.",
      zh: "世界经济论坛（WEF）《未来就业报告（Future of Jobs Report 2025）》：将分析性思维、抗挫折力、灵活性与敏捷性、领导力与社会影响力等列为未来核心职能力的报告。",
      ja: "世界経済フォーラム（WEF）「仕事の未来レポート（Future of Jobs Report 2025）」：分析的思考、回復力、柔軟性と機敏性、リーダーシップと社会的影響力などを、これからの核心的な職務能力として示した報告書。",
      it: "World Economic Forum (WEF), «Future of Jobs Report 2025»: un rapporto che individua il pensiero analitico, la resilienza, la flessibilità e l'agilità, la leadership e l'influenza sociale come competenze chiave per il futuro del lavoro.",
      fr: "Forum économique mondial (WEF), « Future of Jobs Report 2025 » : un rapport qui désigne la pensée analytique, la résilience, la flexibilité et l'agilité, le leadership et l'influence sociale comme compétences clés pour l'avenir du travail.",
      es: "Foro Económico Mundial (WEF), «Future of Jobs Report 2025»: un informe que señala el pensamiento analítico, la resiliencia, la flexibilidad y la agilidad, y el liderazgo y la influencia social como competencias clave para el futuro del trabajo.",
    }),
  ];

  return (
    <Section id="why-junior-tennis">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
          <Image
            src="/img/why-junior-tennis-hero.webp"
            alt={pick(locale, {
              ko: "코트 위의 유소년 선수가 날아오는 공의 궤적과 바운스 지점을 머릿속으로 예측하는 모습. 시선에서 뻗어 나간 분석선과 예측 궤적이 'Work Intelligence(실전 역량)'를 시각적으로 보여준다.",
              en: "A junior player on court mentally predicting the incoming ball's trajectory and bounce point, with analysis lines and a predicted flight arc extending from the gaze — a visual of 'Work Intelligence.'",
              zh: "球场上的青少年选手在脑中预测来球的轨迹与落点，从视线延伸出的分析线与预测弧线直观呈现出 'Work Intelligence（实战能力）'。",
              ja: "コート上のジュニア選手が、飛んでくるボールの軌道とバウンド地点を頭の中で予測する姿。視線から伸びる分析線と予測軌道が「Work Intelligence（実践力）」を視覚的に表す。",
              it: "Una giovane giocatrice in campo che prevede mentalmente la traiettoria e il punto di rimbalzo della palla in arrivo, con linee di analisi e un arco di volo previsto che partono dallo sguardo: una rappresentazione della 'Work Intelligence'.",
              fr: "Une jeune joueuse sur le court qui anticipe mentalement la trajectoire et le point de rebond de la balle, des lignes d'analyse et un arc de vol prévu partant de son regard : une image de la « Work Intelligence ».",
              es: "Una jugadora juvenil en la pista que predice mentalmente la trayectoria y el punto de bote de la pelota entrante, con líneas de análisis y un arco de vuelo previsto que parten de su mirada: una imagen de la 'Work Intelligence'.",
            })}
            width={1600}
            height={905}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full"
          />
        </div>

        <SectionHeading
          eyebrow="Why Junior Tennis"
          title={pick(locale, {
            ko: "AI 시대, 왜 테니스인가",
            en: "In the AI era, why tennis?",
            zh: "AI 时代，为何选择网球",
            ja: "AI時代、なぜテニスなのか",
            it: "Nell'era dell'AI, perché il tennis?",
            fr: "À l'ère de l'IA, pourquoi le tennis ?",
            es: "En la era de la IA, ¿por qué el tenis?",
          })}
          lead={pick(locale, {
            ko: "선수를 만들기 위해서가 아니라, 스스로 판단하고 결과에 승복하는 단단한 내면을 기르기 위해.",
            en: "Not to make a professional player, but to cultivate a steady inner strength that judges for itself and accepts the outcome.",
            zh: "不是为了培养职业选手，而是为了养成能够自主判断、坦然接受结果的坚实内心。",
            ja: "選手を育てるためではなく、自ら判断し、結果を受け入れる揺るがない内面を育むために。",
            it: "Non per formare un atleta professionista, ma per coltivare una solidità interiore che giudica da sé e accetta l'esito.",
            fr: "Non pour former un joueur professionnel, mais pour cultiver une solidité intérieure qui juge par elle-même et accepte le résultat.",
            es: "No para formar a un jugador profesional, sino para cultivar una firmeza interior que juzga por sí misma y acepta el resultado.",
          })}
        />

        <div className="mt-10 space-y-5">
          {INTRO.map((p) => (
            <p key={p} className="text-base leading-relaxed text-ink/85">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-14 space-y-14">
          {BLOCKS.map((b) => (
            <div key={b.heading}>
              <h3 className="break-keep font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                {b.heading}
              </h3>
              <div className="mt-5 space-y-5">
                {b.paras.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-ink/85">
                    {p}
                  </p>
                ))}
              </div>

              {b.careers ? (
                <ul className="mt-7 space-y-5 border-l-2 border-court/30 pl-5">
                  {b.careers.map((c) => (
                    <li key={c.label}>
                      <p className="font-semibold text-ink">{c.label}</p>
                      <p className="mt-1.5 text-base leading-relaxed text-ink/80">{c.body}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>

        <p className="mt-14 border-l-2 border-court pl-5 font-display text-lg font-semibold leading-relaxed text-ink">
          {CLOSING}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/kids" variant="court">
            {pick(locale, {
              ko: "키즈 커리큘럼",
              en: "Kids Curriculum",
              zh: "儿童课程",
              ja: "キッズ・カリキュラム",
              it: "Curriculum Kids",
              fr: "Programme Kids",
              es: "Currículo Kids",
            })}
          </Button>
          <Button href="/elite-program" variant="outline">
            {pick(locale, {
              ko: "엘리트 육성 커리큘럼",
              en: "Elite Development Curriculum",
              zh: "精英培养课程",
              ja: "エリート育成カリキュラム",
              it: "Curriculum di sviluppo d'élite",
              fr: "Programme de développement élite",
              es: "Currículo de desarrollo de élite",
            })}
          </Button>
          <Button href="/consulting" variant="outline">
            {pick(locale, {
              ko: "테니스로 대학진학",
              en: "College Admission Through Tennis",
              zh: "以网球升入大学",
              ja: "テニスで大学進学",
              it: "All'università con il tennis",
              fr: "À l'université grâce au tennis",
              es: "A la universidad con el tenis",
            })}
          </Button>
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-court">
            {pick(locale, {
              ko: "참고 자료",
              en: "References",
              zh: "参考资料",
              ja: "参考資料",
              it: "Riferimenti",
              fr: "Références",
              es: "Referencias",
            })}
          </p>
          <ul className="mt-4 space-y-3">
            {REFERENCES.map((r) => (
              <li key={r} className="text-sm leading-relaxed text-muted">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
