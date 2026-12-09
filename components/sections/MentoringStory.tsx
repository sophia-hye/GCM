import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

/**
 * 멘토 스토리 — 오희진의 성장 서사를 "줄글"이 아니라 좌우 교차 이미지 챕터로 시각화한다.
 * 실제 사진이 들어오기 전까지는 상징 지명 캡션이 담긴 플레이스홀더 프레임을 노출한다.
 * (실존 기관을 가짜 이미지로 꾸미지 않기 위해 임시 이미지는 생성하지 않는다. 사진 확보 시 chapter.image 에 public 경로만 채우면 된다.)
 */

type Chapter = {
  no: string;
  /** 상징 지명 태그 (학교명은 비공개) */
  place: I18nText;
  title: I18nText;
  body: I18nText;
  /** 실제 사진 public 경로. 비어 있으면 플레이스홀더 프레임을 보여준다. */
  image?: string;
  imageAlt: I18nText;
};

const CHAPTERS: Chapter[] = [
  {
    no: "01",
    image: "/img/mentoring/ch01.webp",
    place: {
      ko: "대한민국 · 명지대학교",
      en: "Korea · Myongji University",
      zh: "韩国 · 明知大学",
      ja: "韓国 · 明知大学",
      it: "Corea · Università Myongji",
      fr: "Corée · Université Myongji",
      es: "Corea · Universidad Myongji",
    },
    title: {
      ko: "코트 위에서 시작된 꿈, 그리고 첫 번째 선택",
      en: "A dream born on the court, and a first choice",
      zh: "始于球场的梦想，以及第一次选择",
      ja: "コートの上で生まれた夢、そして最初の選択",
      it: "Un sogno nato in campo e una prima scelta",
      fr: "Un rêve né sur le court, et un premier choix",
      es: "Un sueño nacido en la cancha y una primera elección",
    },
    body: {
      ko: "어린 시절 오빠와 함께 라켓을 잡았습니다. 세계적인 선수를 꿈꾸며 학교를 그만두고 아카데미에서 훈련했고, 구미시청 실업팀 선수로 뛰었습니다. 그러나 선수의 길이 전부가 아닐 수 있다는 고민 끝에, 명지대학교에 진학해 학업으로 방향을 틀었습니다. 제 첫 번째 큰 선택이었습니다.",
      en: "As a child, I picked up a racket alongside my brother. Dreaming of becoming a world-class player, I left school to train at an academy and competed for the Gumi City pro team. But after wondering whether being a player was truly my whole future, I entered Myongji University and turned toward my studies. It was my first big choice.",
      zh: "儿时，我和哥哥一起握起了球拍。怀着成为世界级选手的梦想，我离开学校在学院训练，并作为龟尾市厅实业队选手征战。然而在反复思量“选手之路是否就是人生的全部”之后，我进入明知大学，将方向转向学业。这是我第一个重大的选择。",
      ja: "幼い頃、兄とともにラケットを握りました。世界的な選手を夢見て学校をやめ、アカデミーで練習し、亀尾市庁の実業団選手としてプレーしました。けれど「選手の道がすべてではないかもしれない」と悩んだ末に、明知大学へ進み学業へと舵を切りました。私の最初の大きな選択でした。",
      it: "Da bambina presi in mano una racchetta insieme a mio fratello. Sognando di diventare una giocatrice di livello mondiale, lasciai la scuola per allenarmi in un'accademia e gareggiai per la squadra professionistica della città di Gumi. Ma dopo essermi chiesta se essere una giocatrice fosse davvero tutto il mio futuro, entrai all'Università Myongji e mi orientai verso gli studi. Fu la mia prima grande scelta.",
      fr: "Enfant, j'ai pris une raquette aux côtés de mon frère. Rêvant de devenir une joueuse de classe mondiale, j'ai quitté l'école pour m'entraîner dans une académie et j'ai joué pour l'équipe professionnelle de la ville de Gumi. Mais après m'être demandé si être joueuse était vraiment tout mon avenir, je suis entrée à l'université Myongji et je me suis tournée vers les études. Ce fut mon premier grand choix.",
      es: "De niña, tomé una raqueta junto a mi hermano. Soñando con ser una jugadora de clase mundial, dejé la escuela para entrenar en una academia y competí para el equipo profesional de la ciudad de Gumi. Pero tras preguntarme si ser jugadora era de verdad todo mi futuro, ingresé en la Universidad Myongji y me volqué en mis estudios. Fue mi primera gran elección.",
    },
    imageAlt: {
      ko: "테니스 선수로 뛰던 시절",
      en: "Her days competing as a tennis player",
      zh: "作为网球选手征战的时期",
      ja: "テニス選手としてプレーしていた頃",
      it: "I suoi anni da tennista agonista",
      fr: "Ses années de compétition comme joueuse de tennis",
      es: "Sus años compitiendo como tenista",
    },
  },
  {
    no: "02",
    image: "/img/mentoring/ch02.webp",
    place: {
      ko: "미국 · 한국인이 없던 캠퍼스",
      en: "United States · a campus with no Koreans",
      zh: "美国 · 没有韩国人的校园",
      ja: "アメリカ · 韓国人のいないキャンパス",
      it: "Stati Uniti · un campus senza coreani",
      fr: "États-Unis · un campus sans Coréens",
      es: "Estados Unidos · un campus sin coreanos",
    },
    title: {
      ko: "부모님의 선택: 100% 장학금, 한국인 없는 도시",
      en: "My parents' choice: a full scholarship, a city with no Koreans",
      zh: "父母的选择：全额奖学金，没有韩国人的城市",
      ja: "両親の選択：全額奨学金、韓国人のいない街",
      it: "La scelta dei miei genitori: borsa totale, una città senza coreani",
      fr: "Le choix de mes parents : une bourse complète, une ville sans Coréens",
      es: "La elección de mis padres: una beca completa, una ciudad sin coreanos",
    },
    body: {
      ko: "한국 대학에서 원하는 길을 찾기 어려웠던 저는 1년여간 영어에 매달려 미국 유학을 준비했습니다. 저는 한국인이 많은 대도시를 원했지만, 부모님은 달랐습니다. 화려함보다 학업에 집중할 수 있는 환경, 졸업 후 스스로 설 수 있는 기반을 먼저 보셨습니다. 그 선택의 끝에는 100% 장학금과 기숙사, 생활비, 교재 지원 그리고 끝까지 챙겨준 코치와 학과가 있었습니다. 좋은 환경과 올바른 지원이 한 사람의 성장을 어떻게 바꾸는지, 저는 그곳에서 배웠습니다.",
      en: "Struggling to find my path at a Korean university, I spent about a year immersed in English to prepare for study in the U.S. I wanted a big city full of Koreans — but my parents saw it differently. Before glamour, they looked for an environment where I could focus on learning and build a foundation to stand on my own after graduation. At the end of that choice waited a full scholarship, dormitory, living stipend and textbooks — and a coach and department that looked after me to the end. There I learned how deeply the right environment and the right support can change a person's growth.",
      zh: "在韩国的大学里难以找到想走的路，我花了约一年时间埋头学英语，准备赴美留学。我本想去韩国人多的大城市，父母却不同——比起光鲜，他们先考虑能让我专注学业的环境，以及毕业后能自立的根基。那个选择的尽头，等着我的是全额奖学金、宿舍、生活费与教材支持，还有一路悉心照料我的教练和学系。正是在那里，我体会到良好的环境与恰当的支持能如何深刻地改变一个人的成长。",
      ja: "韓国の大学で望む道を見つけにくかった私は、約1年間英語に打ち込み、アメリカ留学を準備しました。私は韓国人の多い大都市を望みましたが、両親は違いました。華やかさよりも、学業に集中できる環境、卒業後に自立できる基盤を先に見てくれたのです。その選択の先には、全額奨学金と寮、生活費、教材の支援、そして最後まで面倒を見てくれたコーチと学科がありました。良い環境と正しい支援が一人の成長をどれほど変えるのか、私はそこで学びました。",
      it: "Faticando a trovare la mia strada in un'università coreana, trascorsi circa un anno immersa nell'inglese per prepararmi a studiare negli Stati Uniti. Io volevo una grande città piena di coreani, ma i miei genitori la pensavano diversamente. Prima dello sfarzo, cercarono un ambiente in cui potessi concentrarmi sullo studio e costruire basi per reggermi da sola dopo la laurea. Al termine di quella scelta mi attendevano una borsa totale, alloggio, un sussidio e i libri, oltre a un coach e a un dipartimento che si presero cura di me fino in fondo. Lì imparai quanto profondamente l'ambiente giusto e il giusto sostegno possano cambiare la crescita di una persona.",
      fr: "Peinant à trouver ma voie dans une université coréenne, j'ai passé près d'un an plongée dans l'anglais pour préparer mes études aux États-Unis. Moi, je voulais une grande ville pleine de Coréens, mais mes parents voyaient les choses autrement. Avant le prestige, ils ont cherché un environnement où je pourrais me concentrer sur mes études et bâtir de quoi tenir debout seule après le diplôme. Au bout de ce choix m'attendaient une bourse complète, un logement, une allocation et les manuels, ainsi qu'un coach et un département qui ont veillé sur moi jusqu'au bout. Là, j'ai appris à quel point le bon environnement et le bon soutien peuvent changer la croissance d'une personne.",
      es: "Con dificultades para encontrar mi camino en una universidad coreana, pasé cerca de un año sumergida en el inglés para preparar mis estudios en EE. UU. Yo quería una gran ciudad llena de coreanos, pero mis padres lo veían distinto. Antes que el brillo, buscaron un entorno donde pudiera concentrarme en aprender y construir una base para valerme por mí misma tras graduarme. Al final de esa elección me esperaban una beca completa, residencia, una ayuda para vivir y los libros, además de un entrenador y un departamento que me cuidaron hasta el final. Allí aprendí cuán hondamente el entorno adecuado y el apoyo correcto pueden cambiar el crecimiento de una persona.",
    },
    imageAlt: {
      ko: "미국 대학 캠퍼스",
      en: "A U.S. university campus",
      zh: "美国大学校园",
      ja: "アメリカの大学キャンパス",
      it: "Un campus universitario statunitense",
      fr: "Un campus universitaire américain",
      es: "Un campus universitario estadounidense",
    },
  },
  {
    no: "03",
    image: "/img/mentoring/ch03.webp",
    place: {
      ko: "워싱턴 D.C. · JTCC 아카데미",
      en: "Washington D.C. · JTCC Academy",
      zh: "华盛顿特区 · JTCC 学院",
      ja: "ワシントンD.C. · JTCC アカデミー",
      it: "Washington D.C. · JTCC Academy",
      fr: "Washington D.C. · JTCC Academy",
      es: "Washington D.C. · JTCC Academy",
    },
    title: {
      ko: "각 분야 전문가 테니스 레슨생",
      en: "Tennis students who were experts in their own fields",
      zh: "各领域专家的网球学员",
      ja: "各分野の専門家だったテニスの教え子",
      it: "Allievi di tennis, esperti ciascuno nel proprio campo",
      fr: "Des élèves de tennis, experts dans leur propre domaine",
      es: "Alumnos de tenis, expertos cada uno en su campo",
    },
    body: {
      ko: "텍사스 오스틴의 테니스 아카데미에서 코치로 일했습니다. 제 레슨 코트에는 CEO와 교수, 유학생, 박사과정 학생까지 각 분야에서 자기 길을 개척한 분들이 찾아왔습니다. 그들을 가르치고 또 그들의 이야기를 들으며, 더 넓은 세상과 제 안에 잠재된 가능성을 새로운 시선으로 보게 되었습니다. 이후 워싱턴 D.C.로 옮겨, 프란시스 티아포가 어린 시절 훈련했던 JTCC 아카데미에서 코치로 일하며 새로운 전공 학위를 준비했습니다. 열정을 가지고 노력하면 새로운 길이 열리고, 미국 생활이 저에게 완전히 다른 차원의 기회가 될 수 있다는 것을 온전히 체감했습니다.",
      en: "I worked as a coach at a tennis academy in Austin, Texas. My lesson court drew CEOs, professors, international students and even doctoral candidates — people who had each carved out their own path in their field. Teaching them and listening to their stories, I came to see a wider world, and the possibilities latent within me, with fresh eyes. I then moved to Washington D.C., coaching at the JTCC academy where Frances Tiafoe trained as a boy, while preparing a new degree of my own. Passion and effort open new paths, and I felt fully for myself that life in America could become an entirely different dimension of opportunity.",
      zh: "我曾在德州奥斯汀的一所网球学院担任教练。来到我球课上的有CEO、教授、留学生，乃至博士生——他们都在各自的领域里开辟了自己的道路。在教他们、也听他们讲述的过程中，我开始以全新的目光看待更广阔的世界，以及自己内在潜藏的可能。随后我迁往华盛顿特区，在弗朗西斯·蒂亚福儿时训练过的JTCC学院执教，同时准备一个新的专业学位。怀着热情去努力，新的路便会打开——我也亲身而充分地体会到，美国的生活对我而言可以是一个完全不同层次的机遇。",
      ja: "テキサス州オースティンのテニスアカデミーでコーチをしていました。私のレッスンコートには、CEOや教授、留学生、博士課程の学生まで、それぞれの分野で自分の道を切り拓いた人たちが通ってきました。彼らを教え、その話に耳を傾けるなかで、より広い世界と、自分のなかに眠る可能性を新しい視点で見るようになりました。その後ワシントンD.C.へ移り、フランシス・ティアフォーが幼い頃に練習したJTCCアカデミーでコーチをしながら、新しい専攻の学位を準備しました。情熱を持って努力すれば新しい道が開け、アメリカでの生活が私にとってまったく別次元の機会になり得るということを、身をもって存分に体感しました。",
      it: "Ho lavorato come coach in un'accademia di tennis ad Austin, in Texas. Sul mio campo di lezione arrivavano amministratori delegati, professori, studenti internazionali e perfino dottorandi: persone che si erano ciascuna aperta la propria strada nel loro campo. Insegnando loro e ascoltando le loro storie, iniziai a vedere con occhi nuovi un mondo più ampio e le possibilità latenti dentro di me. Mi trasferii poi a Washington D.C., allenando nell'accademia JTCC dove Frances Tiafoe si allenava da ragazzo, mentre preparavo un nuovo titolo di studio. Con passione e impegno si aprono nuove strade, e ho sentito pienamente, in prima persona, che la vita in America poteva diventare una dimensione di opportunità del tutto diversa.",
      fr: "J'ai travaillé comme coach dans une académie de tennis à Austin, au Texas. Mon court de cours attirait des PDG, des professeurs, des étudiants étrangers et même des doctorants — des personnes qui s'étaient chacune tracé leur propre chemin dans leur domaine. En les enseignant et en écoutant leurs histoires, j'ai commencé à voir d'un œil neuf un monde plus vaste et les possibilités latentes en moi. Je me suis ensuite installée à Washington D.C., entraînant à l'académie JTCC où Frances Tiafoe s'entraînait enfant, tout en préparant un nouveau diplôme. Avec de la passion et des efforts, de nouvelles voies s'ouvrent, et j'ai pleinement ressenti, par moi-même, que la vie en Amérique pouvait devenir une tout autre dimension d'opportunités.",
      es: "Trabajé como entrenadora en una academia de tenis en Austin, Texas. A mi cancha de clases llegaban directores ejecutivos, profesores, estudiantes internacionales e incluso doctorandos: personas que se habían abierto cada una su propio camino en su campo. Al enseñarles y escuchar sus historias, empecé a ver con ojos nuevos un mundo más amplio y las posibilidades latentes dentro de mí. Luego me mudé a Washington D.C., entrenando en la academia JTCC donde Frances Tiafoe entrenó de niño, mientras preparaba un nuevo título. Con pasión y esfuerzo se abren nuevos caminos, y sentí plenamente, en carne propia, que la vida en América podía convertirse en una dimensión de oportunidades completamente distinta.",
    },
    imageAlt: {
      ko: "워싱턴 D.C.의 테니스 아카데미에서 코치로 활동",
      en: "Coaching at a tennis academy in Washington D.C.",
      zh: "在华盛顿特区的网球学院执教",
      ja: "ワシントンD.C.のテニスアカデミーでコーチとして活動",
      it: "Come coach in un'accademia di tennis a Washington D.C.",
      fr: "Coach dans une académie de tennis à Washington D.C.",
      es: "Como entrenadora en una academia de tenis en Washington D.C.",
    },
  },
  {
    no: "04",
    image: "/img/mentoring/ch04.webp",
    place: {
      ko: "워싱턴 D.C. · 조지타운 대학병원",
      en: "Washington D.C. · Georgetown University Hospital",
      zh: "华盛顿特区 · 乔治城大学医院",
      ja: "ワシントンD.C. · ジョージタウン大学病院",
      it: "Washington D.C. · Georgetown University Hospital",
      fr: "Washington D.C. · Georgetown University Hospital",
      es: "Washington D.C. · Hospital Universitario de Georgetown",
    },
    title: {
      ko: "미국에서 제2의 인생: 테니스를 통해 이룬 새로운 꿈",
      en: "A second life in America: a new dream realized through tennis",
      zh: "在美国的第二人生：通过网球实现的新梦想",
      ja: "アメリカでの第二の人生：テニスを通じて叶えた新しい夢",
      it: "Una seconda vita in America: un nuovo sogno realizzato grazie al tennis",
      fr: "Une seconde vie en Amérique : un nouveau rêve réalisé grâce au tennis",
      es: "Una segunda vida en América: un nuevo sueño logrado a través del tenis",
    },
    body: {
      ko: "차근차근 준비한 끝에 2024년부터 2026년까지 간호학과 과정을 마치고, 지금 저는 워싱턴 D.C. 조지타운 대학병원에서 간호사로 일하고 있습니다. 전공은 언젠가 든든한 엄마의 역할까지 해낼 수 있는, 전문성 있는 분야를 가장 우선으로 선택했습니다. 커리어 우먼이면서도 고연봉과 워라밸을 함께 누리는 지금의 삶에 매우 만족합니다. 이 모든 기회가 테니스를 통해 연결된 것이기에, 테니스는 제게 여전히 특별한 스포츠입니다. 지금도 제 베스트 프렌드인 남편, 그리고 가족과 함께할 수 있는 운동이기도 합니다. 제가 지금의 삶에서 행복을 느끼는 만큼, 많은 후배 선수들에게 — 또 취미로 시작한 테니스가 — 각자의 인생에서 다양한 기회로 이어지기를 소망합니다. 저처럼 미국에서 제2의 인생을 꿈꾸는 GCM 선수들을 응원합니다. 모든 길이 순탄하지는 않았지만, 그 하나하나의 경험이 오늘의 저를 만들었습니다. 앞으로는 오성국 대표 원장님을 포함한 GCM, 그리고 저와 같은 멘토가 미국에서도 함께 할 예정이니, 마음껏 꿈꾸셨으면 좋겠습니다.",
      en: "After preparing step by step, I completed my nursing degree between 2024 and 2026, and today I work as a nurse at Georgetown University Hospital in Washington D.C. For my major, I chose above all a field with real expertise — one that could one day let me be a dependable mother, too. As a career woman I'm very content with a life that pairs a well-paying profession with genuine work-life balance. Because all of these opportunities came connected through tennis, it remains a special sport to me. It's still something I can enjoy with my husband — my best friend — and my family. As happy as I am with my life now, I hope that for many younger players — and for tennis taken up as a hobby — the game becomes a doorway to all kinds of opportunities in their own lives. I'm cheering for every GCM player who, like me, dreams of a second life in America. Not every road was smooth, but each experience made me who I am. From here on, GCM — including Executive Director Oh Seong-gook — and mentors like me will be there with you in America too, so I hope you'll dream as big as you can.",
      zh: "一步一个脚印地准备，我在2024年至2026年间完成了护理专业的学习，如今在华盛顿特区的乔治城大学医院担任护士。在选择专业时，我首先看重的是一门真正具备专业性、将来也能让我胜任称职母亲角色的领域。身为职业女性，我对这份高薪又兼顾工作与生活平衡的生活非常满意。正因为这一切机会都是通过网球串联起来的，网球对我而言始终是一项特别的运动。它至今仍是我能和最好的朋友——我的丈夫，以及家人一同享受的运动。正如我对如今的生活感到幸福，我也衷心希望：对许多后辈选手，以及以兴趣起步的网球，这项运动都能成为通往各自人生中各种机会的大门。我为每一位像我一样、梦想在美国开启第二人生的GCM选手加油。并非每条路都平坦，但正是那一段段经历造就了今天的我。今后，包括吴成国代表院长在内的GCM，以及像我这样的导师，都将在美国与你同行，愿你尽情追梦。",
      ja: "一歩ずつ準備を重ね、2024年から2026年にかけて看護課程を修了し、今はワシントンD.C.のジョージタウン大学病院で看護師として働いています。専攻は、いつか頼れる母の役割も果たせるような、専門性のある分野を何よりも優先して選びました。キャリアウーマンでありながら、高収入とワークライフバランスを両立できる今の暮らしにとても満足しています。これらの機会はすべてテニスを通じてつながったものだからこそ、テニスは私にとって今も特別なスポーツです。今でも、親友である夫、そして家族と一緒に楽しめる運動でもあります。私が今の人生に幸せを感じているのと同じように、多くの後輩選手に——そして趣味として始めたテニスが——それぞれの人生でさまざまな機会につながっていくことを願っています。私と同じように、アメリカで第二の人生を夢見るGCMの選手たちを応援します。すべての道が平坦だったわけではありませんが、その一つひとつの経験が今の私をつくりました。これからは、オ・ソングク代表院長を含むGCM、そして私のようなメンターがアメリカでも共に歩んでいきますから、思いきり夢を描いてほしいと思います。",
      it: "Preparandomi passo dopo passo, ho completato il percorso in infermieristica tra il 2024 e il 2026 e oggi lavoro come infermiera al Georgetown University Hospital di Washington D.C. Per la specializzazione scelsi prima di tutto un campo con una vera professionalità, che un giorno mi avrebbe permesso anche di essere una madre su cui contare. Pur essendo una donna in carriera, sono molto soddisfatta di una vita che unisce una professione ben retribuita a un reale equilibrio tra lavoro e vita privata. Poiché tutte queste opportunità sono nate attraverso il tennis, esso resta per me uno sport speciale. È ancora qualcosa che posso vivere con mio marito — il mio migliore amico — e con la mia famiglia. Felice come sono della mia vita di oggi, spero che per molti giovani giocatori — e per il tennis iniziato come hobby — questo sport diventi una porta verso ogni genere di opportunità nella loro vita. Faccio il tifo per ogni atleta di GCM che, come me, sogna una seconda vita in America. Non tutte le strade furono lisce, ma ogni esperienza mi ha reso ciò che sono. D'ora in poi GCM — incluso il direttore esecutivo Oh Seong-gook — e mentori come me saranno con voi anche in America, perciò spero che sogniate in grande.",
      fr: "En me préparant pas à pas, j'ai achevé mon cursus en soins infirmiers entre 2024 et 2026, et aujourd'hui je suis infirmière au Georgetown University Hospital à Washington D.C. Pour ma spécialité, j'ai avant tout choisi un domaine réellement professionnel, qui me permettrait un jour d'être aussi une mère sur qui compter. Tout en étant une femme de carrière, je suis très satisfaite d'une vie qui allie une profession bien rémunérée à un véritable équilibre entre vie professionnelle et vie privée. Comme toutes ces opportunités sont nées grâce au tennis, il reste pour moi un sport particulier. C'est encore quelque chose que je peux partager avec mon mari — mon meilleur ami — et ma famille. Aussi heureuse que je sois de ma vie aujourd'hui, j'espère que pour beaucoup de jeunes joueurs — et pour le tennis commencé en loisir — ce sport deviendra une porte vers toutes sortes d'opportunités dans leur vie. Je soutiens chaque joueur de GCM qui, comme moi, rêve d'une seconde vie en Amérique. Toutes les routes n'ont pas été faciles, mais chaque expérience a fait de moi ce que je suis. Désormais, GCM — y compris le directeur exécutif Oh Seong-gook — et des mentors comme moi seront à vos côtés en Amérique aussi, alors j'espère que vous rêverez sans limites.",
      es: "Preparándome paso a paso, completé la carrera de enfermería entre 2024 y 2026 y hoy trabajo como enfermera en el Hospital Universitario de Georgetown, en Washington D.C. Para mi especialidad elegí, ante todo, un campo con verdadera profesionalidad, que algún día también me permitiera ser una madre en quien confiar. Aun siendo una mujer de carrera, estoy muy satisfecha con una vida que une una profesión bien remunerada a un verdadero equilibrio entre el trabajo y la vida personal. Como todas estas oportunidades surgieron a través del tenis, sigue siendo para mí un deporte especial. Es algo que todavía puedo compartir con mi esposo — mi mejor amigo — y mi familia. Tan feliz como estoy con mi vida actual, deseo que, para muchos jóvenes jugadores — y para el tenis iniciado como afición —, este deporte se convierta en una puerta hacia toda clase de oportunidades en su vida. Animo a cada jugador de GCM que, como yo, sueña con una segunda vida en América. No todos los caminos fueron fáciles, pero cada experiencia me hizo quien soy. De ahora en adelante, GCM — incluido el director ejecutivo Oh Seong-gook — y mentores como yo estarán contigo también en América, así que espero que sueñes sin límites.",
    },
    imageAlt: {
      ko: "조지타운 대학병원 간호사로 근무하는 현재",
      en: "Now working as a nurse at Georgetown University Hospital",
      zh: "如今在乔治城大学医院担任护士",
      ja: "現在、ジョージタウン大学病院で看護師として勤務",
      it: "Oggi infermiera al Georgetown University Hospital",
      fr: "Aujourd'hui infirmière au Georgetown University Hospital",
      es: "Hoy enfermera en el Hospital Universitario de Georgetown",
    },
  },
];

