import { Section, SectionHeading, Container, Button } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { PageJsonLd } from "@/components/PageJsonLd";
import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick, type Locale } from "@/lib/i18n-pick";

type Bi = { ko: string; en: string; zh: string; ja: string; it: string; fr: string; es: string };

const BENEFITS: { title: Bi; desc: Bi }[] = [
  {
    title: {
      ko: "멤버 전용 프로그램 · 우선 신청",
      en: "Member programs · priority booking",
      zh: "会员专属课程 · 优先报名",
      ja: "メンバー限定プログラム · 優先申込",
      it: "Programmi per membri · prenotazione prioritaria",
      fr: "Programmes membres · inscription prioritaire",
      es: "Programas para miembros · inscripción prioritaria",
    },
    desc: {
      ko: "시즌 클래스와 캠프를 멤버에게 먼저 열고, 우선 신청 기회를 드립니다.",
      en: "Season classes and camps open to members first, with priority booking.",
      zh: "季度课程与训练营优先向会员开放，并提供优先报名机会。",
      ja: "シーズンクラスやキャンプをメンバーに先行公開し、優先申込の機会を提供します。",
      it: "Classi stagionali e camp aperti prima ai membri, con prenotazione prioritaria.",
      fr: "Classes de saison et stages ouverts d'abord aux membres, avec inscription prioritaire.",
      es: "Clases de temporada y campamentos abiertos primero a los miembros, con inscripción prioritaria.",
    },
  },
  {
    title: {
      ko: "멤버 전용 이벤트 · GCM Festival",
      en: "Member events · GCM Festival",
      zh: "会员专属活动 · GCM Festival",
      ja: "メンバー限定イベント · GCM Festival",
      it: "Eventi per membri · GCM Festival",
      fr: "Événements membres · GCM Festival",
      es: "Eventos para miembros · GCM Festival",
    },
    desc: {
      ko: "한남 GCM Festival을 비롯한 멤버 데이·교류전·클리닉에 우선 초대합니다.",
      en: "Priority invitations to member days, exchange matches and clinics, including GCM Festival at Hannam.",
      zh: "优先邀请参加会员日、交流赛与训练营，包括汉南 GCM Festival。",
      ja: "漢南GCM Festivalをはじめ、メンバーデー・交流戦・クリニックに優先ご招待します。",
      it: "Inviti prioritari a member day, match di scambio e clinic, incluso il GCM Festival at Hannam.",
      fr: "Invitations prioritaires aux journées membres, matchs d'échange et cliniques, dont le GCM Festival at Hannam.",
      es: "Invitaciones prioritarias a jornadas de miembros, partidos de intercambio y clínicas, incluido el GCM Festival at Hannam.",
    },
  },
  {
    title: {
      ko: "커뮤니티 · 서포터즈 네트워크",
      en: "Community · supporters network",
      zh: "社群 · 支持者网络",
      ja: "コミュニティ · サポーターズ・ネットワーク",
      it: "Community · rete dei supporter",
      fr: "Communauté · réseau des supporters",
      es: "Comunidad · red de supporters",
    },
    desc: {
      ko: "선수·학부모·동문이 함께하는 GCM 커뮤니티와 서포터즈 활동으로 연결됩니다.",
      en: "Connected to the GCM community and supporters activities of players, parents and alumni.",
      zh: "连接由选手、家长与校友组成的 GCM 社群与支持者活动。",
      ja: "選手・保護者・同窓が集うGCMコミュニティとサポーターズ活動につながります。",
      it: "Collegati alla community GCM e alle attività dei supporter di giocatori, genitori e alumni.",
      fr: "Reliés à la communauté GCM et aux activités des supporters : joueurs, parents et anciens.",
      es: "Conectados a la comunidad GCM y a las actividades de supporters de jugadores, padres y alumni.",
    },
  },
  {
    title: {
      ko: "멤버 전용 혜택 · 콘텐츠",
      en: "Member perks · content",
      zh: "会员专属权益 · 内容",
      ja: "メンバー特典 · コンテンツ",
      it: "Vantaggi membri · contenuti",
      fr: "Avantages membres · contenus",
      es: "Beneficios para miembros · contenidos",
    },
    desc: {
      ko: "매치 피드백·인사이트 등 멤버 전용 콘텐츠와 파트너 혜택을 준비하고 있습니다.",
      en: "Member-only content like match feedback and insights, plus partner perks — in preparation.",
      zh: "正在筹备比赛反馈、洞察等会员专属内容，以及合作伙伴权益。",
      ja: "マッチフィードバックやインサイトなどメンバー限定コンテンツ、パートナー特典を準備中です。",
      it: "Contenuti riservati ai membri come match feedback e insight, oltre a vantaggi con i partner — in preparazione.",
      fr: "Des contenus réservés aux membres (match feedback, insights) et des avantages partenaires — en préparation.",
      es: "Contenido exclusivo para miembros como match feedback e insights, además de beneficios de partners — en preparación.",
    },
  },
];

