import Image from "next/image";
import type { Metadata } from "next";
import { Link } from "@/components/i18n/Link";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { playerPerson } from "@/components/PlayerJsonLd";
import { Container, Section, SectionHeading, Button } from "@/components/ui";
import { localizePlayer } from "@/lib/players";
import { getPlayerBySlug, parseBio } from "@/lib/players-query";
import { SITE_URL } from "@/lib/site-url";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

/** GCM이 처음으로 전인적 스토리로 소개하는 대표 선수 */
const FEATURED_SLUG = "--victoria-jones-285478";

/** 전인적 스토리를 구성하는 6개 영역 — 경기 실적 그 너머를 기록한다. */
const DIMENSIONS: { icon: string; title: I18nText; body: I18nText }[] = [
  {
    icon: "①",
    title: { ko: "테니스", en: "Tennis" },
    body: {
      ko: "기술과 전술, 그리고 코트 위에서 쌓아가는 경쟁력. 한 번의 스윙이 아니라 매일의 성장을 기록합니다.",
      en: "Technique, tactics, and the competitiveness built on court — we record daily growth, not a single swing.",
    },
  },
  {
    icon: "②",
    title: { ko: "학업", en: "Academics" },
    body: {
      ko: "운동과 공부는 둘 중 하나가 아닙니다. 학업에서의 성실함이 코트 위의 집중력으로 이어집니다.",
      en: "Sport and study are not a trade-off. Diligence in the classroom becomes focus on the court.",
    },
  },
  {
    icon: "③",
    title: { ko: "음악 · 예술", en: "Music & Arts" },
    body: {
      ko: "코트 밖의 또 다른 언어. 감수성과 표현력은 한 선수를 더 단단하고 입체적인 사람으로 만듭니다.",
      en: "A second language beyond the court. Sensitivity and expression shape a more complete, dimensional athlete.",
    },
  },
  {
    icon: "④",
    title: { ko: "글로벌 경험", en: "Global Experience" },
    body: {
      ko: "다양한 문화와 언어 속에서 넓혀 가는 시야. 세계 무대를 향한 준비는 코트 밖에서 시작됩니다.",
      en: "A widening perspective across cultures and languages. Preparation for the world stage starts off court.",
    },
  },
  {
    icon: "⑤",
    title: { ko: "자기관리", en: "Self-Management" },
    body: {
      ko: "몸과 멘탈, 그리고 시간을 스스로 다스리는 힘. 질문하고, 돌아보고, 다시 도전하는 습관을 기록합니다.",
      en: "The strength to manage body, mind, and time. We record the habit of asking, reflecting, and trying again.",
    },
  },
  {
    icon: "⑥",
    title: { ko: "진로", en: "Career" },
    body: {
      ko: "프로와 미국 대학, 그리고 그 너머의 미래. 선수 한 명의 가능성을 긴 호흡으로 함께 설계합니다.",
      en: "Pro, U.S. college, and the future beyond — we design each player's possibilities with a long horizon.",
    },
  },
];

/** 히어로 인트로 문단 (사용자 제공 카피) */
const INTRO: I18nText[] = [
  {
    ko: "모든 선수에게는 저마다의 이야기가 있습니다.",
    en: "Every player has a story of their own.",
  },
  {
    ko: "GCM은 경기 결과만이 아니라, 한 명의 선수가 꿈을 발견하고 도전하며 자신만의 가능성을 만들어 가는 모든 과정을 기록합니다.",
    en: "GCM records not only results, but the entire journey — how a player discovers a dream, takes on challenges, and builds their own possibilities.",
  },
  {
    ko: "코트 위의 성장부터 학업, 인성, 글로벌 경험과 미래를 향한 도전까지.",
    en: "From growth on court to academics, character, global experience, and the challenges ahead.",
  },
  {
    ko: "선수 한 명 한 명의 이야기가 GCM이 지향하는 교육의 가치를 보여줍니다.",
    en: "Each player's story reflects the educational values GCM stands for.",
  },
];

const TAGLINE: I18nText = {
  ko: "Every Player Has a Story. Every Journey Has a Meaning.",
  en: "Every Player Has a Story. Every Journey Has a Meaning.",
};

/** GEO/AEO: 컨셉을 CollectionPage 로, 대표 선수를 mainEntity(Person)로 노출 */
function StoriesJsonLd({
  description,
  featuredPerson,
}: {
  description: string;
  featuredPerson?: Record<string, unknown>;
}) {
  const about = [
    "Junior tennis player development",
    "Academics for student-athletes",
    "Music and artistic development",
    "Global and cross-cultural experience",
    "Self-management and discipline",
    "College and professional tennis career pathway",
  ].map((name) => ({ "@type": "Thing", name }));

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Players' Stories",
    headline: "Beyond Tennis. Beyond Limits.",
    url: `${SITE_URL}/players-stories`,
    description,
    about,
    isPartOf: { "@type": "WebSite", name: "GCM 테니스 아카데미", url: SITE_URL },
  };
  if (featuredPerson) data.mainEntity = featuredPerson;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "Players' Stories · 선수 성장 스토리 | GCM 테니스 아카데미",
      en: "Players' Stories | GCM Tennis Academy",
      zh: "Players' Stories · 选手成长故事 | GCM 网球学院",
      ja: "Players' Stories · 選手成長ストーリー | GCM テニスアカデミー",
      it: "Players' Stories | GCM Tennis Academy",
      fr: "Players' Stories | GCM Tennis Academy",
      es: "Players' Stories | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "Beyond Tennis. Beyond Limits. GCM은 경기 결과만이 아니라 테니스·학업·음악·글로벌 경험·자기관리·진로까지, 한 선수의 전인적 성장 스토리를 기록합니다.",
      en: "Beyond Tennis. Beyond Limits. GCM records a player's whole-person growth — tennis, academics, music, global experience, self-management, and career — not just results.",
    }),
    path: "/players-stories",
  });
}

