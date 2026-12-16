import Image from "next/image";
import type { Metadata } from "next";
import { Link } from "@/components/i18n/Link";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { Container, Section, SectionHeading, Button } from "@/components/ui";
import { getPublishedStories } from "@/lib/player-stories-query";
import { localizeStory } from "@/lib/player-stories";
import { SITE_URL } from "@/lib/site-url";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

/** 전인적 성장을 구성하는 6개 영역 — 경기 실적 그 너머를 기록한다. */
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
    title: { ko: "글로벌 경험", en: "Global Experience" },
    body: {
      ko: "다양한 문화와 언어 속에서 넓혀 가는 시야. 세계 무대를 향한 준비는 코트 밖에서 시작됩니다.",
      en: "A widening perspective across cultures and languages. Preparation for the world stage starts off court.",
    },
  },
  {
    icon: "④",
    title: { ko: "멘탈 · 인성", en: "Mental & Character" },
    body: {
      ko: "질문하고, 돌아보고, 다시 도전하는 태도. 한 사람으로서의 성장은 코트 안팎에서 함께 자랍니다.",
      en: "The habit of asking, reflecting, and trying again. Growth as a person happens on and off the court.",
    },
  },
  {
    icon: "⑤",
    title: { ko: "자기관리", en: "Self-Management" },
    body: {
      ko: "몸과 멘탈, 그리고 시간을 스스로 다스리는 힘. 스스로를 이끄는 선수가 멀리 갑니다.",
      en: "The strength to manage body, mind, and time. Players who lead themselves go the furthest.",
    },
  },
  {
    icon: "⑥",
    title: { ko: "진로 · 비전", en: "Career & Vision" },
    body: {
      ko: "프로와 미국 대학, 그리고 그 너머의 미래. 선수 한 명의 가능성을 긴 호흡으로 함께 설계합니다.",
      en: "Pro, U.S. college, and the future beyond — we design each player's possibilities with a long horizon.",
    },
  },
];

/** 히어로 인트로 문단 */
const INTRO: I18nText[] = [
  { ko: "모든 선수에게는 저마다의 이야기가 있습니다.", en: "Every player has a story of their own." },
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

/** GEO/AEO: 컨셉을 CollectionPage 로, 소속 스토리를 ItemList(ProfilePage)로 노출 */
function ArchiveJsonLd({
  description,
  items,
}: {
  description: string;
  items: { slug: string; name: string }[];
}) {
  const about = [
    "Junior tennis player development",
    "Academics for student-athletes",
    "Global and cross-cultural experience",
    "Mental and character growth",
    "Self-management and discipline",
    "College and professional tennis career pathway",
  ].map((name) => ({ "@type": "Thing", name }));

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Players' Growth Stories",
    headline: "Beyond Tennis. Beyond Limits.",
    url: `${SITE_URL}/players-growth-stories`,
    description,
    about,
    isPartOf: { "@type": "WebSite", name: "GCM 테니스 아카데미", url: SITE_URL },
  };
  if (items.length) {
    data.mainEntity = {
      "@type": "ItemList",
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/players-growth-stories/${it.slug}`,
        name: it.name,
      })),
    };
  }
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
      ko: "선수 성장 스토리 | GCM 테니스 아카데미",
      en: "Players' Growth Stories | GCM Tennis Academy",
      zh: "选手成长故事 | GCM 网球学院",
      ja: "選手成長ストーリー | GCM テニスアカデミー",
      it: "Players' Growth Stories | GCM Tennis Academy",
      fr: "Players' Growth Stories | GCM Tennis Academy",
      es: "Players' Growth Stories | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "Beyond Tennis. Beyond Limits. GCM은 경기 결과만이 아니라 테니스·학업·글로벌 경험·인성·진로까지, 선수 한 명의 전인적 성장 스토리를 기록하는 아카이브입니다.",
      en: "Beyond Tennis. Beyond Limits. An archive of GCM players' whole-person growth — tennis, academics, global experience, character, and career — not just results.",
    }),
    path: "/players-growth-stories",
  });
}

export default async function PlayersGrowthStoriesPage() {
  const locale = await getLocale();
  const stories = (await getPublishedStories()).map((s) => localizeStory(s, locale));

  const metaDescription = pick(locale, {
    ko: "GCM은 경기 결과만이 아니라 테니스·학업·글로벌 경험·인성·진로까지, 선수 한 명의 전인적 성장 스토리를 기록합니다.",
    en: "GCM records a player's whole-person growth — tennis, academics, global experience, character, and career — not just results.",
  });

  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, { ko: "선수 성장 스토리", en: "Players' Growth Stories" })}
        path="/players-growth-stories"
        locale={locale}
      />
      <ArchiveJsonLd
        description={metaDescription}
        items={stories.map((s) => ({ slug: s.slug, name: s.name }))}
      />

      {/* 히어로 */}
      <section className="relative overflow-hidden bg-court-gradient py-24 text-white sm:py-32">
        <Container className="relative">
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-white/75">
            Players&apos; Growth Stories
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
              <p key={i} className="break-keep text-base leading-relaxed text-white/80 sm:text-lg">
                {pick(locale, p)}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* 선수 성장 스토리 아카이브 */}
      <Section>
        <SectionHeading
          eyebrow={pick(locale, { ko: "선수 성장 스토리", en: "Growth Stories" })}
          title={pick(locale, { ko: "선수들의 이야기", en: "Our Players' Journeys" })}
          lead={pick(locale, {
            ko: "선수 한 명 한 명의 장기 성장 기록과 인터뷰. 경기 결과 그 너머의 이야기를 만나보세요.",
            en: "Long-form growth records and interviews, player by player — the story beyond the scoreboard.",
          })}
        />

        {stories.length ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((s) => (
              <Link
                key={s.slug}
                href={`/players-growth-stories/${s.slug}`}
                className="group overflow-hidden rounded-2xl border border-line bg-card/40 transition-colors hover:border-court/40"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-court-deep">
                  {s.hero_image ? (
                    <Image
                      src={s.hero_image}
                      alt={pick(locale, {
                        ko: `${s.name} 선수`,
                        en: `${s.name}, GCM tennis player`,
                      })}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-6xl font-black text-white/40">
                      {s.name.slice(0, 1)}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold tracking-tight">{s.name}</h3>
                  {s.tagline ? (
                    <p className="mt-2 line-clamp-2 break-keep text-sm leading-relaxed text-muted">
                      {s.tagline}
                    </p>
                  ) : null}
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-court transition-colors group-hover:text-court-deep">
                    {pick(locale, { ko: "성장 스토리 보기", en: "Read growth story" })}
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-10 break-keep text-muted">
            {pick(locale, {
              ko: "선수 성장 스토리를 준비하고 있습니다. 곧 공개됩니다.",
              en: "Player growth stories are in preparation. Coming soon.",
            })}
          </p>
        )}
      </Section>

      {/* 우리가 기록하는 것 — 6개 영역 */}
      <Section tone="muted">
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
              className="rounded-2xl border border-line bg-base/60 p-6 transition-colors hover:border-court/40"
            >
              <span className="font-display text-2xl font-black text-court-bright">{d.icon}</span>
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
              ko: "GCM에서 성장하는 선수들의 프로필과 기록을 만나보세요.",
              en: "Meet the profiles and records of the players growing at GCM.",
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