export async function generateMetadata(): Promise<import("next").Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "Membership — GCM 멤버 혜택 미리보기 | GCM 테니스 아카데미",
      en: "Membership — GCM Member Benefits Preview | GCM Tennis Academy",
      zh: "Membership — GCM 会员权益预览 | GCM Tennis Academy",
      ja: "Membership — GCMメンバー特典プレビュー | GCM Tennis Academy",
      it: "Membership — Anteprima dei vantaggi GCM | GCM Tennis Academy",
      fr: "Membership — Aperçu des avantages GCM | GCM Tennis Academy",
      es: "Membership — Vista previa de beneficios GCM | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "GCM 멤버십 — 멤버 전용 프로그램 우선 신청, GCM Festival 등 멤버 이벤트, 커뮤니티·서포터즈 네트워크, 멤버 혜택을 준비하고 있습니다. 오픈 소식을 가장 먼저 받아보세요.",
      en: "GCM Membership — priority access to member programs, member events like GCM Festival, a community and supporters network, and member perks, in preparation. Be the first to hear when it opens.",
      zh: "GCM 会员 — 正在筹备会员专属课程优先报名、GCM Festival 等会员活动、社群与支持者网络及会员权益。第一时间获取开放消息。",
      ja: "GCMメンバーシップ — メンバー限定プログラムの優先申込、GCM Festivalなどのメンバーイベント、コミュニティ・サポーターズ・ネットワーク、メンバー特典を準備中。公開情報をいち早くお受け取りください。",
      it: "Membership GCM — accesso prioritario ai programmi per membri, eventi come il GCM Festival, community e rete dei supporter e vantaggi per i membri, in preparazione. Scoprilo per primo all'apertura.",
      fr: "Adhésion GCM — accès prioritaire aux programmes membres, événements comme le GCM Festival, communauté et réseau des supporters, et avantages membres, en préparation. Soyez informé en premier de l'ouverture.",
      es: "Membresía GCM — acceso prioritario a programas para miembros, eventos como el GCM Festival, comunidad y red de supporters y beneficios para miembros, en preparación. Sé el primero en enterarte de la apertura.",
    }),
    path: "/membership",
  });
}

