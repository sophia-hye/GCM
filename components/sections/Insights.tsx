import Image from "next/image";
import { Link } from "@/components/i18n/Link";
import { Section, SectionHeading } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { INSIGHT_SOURCES } from "@/lib/insights";

/**
 * Insights 인덱스 — 신뢰할 수 있는 기관(WEF·NCAA·UTR) 자료를 카드 그리드로 보여준다.
 * 카드는 핵심 한 줄만 노출하고, 클릭하면 /insights/[slug] 상세페이지로 이동한다.
 * 자료가 늘어나도 한 페이지가 무한정 길어지지 않도록 상세 내용/원문 링크는 상세페이지로 분리.
 */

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
      ko: "각 카드를 선택하면 핵심 내용과 원문 링크를 자세히 확인하실 수 있습니다. GCM은 이 자료들을 주기적으로 검토해 최신 내용을 업데이트해 나가겠습니다.",
      en: "Select a card to see the key points in detail along with a link to the original source. GCM will review these materials periodically and keep them up to date.",
      zh: "点击每张卡片，即可详细查看核心内容与原文链接。GCM 将定期审阅这些资料，持续更新为最新内容。",
      ja: "各カードを選ぶと、核心的な内容と原文リンクを詳しくご確認いただけます。GCMはこれらの資料を定期的に見直し、最新の内容へと更新してまいります。",
      it: "Selezionando una scheda puoi vedere in dettaglio i punti chiave e il link alla fonte originale. GCM rivedrà periodicamente questi materiali per mantenerli aggiornati.",
      fr: "Sélectionnez une carte pour voir en détail les points clés ainsi qu'un lien vers la source d'origine. GCM réexaminera périodiquement ces documents afin de les tenir à jour.",
      es: "Seleccione una tarjeta para ver en detalle los puntos clave junto con un enlace a la fuente original. GCM revisará periódicamente estos materiales para mantenerlos actualizados.",
    }),
  ];

  const READ_MORE = pick(locale, {
    ko: "자세히 보기",
    en: "Read more",
    zh: "查看详情",
    ja: "詳しく見る",
    it: "Scopri di più",
    fr: "En savoir plus",
    es: "Ver más",
  });

  return (
    <Section id="insights">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-3xl">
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
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
          <Image
            src="/img/insights-hero.webp"
            alt={pick(locale, {
              ko: "위에서 내려다본 클레이 테니스 코트와 플레이하는 선수 — 근거로 보는 테니스의 가치",
              en: "Aerial view of a clay tennis court with a player in motion — the value of tennis, read through evidence",
              zh: "俯瞰红土网球场与挥拍中的选手 — 以依据审视网球的价值",
              ja: "上から見下ろしたクレーコートとプレーする選手 — 根拠で見るテニスの価値",
              it: "Veduta dall'alto di un campo in terra battuta con una giocatrice in azione — il valore del tennis letto attraverso le evidenze",
              fr: "Vue aérienne d'un court en terre battue avec une joueuse en action — la valeur du tennis, lue à travers les preuves",
              es: "Vista aérea de una pista de tierra batida con una jugadora en acción — el valor del tenis, leído a través de la evidencia",
            })}
            width={2000}
            height={857}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto w-full"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INSIGHT_SOURCES.map((s) => (
            <Link
              key={s.slug}
              href={`/insights/${s.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-court"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-line/40">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-court">
                  {pick(locale, s.category)}
                </p>
                <h3 className="mt-2 break-keep font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-court sm:text-xl">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted">{s.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{pick(locale, s.teaser)}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-court">
                  {READ_MORE}
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