export default async function PlayersStoriesPage() {
  const locale = await getLocale();

  const raw = await getPlayerBySlug(FEATURED_SLUG);
  const featured = raw ? localizePlayer(raw, locale) : null;
  const featuredIntro = featured ? parseBio(featured.bio) : null;

  const metaDescription = pick(locale, {
    ko: "GCM은 경기 결과만이 아니라 테니스·학업·음악·글로벌 경험·자기관리·진로까지, 한 선수의 전인적 성장 스토리를 기록합니다.",
    en: "GCM records a player's whole-person growth — tennis, academics, music, global experience, self-management, and career — not just results.",
  });

  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, {
          ko: "Players' Stories",
          en: "Players' Stories",
        })}
        path="/players-stories"
        locale={locale}
      />
      <StoriesJsonLd
        description={metaDescription}
        featuredPerson={raw ? playerPerson(localizePlayer(raw, "en")) : undefined}
      />

      {/* 히어로 */}
      <section className="relative overflow-hidden bg-court-gradient py-24 text-white sm:py-32">
        <Container className="relative">
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-white/75">
            Players&apos; Stories
          </p>
          <h1 className="mt-5 break-keep font-display text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">
            Beyond Tennis.
            <br />
            Beyond Limits.
          </h1>
          <p className="mt-6 font-display text-lg font-semibold text-white/85 sm:text-xl">
            {pick(locale, TAGLINE)}
          </p>
          <div className="mt-10 max-w-2xl space-y-4">
            {INTRO.map((p, i) => (
              <p
                key={i}
                className="break-keep text-base leading-relaxed text-white/80 sm:text-lg"
              >
                {pick(locale, p)}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* 우리가 기록하는 것 — 6개 영역 */}
      <Section>
        <SectionHeading
          eyebrow={pick(locale, { ko: "우리가 기록하는 것", en: "What We Record" })}
          title={pick(locale, {
            ko: "경기 결과, 그 너머의 이야기",
            en: "The Story Beyond the Scoreboard",
          })}
          lead={pick(locale, {
            ko: "한 선수의 성장은 승패로만 설명되지 않습니다. GCM은 여섯 가지 영역에서 한 사람의 이야기를 기록합니다.",
            en: "A player's growth cannot be explained by wins and losses alone. GCM records a person's story across six dimensions.",
          })}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIMENSIONS.map((d) => (
            <div
              key={d.title.en}
              className="rounded-2xl border border-line bg-card/40 p-6 transition-colors hover:border-court/40"
            >
              <span className="font-display text-2xl font-black text-court-bright">
                {d.icon}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight">
                {pick(locale, d.title)}
              </h3>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">
                {pick(locale, d.body)}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 대표 스토리 — 존스 신지 */}
      {featured ? (
        <Section tone="muted">
          <SectionHeading
            eyebrow={pick(locale, { ko: "대표 스토리", en: "Featured Story" })}
            title={pick(locale, {
              ko: "다방면으로 준비되는 선수",
              en: "A Player Prepared on Every Front",
            })}
            lead={pick(locale, {
              ko: "테니스, 학업, 음악, 글로벌 경험, 자기관리, 그리고 진로에 대한 고민까지 — 한 선수의 이야기로 GCM이 지향하는 교육을 보여줍니다.",
              en: "Tennis, academics, music, global experience, self-management, and thinking about the future — one player's story shows the education GCM stands for.",
            })}
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-[minmax(0,320px)_1fr] sm:gap-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-court-deep">
              {featured.image ? (
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-6xl font-black text-white/40">
                  {featured.name.slice(0, 1)}
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {featured.name}
              </h3>
              {featuredIntro?.tagline ? (
                <p className="mt-3 break-keep text-base leading-relaxed text-ink/80">
                  {featuredIntro.tagline}
                </p>
              ) : null}
              {featuredIntro?.tags.length ? (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {featuredIntro.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-court/10 px-2.5 py-0.5 text-xs font-semibold text-court"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              ) : null}

              <p className="mt-6 break-keep text-sm leading-relaxed text-muted">
                {pick(locale, {
                  ko: "신지 선수의 테니스·학업·음악·글로벌 경험·자기관리·진로를 담은 전인적 성장 스토리를 준비하고 있습니다. 곧 공개됩니다.",
                  en: "A whole-person growth story — covering tennis, academics, music, global experience, self-management, and career — is in preparation. Coming soon.",
                })}
              </p>

              <div className="mt-8">
                <Button href={`/players/${featured.slug}`} variant="outline">
                  {pick(locale, { ko: "선수 프로필 보기 →", en: "View player profile →" })}
                </Button>
              </div>
            </div>
          </div>
        </Section>
      ) : null}

      {/* 마무리 CTA */}
      <Section tone="court" compact>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="break-keep font-display text-2xl font-bold sm:text-3xl">
            {pick(locale, {
              ko: "모든 선수에게는, 아직 쓰이지 않은 다음 이야기가 있습니다",
              en: "Every player has a next story, still unwritten",
            })}
          </h2>
          <p className="mt-4 break-keep leading-relaxed text-white/80">
            {pick(locale, {
              ko: "GCM에서 성장하는 선수들의 기록을 만나보세요.",
              en: "Meet the records of the players growing at GCM.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/players" variant="white">
              {pick(locale, { ko: "배출 · 소속 선수", en: "Our Players" })}
            </Button>
            <Button href="/consulting" variant="outline-light">
              {pick(locale, { ko: "성장 컨설팅", en: "Growth Consulting" })}
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