export default async function MembershipPage() {
  const locale = await getLocale();
  const L = locale as Locale;

  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, {
          ko: "GCM 멤버십",
          en: "GCM Membership",
          zh: "GCM 会员",
          ja: "GCM メンバーシップ",
          it: "Membership GCM",
          fr: "Adhésion GCM",
          es: "Membresía GCM",
        })}
        path="/membership"
      />

      {/* 히어로 */}
      <section className="bg-court-gradient">
        <Container className="py-20 text-center sm:py-28">
          <Reveal>
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-white/80">
              Membership
            </p>
            <h1 className="mx-auto mt-5 max-w-3xl break-keep font-display text-3xl font-black leading-[1.2] text-white sm:text-5xl">
              {pick(L, {
                ko: "GCM과 더 가깝게, GCM 멤버십",
                en: "Closer to GCM — GCM Membership",
                zh: "与 GCM 更近一步 — GCM 会员",
                ja: "GCMともっと近く — GCMメンバーシップ",
                it: "Più vicini a GCM — Membership GCM",
                fr: "Plus proche de GCM — Adhésion GCM",
                es: "Más cerca de GCM — Membresía GCM",
              })}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl break-keep text-base leading-relaxed text-white/85 sm:text-lg">
              {pick(L, {
                ko: "GCM 멤버십은 선수와 가족이 GCM과 더 가깝게 연결되는 방법입니다. 지금 준비 중이며, 아래 혜택을 중심으로 곧 공개됩니다.",
                en: "GCM Membership is how players and families stay closer to GCM. It's in preparation now and opens soon, built around the benefits below.",
                zh: "GCM 会员是让选手与家庭与 GCM 更紧密连接的方式。目前正在筹备，将围绕以下权益很快推出。",
                ja: "GCMメンバーシップは、選手とご家族がGCMとより近くつながる方法です。現在準備中で、以下の特典を中心に近日公開します。",
                it: "La membership GCM è il modo in cui giocatori e famiglie restano più vicini a GCM. È in preparazione e aprirà presto, attorno ai vantaggi qui sotto.",
                fr: "L'adhésion GCM permet aux joueurs et aux familles de rester plus proches de GCM. En préparation, elle ouvrira bientôt, autour des avantages ci-dessous.",
                es: "La membresía GCM es la forma en que jugadores y familias se mantienen más cerca de GCM. Está en preparación y abrirá pronto, en torno a los beneficios de abajo.",
              })}
            </p>
            <span className="mt-8 inline-block rounded-full border border-white/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90">
              {pick(L, {
                ko: "곧 공개 예정",
                en: "Launching soon",
                zh: "即将推出",
                ja: "近日公開",
                it: "In arrivo",
                fr: "Bientôt disponible",
                es: "Próximamente",
              })}
            </span>
          </Reveal>
        </Container>
      </section>

      {/* 준비 중인 멤버 혜택 */}
      <Section>
        <SectionHeading
          eyebrow="Member Benefits"
          title={pick(L, {
            ko: "멤버에게 준비 중인 혜택",
            en: "What we're preparing for members",
            zh: "正在为会员筹备的权益",
            ja: "メンバーのために準備中の特典",
            it: "Cosa stiamo preparando per i membri",
            fr: "Ce que nous préparons pour les membres",
            es: "Lo que preparamos para los miembros",
          })}
          lead={pick(L, {
            ko: "아래 혜택을 중심으로 멤버십을 설계하고 있습니다. 세부 내용은 오픈 시 안내드립니다.",
            en: "We're designing membership around these benefits. Full details come at launch.",
            zh: "我们正围绕以下权益设计会员服务，详细内容将于开放时公布。",
            ja: "以下の特典を中心にメンバーシップを設計しています。詳細は公開時にご案内します。",
            it: "Stiamo progettando la membership attorno a questi vantaggi. I dettagli completi al lancio.",
            fr: "Nous concevons l'adhésion autour de ces avantages. Les détails complets au lancement.",
            es: "Diseñamos la membresía en torno a estos beneficios. Los detalles completos en el lanzamiento.",
          })}
          wideLead
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {BENEFITS.map((b, i) => (
            <Reveal key={i} delay={i * 60} className="rounded-2xl border border-line bg-card/40 p-6">
              <div className="flex items-start gap-4">
                <span className="font-display text-lg font-black tabular-nums text-court/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="break-keep font-display text-xl font-bold">{pick(L, b.title)}</h3>
                  <p className="mt-3 break-keep text-sm leading-relaxed text-ink/85">{pick(L, b.desc)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 사전 관심 CTA */}
      <Section tone="muted">
        <Reveal className="mx-auto max-w-2xl rounded-3xl border border-court/25 bg-court/5 p-8 text-center sm:p-12">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-court-bright">
            Early Access
          </p>
          <h2 className="mt-3 break-keep font-display text-2xl font-black sm:text-3xl">
            {pick(L, {
              ko: "멤버십이 열릴 때 가장 먼저 알려드릴게요",
              en: "Be the first to know when membership opens",
              zh: "会员开放时第一时间通知您",
              ja: "メンバーシップ公開時に真っ先にお知らせします",
              it: "Sii il primo a sapere quando apre la membership",
              fr: "Soyez informé dès l'ouverture de l'adhésion",
              es: "Sé el primero en saber cuándo abre la membresía",
            })}
          </h2>
          <p className="mx-auto mt-4 max-w-xl break-keep text-sm leading-relaxed text-ink sm:text-[1rem]">
            {pick(L, {
              ko: "사전 관심을 남겨 주시면, 멤버십 오픈 소식과 혜택을 먼저 안내드립니다.",
              en: "Leave your interest and we'll share the launch and benefits with you first.",
              zh: "留下您的意向，我们会第一时间向您介绍开放消息与权益。",
              ja: "事前のご関心をお寄せいただければ、公開のお知らせと特典を先にご案内します。",
              it: "Lascia il tuo interesse e ti comunicheremo per primo il lancio e i vantaggi.",
              fr: "Laissez votre intérêt et nous vous informerons en premier du lancement et des avantages.",
              es: "Déjanos tu interés y te informaremos primero del lanzamiento y los beneficios.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact" variant="court">
              {pick(L, {
                ko: "사전 관심 등록",
                en: "Register interest",
                zh: "登记意向",
                ja: "事前登録",
                it: "Registra interesse",
                fr: "Manifester mon intérêt",
                es: "Registrar interés",
              })}
            </Button>
            <Button href="/supporters" variant="outline">
              {pick(L, {
                ko: "GCM 서포터즈 보기",
                en: "Explore GCM Supporters",
                zh: "了解 GCM 支持者",
                ja: "GCMサポーターズを見る",
                it: "Scopri i GCM Supporters",
                fr: "Découvrir les GCM Supporters",
                es: "Ver GCM Supporters",
              })}
            </Button>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