/** 사진이 들어오기 전까지 자리를 지키는 프레임. src 가 있으면 실제 사진으로 교체. */
function StoryFrame({
  src,
  alt,
  place,
  priority = false,
}: {
  src?: string;
  alt: string;
  place: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line bg-court-deep shadow-xl ring-1 ring-black/5">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-court-gradient px-6 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.28em] text-white/60">
            {place}
          </span>
          <span className="h-px w-12 bg-white/25" aria-hidden />
          <span className="text-[11px] font-medium tracking-wide text-white/45">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}

export async function MentoringStory() {
  const locale = await getLocale();
  const t = (b: I18nText) => pick(locale, b);

  return (
    <>
      {/* 인트로 — 화자 소개 */}
      <Section id="mentoring-story">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="GCM Mentoring"
            title={pick(locale, {
              ko: "한 선수의 미래를 함께 설계하는 일",
              en: "Designing a player's future, together",
              zh: "与您一同设计一位球员的未来",
              ja: "一人の選手の未来を、共に設計すること",
              it: "Progettare insieme il futuro di un giocatore",
              fr: "Concevoir ensemble l'avenir d'un joueur",
              es: "Diseñar juntos el futuro de un jugador",
            })}
            lead={pick(locale, {
              ko: "중1 때부터 아카데미 소속으로 테니스 훈련을 받으며 워싱턴 D.C.에서 영주권을 받기까지 — GCM 멘토링이 함께한 오희진 선수의 성장 이야기입니다.",
              en: "From training in tennis as an academy member since her first year of middle school to earning permanent residency in Washington, D.C. — the growth story of Oh Hee-jin, walked together with GCM mentoring.",
              zh: "从初中一年级起便作为学院成员接受网球训练，直到在华盛顿特区获得永久居留权——这是在GCM陪伴下，吴熙珍一路成长的故事。",
              ja: "中学1年からアカデミー所属としてテニスの訓練を受け、ワシントンD.C.で永住権を得るまで——GCMのメンタリングが共に歩んだオ・ヒジンの成長物語です。",
              it: "Dall'allenarsi a tennis come membro dell'accademia fin dalla prima media fino a ottenere la residenza permanente a Washington D.C.: la storia di crescita di Oh Hee-jin, percorsa insieme al mentoring di GCM.",
              fr: "De l'entraînement au tennis comme membre de l'académie dès la première année de collège jusqu'à l'obtention de la résidence permanente à Washington D.C. : l'histoire de la croissance d'Oh Hee-jin, parcourue avec le mentorat de GCM.",
              es: "Desde entrenar tenis como miembro de la academia desde primero de secundaria hasta obtener la residencia permanente en Washington D.C.: la historia de crecimiento de Oh Hee-jin, recorrida junto al mentoring de GCM.",
            })}
          />
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-court/25 border-l-4 border-l-court bg-court/[0.07] px-6 py-5 shadow-sm sm:px-8 sm:py-6">
            <p className="break-keep text-base font-semibold leading-relaxed text-ink sm:text-lg">
            {pick(locale, {
              ko: "“안녕하세요. 저는 지금 미국 워싱턴 D.C. 조지타운 대학병원에서 간호사로 일하는 오희진입니다. GCM 오성국 대표 원장님의 동생이기도 합니다.”",
              en: "“Hello. I'm Oh Hee-jin, now working as a nurse at Georgetown University Hospital in Washington, D.C. I'm also the younger sibling of GCM's executive director, Oh Seong-gook.”",
              zh: "“您好，我是吴熙珍，现在在美国华盛顿特区的乔治城大学医院担任护士，也是GCM吴成国代表院长的妹妹。”",
              ja: "“こんにちは。私は今、アメリカ・ワシントンD.C.のジョージタウン大学病院で看護師として働くオ・ヒジンです。GCMオ・ソングク代表院長の妹でもあります。”",
              it: "“Salve. Sono Oh Hee-jin, oggi infermiera al Georgetown University Hospital di Washington D.C. Sono anche la sorella minore del direttore esecutivo di GCM, Oh Seong-gook.”",
              fr: "“Bonjour. Je suis Oh Hee-jin, aujourd'hui infirmière au Georgetown University Hospital à Washington D.C. Je suis aussi la jeune sœur du directeur exécutif de GCM, Oh Seong-gook.”",
              es: "“Hola. Soy Oh Hee-jin, hoy enfermera en el Hospital Universitario de Georgetown, en Washington D.C. También soy la hermana menor del director ejecutivo de GCM, Oh Seong-gook.”",
            })}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
          <Image
            src="/img/mentoring/hero.webp"
            alt={pick(locale, {
              ko: "간호사가 된 오희진이 청진기를 들고 있는 모습",
              en: "Oh Hee-jin, now a nurse, holding a stethoscope",
              zh: "成为护士的吴熙珍手持听诊器",
              ja: "看護師となったオ・ヒジンが聴診器を手にしている様子",
              it: "Oh Hee-jin, oggi infermiera, con uno stetoscopio in mano",
              fr: "Oh Hee-jin, aujourd'hui infirmière, tenant un stéthoscope",
              es: "Oh Hee-jin, hoy enfermera, sosteniendo un estetoscopio",
            })}
            width={2000}
            height={1333}
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto w-full"
          />
        </div>
      </Section>

      {/* 챕터 — 좌우 교차 미디어 */}
      <Section compact className="pt-0">
        <div className="mx-auto flex max-w-5xl flex-col gap-16 sm:gap-24">
          {CHAPTERS.map((c, i) => (
            <div
              key={c.no}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <StoryFrame
                  src={c.image}
                  alt={t(c.imageAlt)}
                  place={t(c.place)}
                  priority={i === 0}
                />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-court-bright">
                  {c.no} · {t(c.place)}
                </p>
                <h3 className="mt-3 break-keep font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
                  {t(c.title)}
                </h3>
                <p className="mt-4 break-keep text-[15px] leading-relaxed text-muted">
                  {t(c.body)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 테마 풀쿼트 — 부모의 선택이 아이의 인생을 바꾼다 */}
      <section className="relative overflow-hidden bg-court-gradient py-24 text-white sm:py-36">
        {/* 부모가 아이 손을 잡고 일출을 향해 난 길을 함께 걷는 장면 — '부모의 선택이 문을 연다' 배경 */}
        <Image
          src="/img/mentoring/parent-choice.webp"
          alt="부모가 아이의 손을 잡고 일출을 향해 난 길을 함께 걸어가는 모습"
          fill
          sizes="100vw"
          className="pointer-events-none select-none object-cover object-center"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="break-keep font-display text-2xl font-bold leading-snug drop-shadow-sm sm:text-4xl">
            {pick(locale, {
              ko: "자녀에게 ‘미래의 기회’를 만드는 것은, 지금 부모님의 선택입니다.",
              en: "What creates a child's future opportunities is a parent's choice, made today.",
              zh: "为孩子创造‘未来的机会’的，是父母此刻的选择。",
              ja: "子どもに‘未来の機会’をつくるのは、今の親の選択です。",
              it: "A creare le ‘opportunità future’ di un figlio è la scelta che un genitore compie oggi.",
              fr: "Ce qui crée les « opportunités d'avenir » d'un enfant, c'est le choix que fait un parent aujourd'hui.",
              es: "Lo que crea las ‘oportunidades futuras’ de un hijo es la elección que un padre toma hoy.",
            })}
          </p>
          <p className="mx-auto mt-6 max-w-2xl break-keep leading-relaxed text-white/90 drop-shadow-sm">
            {pick(locale, {
              ko: "한국인이 없는 환경을 선택한 것은 부모님의 판단이었습니다. 그리고 그 한 번의 선택이, 장학생의 기회를 대학병원 간호사에 이르는 완전히 다른 인생으로 바꾸었습니다. 지금 부모님께서 내리시는 결정이, 수많은 기회로 한 아이의 인생을 다르게 만듭니다.",
              en: "Choosing an environment with no Koreans was the parents' decision. And that single choice turned a scholarship opportunity into an entirely different life — all the way to a university-hospital nurse. The decision parents make today reshapes a child's life through countless opportunities.",
              zh: "选择一个没有韩国人的环境，是父母的决定。正是那一次选择，把一个奖学金的机会，变成了直至大学医院护士的截然不同的人生。父母此刻所做的决定，会以无数机会改变一个孩子的人生。",
              ja: "韓国人のいない環境を選んだのは、親の判断でした。そしてその一度の選択が、奨学生としての機会を、大学病院の看護師に至るまったく別の人生へと変えました。今、親が下す決断が、数えきれない機会となって一人の子どもの人生を変えていきます。",
              it: "Scegliere un ambiente senza coreani fu la decisione dei genitori. E quell'unica scelta trasformò l'opportunità di una borsa di studio in una vita del tutto diversa, fino a diventare infermiera in un ospedale universitario. La decisione che i genitori prendono oggi ridisegna la vita di un figlio attraverso infinite opportunità.",
              fr: "Choisir un environnement sans Coréens fut la décision des parents. Et ce seul choix a transformé l'opportunité d'une bourse en une vie tout autre, jusqu'à devenir infirmière dans un hôpital universitaire. La décision que les parents prennent aujourd'hui remodèle la vie d'un enfant à travers d'innombrables opportunités.",
              es: "Elegir un entorno sin coreanos fue la decisión de los padres. Y esa única elección convirtió la oportunidad de una beca en una vida completamente distinta, hasta llegar a ser enfermera en un hospital universitario. La decisión que los padres toman hoy transforma la vida de un hijo a través de innumerables oportunidades.",
            })}
          </p>
        </div>
      </section>

      {/* 원장 멘토십 강조 */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-court-bright">
            {pick(locale, {
              ko: "유학은 출발점이지, 종착점이 아닙니다",
              en: "Study abroad is a starting point, not a destination",
              zh: "留学是起点，而非终点",
              ja: "留学は出発点であって、終着点ではありません",
              it: "Studiare all'estero è un punto di partenza, non un traguardo",
              fr: "Étudier à l'étranger est un point de départ, pas une destination",
              es: "Estudiar fuera es un punto de partida, no un destino",
            })}
          </p>
          <h2 className="mt-4 break-keep font-display text-2xl font-bold leading-tight text-ink sm:text-4xl">
            {pick(locale, {
              ko: "왜 오성국 대표 원장인가",
              en: "Why Executive Director Oh Seong-gook",
              zh: "为什么是吴成国代表院长",
              ja: "なぜオ・ソングク代表院長なのか",
              it: "Perché il direttore esecutivo Oh Seong-gook",
              fr: "Pourquoi le directeur exécutif Oh Seong-gook",
              es: "Por qué el director ejecutivo Oh Seong-gook",
            })}
          </h2>
          <div className="mt-6 space-y-5 break-keep text-[15px] leading-relaxed text-muted">
            <p>
              {pick(locale, {
                ko: "2017년 1월부터 시작된 미국 생활이 벌써 10년차입니다. 현지에서도 많은 유학생이 학업을 끝까지 잇지 못하고 돌아갑니다. 그 이유 중 하나는, 낯선 환경에서도 계속 동기를 부여하고 가능성을 믿어 주는 멘토의 부재입니다. 언어·학업·운동·장학금 유지·생활 관리까지 — 혼자 감당하기엔 큰 부담이라는 것을, 제가 직접 겪었기에 온전히 공감합니다.",
                en: "My life in America, which began in January 2017, is already in its tenth year. Even here, many international students return home without finishing their studies. One reason is the absence of a mentor who keeps motivating them and believing in their potential, even in an unfamiliar place. Language, academics, athletics, keeping a scholarship, managing daily life — I know firsthand how heavy a burden that is to carry alone, so I understand it completely.",
                zh: "从2017年1月开始的美国生活，如今已是第十个年头。即便在当地，也有许多留学生没能坚持完成学业便返回。原因之一，是缺少一位在陌生环境中仍不断给予动力、相信你潜力的导师。语言、学业、训练、维持奖学金、生活管理——独自承担是多么沉重的负担，我亲身经历过，所以能够完全感同身受。",
                ja: "2017年1月から始まったアメリカでの生活は、もう10年目です。現地でも、多くの留学生が学業を最後まで続けられずに帰っていきます。その理由の一つが、慣れない環境でも動機を与え続け、可能性を信じてくれるメンターの不在です。言語・学業・運動・奨学金の維持・生活管理まで——一人で抱えるには大きな負担だということを、私自身が経験したからこそ、心から共感できます。",
                it: "La mia vita in America, iniziata nel gennaio 2017, è già al suo decimo anno. Anche qui, molti studenti internazionali tornano a casa senza finire gli studi. Una ragione è l'assenza di un mentore che, anche in un ambiente estraneo, continui a motivarli e a credere nel loro potenziale. Lingua, studio, sport, mantenere la borsa, gestire la vita quotidiana: so per esperienza diretta quanto sia pesante portarlo da soli, perciò lo comprendo pienamente.",
                fr: "Ma vie en Amérique, commencée en janvier 2017, en est déjà à sa dixième année. Même ici, beaucoup d'étudiants étrangers rentrent chez eux sans achever leurs études. L'une des raisons est l'absence d'un mentor qui, même dans un environnement inconnu, continue de les motiver et de croire en leur potentiel. Langue, études, sport, maintien de la bourse, gestion du quotidien : je sais d'expérience à quel point ce fardeau est lourd à porter seul, c'est pourquoi je le comprends pleinement.",
                es: "Mi vida en América, que comenzó en enero de 2017, ya está en su décimo año. Incluso aquí, muchos estudiantes internacionales regresan a casa sin terminar sus estudios. Una razón es la ausencia de un mentor que, aun en un entorno desconocido, siga motivándolos y creyendo en su potencial. Idioma, estudios, deporte, mantener la beca, gestionar la vida diaria: sé por experiencia propia lo pesada que es esa carga a solas, por eso lo comprendo por completo.",
              })}
            </p>
            <p>
              {pick(locale, {
                ko: "그 모든 어려움을 겪던 그때, 저보다 제 상황을 객관적으로 바라보며 멘토가 되어 주신 분이 바로 제 오빠, 오성국 대표 원장님입니다. GCM이 믿는 멘토링은 자녀를 해외로 ‘보내는’ 데서 끝나지 않습니다. 오히려 그때부터가 ‘시작’입니다. 지속적인 동기부여와 학업·진로 코칭·멘토링으로 어떤 순간에도 곁을 지키며, 스스로 선택한 길에서 끝내 꿈을 이룰 수 있도록 끝까지 함께합니다.",
                en: "Through all of those hardships, the one who saw my situation more objectively than I could and became my mentor was my own brother, Executive Director Oh Seong-gook. The mentoring GCM believes in does not end with 'sending' a child abroad — that is where it 'begins.' With constant encouragement and coaching for academics and career, it stays beside each student through every moment, walking with them all the way, until they realize their dream on the path they chose.",
                zh: "在经历那一切艰难的时候，比我更客观地看待我处境、成为我导师的，正是我的哥哥——吴成国代表院长。GCM所信奉的导师之道，并不止于把孩子‘送’出国。恰恰是从那一刻起，才是‘开始’。通过持续的激励，以及学业与前程的辅导和陪伴，在任何时刻都守在身旁——陪他们走到最后，直到在自己选择的路上实现梦想。",
                ja: "そのすべての困難を経験していたとき、私自身よりも私の状況を客観的に見つめ、メンターになってくれたのが、ほかでもない兄のオ・ソングク代表院長です。GCMが信じるメンタリングは、子どもを海外へ‘送り出す’ことで終わりません。むしろ、そこからが‘始まり’です。絶え間ない動機づけと、学業・進路のコーチングやメンタリングで、どんな瞬間も傍らを守り、自ら選んだ道で最後まで夢を叶えられるよう、ともに歩み続けます。",
                it: "In mezzo a tutte quelle difficoltà, chi seppe guardare la mia situazione più obiettivamente di me stessa e divenne il mio mentore fu proprio mio fratello, il direttore esecutivo Oh Seong-gook. Il mentoring in cui GCM crede non finisce con il 'mandare' un figlio all'estero: è proprio da lì che 'comincia'. Con una motivazione costante e un accompagnamento per studio e carriera, resta accanto a ogni studente in ogni momento, camminando con lui fino in fondo, finché non realizza il suo sogno sulla strada che ha scelto.",
                fr: "Au milieu de toutes ces épreuves, celui qui a su regarder ma situation plus objectivement que moi-même et est devenu mon mentor, c'est justement mon frère, le directeur exécutif Oh Seong-gook. Le mentorat auquel GCM croit ne s'arrête pas à « envoyer » un enfant à l'étranger : c'est précisément là que tout « commence ». Par une motivation constante et un accompagnement pour les études et l'orientation, il reste auprès de chaque élève à chaque instant, marchant avec lui jusqu'au bout, jusqu'à ce qu'il réalise son rêve sur la voie qu'il a choisie.",
                es: "En medio de todas esas dificultades, quien supo mirar mi situación con más objetividad que yo misma y se convirtió en mi mentor fue precisamente mi hermano, el director ejecutivo Oh Seong-gook. El mentoring en el que GCM cree no termina con 'enviar' a un hijo al extranjero: es justo ahí donde 'comienza'. Con una motivación constante y acompañamiento en los estudios y la carrera, permanece junto a cada estudiante en todo momento, caminando con él hasta el final, hasta que cumple su sueño en el camino que eligió.",
              })}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/about#about" variant="court">
              {pick(locale, {
                ko: "설립 배경 보러가기",
                en: "See our founding background",
                zh: "查看创立背景",
                ja: "設立の背景を見る",
                it: "Scopri le nostre origini",
                fr: "Découvrir nos origines",
                es: "Ver nuestros orígenes",
              })}
            </Button>
            <Button href="/consulting" variant="outline">
              {pick(locale, {
                ko: "컨설팅 상담 신청",
                en: "Request a consulting session",
                zh: "申请咨询",
                ja: "コンサル相談を申し込む",
                it: "Richiedi una consulenza",
                fr: "Demander une consultation",
                es: "Solicitar una asesoría",
              })}
            </Button>
          </div>
        </div>
      </Section>

      {/* 여정 앨범 — 테니스에서 간호까지의 순간들 */}
      <Section compact>
        <div className="mx-auto max-w-5xl">
          <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-court-bright">
            {pick(locale, {
              ko: "여정의 순간들",
              en: "Moments from the journey",
              zh: "旅程中的瞬间",
              ja: "旅の瞬間",
              it: "Momenti del percorso",
              fr: "Moments du parcours",
              es: "Momentos del camino",
            })}
          </p>
          <h2 className="mt-3 break-keep font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
            {pick(locale, {
              ko: "코트에서 간호까지, 함께 걸은 길",
              en: "From the court to nursing, a path walked together",
              zh: "从球场到护理，一同走过的路",
              ja: "コートから看護まで、共に歩んだ道",
              it: "Dal campo all'assistenza infermieristica, una strada percorsa insieme",
              fr: "Du court aux soins infirmiers, un chemin parcouru ensemble",
              es: "De la cancha a la enfermería, un camino recorrido juntos",
            })}
          </h2>

          <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
            {[
              { src: "/img/mentoring/album-3.webp", w: 1200, h: 675 },
              { src: "/img/mentoring/album-1.webp", w: 1125, h: 2000 },
              { src: "/img/mentoring/album-4.webp", w: 748, h: 496 },
              { src: "/img/mentoring/album-2.webp", w: 1200, h: 1511 },
              { src: "/img/mentoring/album-5.webp", w: 1200, h: 800 },
            ].map((img) => (
              <div
                key={img.src}
                className="overflow-hidden rounded-2xl border border-line bg-court-deep"
              >
                <Image
                  src={img.src}
                  alt={pick(locale, {
                    ko: "오희진의 성장 여정 사진",
                    en: "A photo from Oh Hee-jin's growth journey",
                    zh: "吴熙珍成长旅程中的一张照片",
                    ja: "オ・ヒジンの成長の旅の一枚",
                    it: "Una foto del percorso di crescita di Oh Hee-jin",
                    fr: "Une photo du parcours d'Oh Hee-jin",
                    es: "Una foto del camino de crecimiento de Oh Hee-jin",
                  })}
                  width={img.w}
                  height={img.h}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 마무리 CTA */}
      <Section tone="muted">
        <div className="mx-auto max-w-2xl text-center">
          <p className="break-keep font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
            {pick(locale, {
              ko: "“한 아이의 미래가 걸린 문제입니다.”",
              en: "“A child's whole future is at stake.”",
              zh: "“这关乎一个孩子的未来。”",
              ja: "“一人の子どもの未来がかかった問題です。”",
              it: "“È in gioco l'intero futuro di un bambino.”",
              fr: "“C'est tout l'avenir d'un enfant qui est en jeu.”",
              es: "“Está en juego todo el futuro de un niño.”",
            })}
          </p>
          <p className="mt-4 break-keep leading-relaxed text-muted">
            {pick(locale, {
              ko: "다음 이야기의 주인공은 당신의 아이일 수 있습니다. 유학의 출발부터 그 너머의 성장까지, GCM이 끝까지 함께 설계하겠습니다.",
              en: "The hero of the next story could be your child. From the start of study abroad to the growth beyond it, GCM will design the whole path with you.",
              zh: "下一个故事的主角，或许就是您的孩子。从留学的起点到其后的成长，GCM将与您一同规划全程。",
              ja: "次の物語の主人公は、あなたのお子さまかもしれません。留学の出発から、その先の成長まで、GCMが最後まで共に設計します。",
              it: "Il protagonista della prossima storia potrebbe essere tuo figlio. Dall'inizio dello studio all'estero alla crescita oltre di esso, GCM progetterà con te l'intero percorso.",
              fr: "Le héros de la prochaine histoire pourrait être votre enfant. Du début des études à l'étranger à la croissance au-delà, GCM concevra tout le parcours avec vous.",
              es: "El protagonista de la próxima historia podría ser tu hijo. Desde el inicio de los estudios en el extranjero hasta el crecimiento más allá, GCM diseñará todo el camino contigo.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/consulting" variant="court">
              {pick(locale, {
                ko: "유학 · 멘토링 상담 신청",
                en: "Request study-abroad & mentoring consultation",
                zh: "申请留学 · 导师咨询",
                ja: "留学 · メンタリング相談を申し込む",
                it: "Richiedi una consulenza di studio e mentoring",
                fr: "Demander un conseil études & mentorat",
                es: "Solicitar asesoría de estudios y mentoring",
              })}
            </Button>
            <Button href="/gcm-story" variant="outline">
              {pick(locale, {
                ko: "GCM 스토리",
                en: "GCM Story",
                zh: "GCM 故事",
                ja: "GCM ストーリー",
                it: "La storia di GCM",
                fr: "L'histoire de GCM",
                es: "La historia de GCM",
              })}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
