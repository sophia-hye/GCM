import { Section, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

/**
 * Consulting 다크 히어로("잘 설계해야 성장합니다") 바로 위에 들어가는 오프닝 에세이.
 * "ONE SPORT. MANY POSSIBILITIES." 서사와 오희진 멘토 사례 버튼으로 마무리한다.
 */
export async function ConsultingOpening() {
  const locale = await getLocale();
  const t = (b: I18nText) => pick(locale, b);

  const lead: I18nText = {
    ko: "기회는 우연히 찾아오지 않습니다. 준비된 역량이 기회를 현실로 만듭니다.",
    en: "Opportunity doesn't arrive by chance. Prepared ability turns opportunity into reality.",
    zh: "机会从不偶然降临。有准备的能力，才能把机会变成现实。",
    ja: "機会は偶然には訪れません。備えられた力が、機会を現実に変えます。",
    it: "L'opportunità non arriva per caso. È la capacità preparata a trasformarla in realtà.",
    fr: "L'opportunité n'arrive pas par hasard. C'est une compétence préparée qui la rend réelle.",
    es: "La oportunidad no llega por casualidad. La capacidad preparada la convierte en realidad.",
  };

  const parasA: I18nText[] = [
    {
      ko: "테니스를 가르치는 이유는 꼭 선수를 만들기 위해서가 아닙니다.",
      en: "We teach tennis not only to create players.",
      zh: "我们教网球，并不只是为了培养选手。",
      ja: "テニスを教える理由は、必ずしも選手を育てるためだけではありません。",
      it: "Insegniamo tennis non solo per formare atleti.",
      fr: "Nous enseignons le tennis non pas seulement pour former des joueurs.",
      es: "Enseñamos tenis no solo para formar jugadores.",
    },
    {
      ko: "코트 위에서 스스로 판단하고, 실패해도 다시 도전하며, 자신의 선택과 결과에 책임지는 경험.",
      en: "The experience of judging for yourself on court, trying again after failure, and owning your choices and their results.",
      zh: "在球场上自主判断、失败后再次挑战、为自己的选择与结果负责的经历。",
      ja: "コート上で自ら判断し、失敗しても再び挑戦し、自分の選択と結果に責任を持つ経験。",
      it: "L'esperienza di decidere da soli in campo, riprovare dopo un fallimento e assumersi le proprie scelte e i loro esiti.",
      fr: "L'expérience de décider par soi-même sur le court, de réessayer après l'échec et d'assumer ses choix et leurs résultats.",
      es: "La experiencia de decidir por uno mismo en la cancha, volver a intentarlo tras el fracaso y responsabilizarse de las propias decisiones y sus resultados.",
    },
    {
      ko: "그리고 한국을 넘어 세계와 경쟁하고, 언어와 문화의 경계를 넘어 다양한 사람들과 소통하는 경험.",
      en: "And the experience of competing with the world beyond Korea, and connecting with all kinds of people across the boundaries of language and culture.",
      zh: "以及走出韩国、与世界竞争，跨越语言与文化的边界、与各类人群交流的经历。",
      ja: "そして韓国を越えて世界と競い、言語や文化の境界を越えてさまざまな人々と交流する経験。",
      it: "E l'esperienza di competere con il mondo oltre la Corea e di entrare in contatto con persone diverse, oltre i confini di lingua e cultura.",
      fr: "Et l'expérience de rivaliser avec le monde au-delà de la Corée et d'échanger avec toutes sortes de personnes, par-delà les frontières de la langue et de la culture.",
      es: "Y la experiencia de competir con el mundo más allá de Corea y de comunicarse con personas diversas, más allá de las fronteras del idioma y la cultura.",
    },
    {
      ko: "테니스는 아이에게 단순한 스포츠 이상의 것을 가르칩니다.",
      en: "Tennis teaches a child far more than a sport.",
      zh: "网球教给孩子的，远不止是一项运动。",
      ja: "テニスは子どもに、単なるスポーツ以上のものを教えます。",
      it: "Il tennis insegna a un bambino molto più di uno sport.",
      fr: "Le tennis apprend à un enfant bien plus qu'un sport.",
      es: "El tenis le enseña a un niño mucho más que un deporte.",
    },
  ];

  const parasB: I18nText[] = [
    {
      ko: "테니스로 시작된 경험은 선수와 코치라는 길을 넘어 미국 대학 진학, 글로벌 스포츠 산업, 비즈니스와 다양한 전문 분야로 이어지는 새로운 가능성이 될 수 있습니다.",
      en: "The experience that begins with tennis can become new possibilities that extend beyond the paths of player and coach — to U.S. university admissions, the global sports industry, business, and many professional fields.",
      zh: "由网球开启的经历，可以超越选手与教练的道路，延伸为升入美国大学、全球体育产业、商业及各类专业领域的全新可能。",
      ja: "テニスから始まった経験は、選手やコーチという道を越えて、アメリカの大学進学、グローバルなスポーツ産業、ビジネスやさまざまな専門分野へとつながる新しい可能性になり得ます。",
      it: "L'esperienza che inizia con il tennis può diventare nuove possibilità che vanno oltre i percorsi di atleta e allenatore: ammissione alle università statunitensi, industria sportiva globale, business e molti campi professionali.",
      fr: "L'expérience qui commence par le tennis peut devenir de nouvelles possibilités qui dépassent les voies de joueur et d'entraîneur : admission dans les universités américaines, industrie mondiale du sport, business et de multiples domaines professionnels.",
      es: "La experiencia que comienza con el tenis puede convertirse en nuevas posibilidades que van más allá de los caminos de jugador y entrenador: admisión a universidades de EE. UU., la industria global del deporte, los negocios y muchos campos profesionales.",
    },
    {
      ko: "중요한 것은 지금 아이의 미래를 하나의 길로 정하는 것이 아닙니다.",
      en: "What matters is not fixing a child's future onto a single path right now.",
      zh: "重要的不是现在就把孩子的未来限定在一条路上。",
      ja: "大切なのは、今、子どもの未来を一つの道に決めてしまうことではありません。",
      it: "Ciò che conta non è fissare ora il futuro di un bambino su un unico percorso.",
      fr: "L'important n'est pas de figer dès maintenant l'avenir d'un enfant sur une seule voie.",
      es: "Lo importante no es fijar ahora el futuro de un niño en un solo camino.",
    },
    {
      ko: "아이의 가능성을 발견하고, 성장에 필요한 역량을 쌓으며, 앞으로 어떤 길을 선택하더라도 스스로 기회를 만들어갈 수 있도록 준비하는 것입니다.",
      en: "It is discovering a child's potential, building the capabilities they need to grow, and preparing them to create their own opportunities whatever path they later choose.",
      zh: "而是发现孩子的可能性，积累成长所需的能力，让他们无论日后选择哪条路，都能自己创造机会。",
      ja: "子どもの可能性を見つけ、成長に必要な力を積み重ね、これからどの道を選んでも自ら機会をつくっていけるよう備えることです。",
      it: "È scoprire il potenziale di un bambino, costruire le capacità di cui ha bisogno per crescere e prepararlo a crearsi le proprie opportunità, qualunque strada sceglierà.",
      fr: "C'est découvrir le potentiel d'un enfant, bâtir les compétences dont il a besoin pour grandir et le préparer à créer ses propres opportunités, quelle que soit la voie qu'il choisira ensuite.",
      es: "Es descubrir el potencial de un niño, construir las capacidades que necesita para crecer y prepararlo para crear sus propias oportunidades, sea cual sea el camino que elija después.",
    },
    {
      ko: "GCM은 단순히 현재의 경기력을 넘어 아이의 성장과 미래 선택지까지 함께 고민합니다.",
      en: "GCM thinks beyond present performance — about a child's growth and their future options, together with you.",
      zh: "GCM 不止着眼于当下的竞技水平，更与您一同思考孩子的成长与未来选择。",
      ja: "GCMは目の前の競技力だけでなく、子どもの成長と未来の選択肢までともに考えます。",
      it: "GCM guarda oltre il rendimento attuale: alla crescita di un bambino e alle sue opzioni future, insieme a te.",
      fr: "GCM voit au-delà de la performance actuelle : la croissance d'un enfant et ses options futures, avec vous.",
      es: "GCM va más allá del rendimiento actual: piensa en el crecimiento de un niño y en sus opciones futuras, junto a usted.",
    },
  ];

  const parasC: I18nText[] = [
    {
      ko: "아이의 가능성이 더 넓은 세상과 연결될 수 있도록, 그 여정의 모든 과정에 함께하겠습니다.",
      en: "We will walk every step of the journey, so a child's potential can connect to a wider world.",
      zh: "我们将陪伴这段旅程的每一个阶段，让孩子的可能性与更广阔的世界相连。",
      ja: "子どもの可能性がより広い世界とつながるよう、その旅のすべての過程に伴走します。",
      it: "Accompagneremo ogni tappa del percorso, perché il potenziale di un bambino possa connettersi a un mondo più ampio.",
      fr: "Nous accompagnerons chaque étape du parcours, pour que le potentiel d'un enfant se relie à un monde plus vaste.",
      es: "Acompañaremos cada etapa del camino, para que el potencial de un niño se conecte con un mundo más amplio.",
    },
    {
      ko: "수년간 아이들의 성장과 진로 과정을 함께해 온 코치가 실제 사례와 경험을 바탕으로 직접 가이드를 드립니다.",
      en: "A coach who has walked alongside children's growth and progress for years guides you personally, drawing on real cases and experience.",
      zh: "多年陪伴孩子成长与升学之路的教练，将基于真实案例与经验亲自为您提供指导。",
      ja: "長年にわたり子どもたちの成長と進路に寄り添ってきたコーチが、実際の事例と経験をもとに直接ガイドします。",
      it: "Un allenatore che per anni ha accompagnato la crescita e i percorsi dei ragazzi ti guida personalmente, sulla base di casi reali ed esperienza.",
      fr: "Un entraîneur qui a accompagné pendant des années la croissance et les parcours des enfants vous guide personnellement, à partir de cas réels et d'expérience.",
      es: "Un entrenador que ha acompañado durante años el crecimiento y los itinerarios de los niños le guía personalmente, a partir de casos reales y experiencia.",
    },
  ];

  const buttonLabel: I18nText = {
    ko: "테니스를 통해 미국에서 제2의 인생이 시작된 GCM 오희진 멘토님 사례 보기",
    en: "See how tennis began a second life in the U.S. — mentor Oh Hee-jin's story",
    zh: "看网球如何在美国开启第二人生 — GCM 吴熙珍导师的故事",
    ja: "テニスを通じてアメリカで第二の人生が始まった GCM オ・ヒジンメンターの事例を見る",
    it: "Scopri come il tennis ha avviato una seconda vita negli USA: la storia del mentor Oh Hee-jin",
    fr: "Découvrez comment le tennis a ouvert une seconde vie aux États-Unis : l'histoire du mentor Oh Hee-jin",
    es: "Descubre cómo el tenis abrió una segunda vida en EE. UU.: la historia del mentor Oh Hee-jin",
  };

  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <p className="break-keep font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
          {t(lead)}
        </p>

        <div className="mt-8 space-y-5">
          {parasA.map((p, i) => (
            <p key={i} className="break-keep text-[15px] leading-relaxed text-muted sm:text-[16px]">
              {t(p)}
            </p>
          ))}
        </div>

        <p className="mt-10 break-keep font-display text-lg font-extrabold tracking-tight text-court sm:text-xl">
          ONE SPORT. MANY POSSIBILITIES.
        </p>

        <div className="mt-6 space-y-5">
          {parasB.map((p, i) => (
            <p key={i} className="break-keep text-[15px] leading-relaxed text-muted sm:text-[16px]">
              {t(p)}
            </p>
          ))}
        </div>

        <p className="mt-10 break-keep font-display text-lg font-extrabold tracking-tight text-court sm:text-xl">
          DISCOVER. DEVELOP. EXPLORE. PLAN. MENTOR.
        </p>

        <div className="mt-6 space-y-5">
          {parasC.map((p, i) => (
            <p key={i} className="break-keep text-[15px] leading-relaxed text-muted sm:text-[16px]">
              {t(p)}
            </p>
          ))}
        </div>

        <p className="mt-10 break-keep font-display text-xl font-extrabold leading-snug tracking-tight text-ink sm:text-2xl">
          GCM — We prepare players for a bigger world.
        </p>

        <div className="mt-8">
          <Button href="/mentoring" variant="court">
            {t(buttonLabel)}
          </Button>
        </div>
      </div>
    </Section>
  );
}
