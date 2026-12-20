import { Fragment } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { Link } from "@/components/i18n/Link";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { Container, Section, SectionHeading, Button } from "@/components/ui";
import { getPublishedStories } from "@/lib/player-stories-query";
import { localizeStory } from "@/lib/player-stories";
import { PlayerStoryView, StoryJsonLd } from "@/components/PlayerStoryView";
import { getPlayerById } from "@/lib/players-query";
import { localizePlayer } from "@/lib/players";
import { SITE_URL } from "@/lib/site-url";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

/** GCM 교육 철학 선언문 — 이 공간이 존재하는 이유. */
const PHILOSOPHY: I18nText[] = [
  {
    ko: "선수 성장 스토리는 GCM의 교육 철학이 실제 아이들의 삶을 통해 증명되는 공간입니다.",
    en: "Player Stories is where GCM's educational philosophy is proven through the real lives of our players.",
  },
  {
    ko: "앞으로 이곳에서 선수마다 서로 다른 성장의 의미를 발견하게 됩니다.",
    en: "Here, each player reveals a different meaning of growth.",
  },
  {
    ko: "GCM은 승리한 결과만을 가진 선수를 배출하는 아카데미로 기억되기보다, 각자 성장한 뒤에도 자신의 인생에서 GCM과 함께했던 시간을 소중하게 기억하는 곳이 되고 싶습니다.",
    en: "Rather than being remembered as an academy that produces players with winning results alone, GCM wants to be a place our players look back on with warmth long after they have grown.",
  },
  {
    ko: "선수의 성공만을 이야기하는 것이 아니라, 그 과정에서 어떤 사람으로 성장했는지를 기억하는 GCM이 되겠습니다.",
    en: "We will be a GCM that remembers not only a player's success, but the person they became along the way.",
  },
];

/** 연재 주제 → 전달할 교육 가치 */
const SERIES_THEMES: { theme: I18nText; value: I18nText }[] = [
  {
    theme: { ko: "처음 라켓을 잡았던 아이", en: "The child who first picked up a racket" },
    value: { ko: "시작과 가능성", en: "Beginnings & possibility" },
  },
  {
    theme: { ko: "승패와 관계없이 성장한 선수", en: "A player who grew regardless of winning or losing" },
    value: { ko: "회복탄력성과 자기성찰", en: "Resilience & self-reflection" },
  },
  {
    theme: { ko: "해외 무대에 도전한 선수", en: "A player who took on the global stage" },
    value: { ko: "글로벌 역량과 도전정신", en: "Global competence & a spirit of challenge" },
  },
  {
    theme: { ko: "학업과 운동을 함께하는 선수", en: "A student-athlete balancing study and sport" },
    value: { ko: "자기관리와 균형", en: "Self-management & balance" },
  },
  {
    theme: { ko: "팀을 위해 노력하는 선수", en: "A player who works for the team" },
    value: { ko: "배려와 공동체 의식", en: "Consideration & community" },
  },
  {
    theme: { ko: "자신의 목표를 찾아가는 선수", en: "A player finding their own goals" },
    value: { ko: "자기주도성과 진로 설계", en: "Self-direction & career design" },
  },
];

/** 히어로 인트로 문단 */
const INTRO: I18nText[] = [
  {
    ko: "한 명의 선수가 자신의 가능성을 발견하고, 도전을 통해 단단해지며, 자신만의 미래를 만들어 가는 이야기.",
    en: "The story of a player discovering their potential, growing stronger through challenge, and building a future of their own.",
  },
  {
    ko: "GCM은 결과만이 아니라, 그 결과에 이르는 모든 성장의 순간을 소중히 생각합니다.",
    en: "GCM cherishes not only the result, but every moment of growth that leads to it.",
  },
];

const HERO_TITLE: I18nText = {
  ko: "성장은 코트 위에서만\n이루어지지 않습니다.",
  en: "Growth doesn't happen\nonly on the court.",
};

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
    "Beginnings and possibility",
    "Resilience and self-reflection",
    "Global competence and a spirit of challenge",
    "Self-management and balance",
    "Consideration and community",
    "Self-direction and career design",
  ].map((name) => ({ "@type": "Thing", name }));

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Player Stories",
    headline: "Every Player Has a Story. Every Journey Has a Meaning.",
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
  const stories = await getPublishedStories();

  // 스토리가 1개뿐이면 인덱스가 그 스토리를 바로 노출하므로 메타도 해당 스토리로 맞춘다.
  if (stories.length === 1) {
    const s = localizeStory(stories[0], locale);
    const title =
      s.seo_title ||
      pick(locale, { ko: `${s.name} | GCM 선수 성장 스토리`, en: `${s.name} | GCM Player Growth Story` });
    const description =
      s.seo_description ||
      s.tagline ||
      pick(locale, {
        ko: `GCM 테니스 아카데미 ${s.name} 선수의 전인적 성장 스토리.`,
        en: `The whole-person growth story of ${s.name} at GCM Tennis Academy.`,
      });
    const base = await pageMetadata({ title, description, path: "/players-growth-stories" });
    return {
      ...base,
      keywords: stories[0].keywords?.length ? stories[0].keywords : undefined,
    };
  }

  return pageMetadata({
    title: pick(locale, {
      ko: "선수 성장 이야기 | GCM 테니스 아카데미",
      en: "Player Stories | GCM Tennis Academy",
      zh: "选手成长故事 | GCM 网球学院",
      ja: "選手成長ストーリー | GCM テニスアカデミー",
      it: "Player Stories | GCM Tennis Academy",
      fr: "Player Stories | GCM Tennis Academy",
      es: "Player Stories | GCM Tennis Academy",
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
  const rawStories = await getPublishedStories();

  // 스토리가 1개뿐이면 목록 대신 그 스토리를 바로 노출한다.
  // 2개 이상이 되면 자동으로 아래 아카이브(목록)로 전환된다.
  if (rawStories.length === 1) {
    const story = localizeStory(rawStories[0], locale);
    const rawPlayer = rawStories[0].player_id
      ? await getPlayerById(rawStories[0].player_id)
      : null;
    const player = rawPlayer ? localizePlayer(rawPlayer, locale) : null;
    const profilePath = player ? `/players/${player.slug}` : null;
    return (
      <div className="pt-16">
        <StoryJsonLd story={story} player={player} profilePath={profilePath} />
        <PlayerStoryView
          story={story}
          player={player}
          profilePath={profilePath}
          locale={locale}
          showBackLink={false}
        />
      </div>
    );
  }

  const stories = rawStories.map((s) => localizeStory(s, locale));

  const metaDescription = pick(locale, {
    ko: "GCM은 경기 결과만이 아니라 테니스·학업·글로벌 경험·인성·진로까지, 선수 한 명의 전인적 성장 스토리를 기록합니다.",
    en: "GCM records a player's whole-person growth — tennis, academics, global experience, character, and career — not just results.",
  });

  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, { ko: "선수 성장 이야기", en: "Player Stories" })}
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
            Player Stories <span className="text-white/45">· 선수 성장 스토리</span>
          </p>
          <h1 className="mt-5 whitespace-pre-line break-keep font-display text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl">
            {pick(locale, HERO_TITLE)}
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

      {/* GCM 교육 철학 선언문 */}
      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-court-bright">
            {pick(locale, { ko: "GCM이 바라는 것", en: "What GCM Hopes For" })}
          </p>
          <h2 className="mt-4 break-keep font-display text-2xl font-bold leading-snug tracking-tight sm:text-[2rem]">
            {pick(locale, {
              ko: "GCM의 교육 철학이 실제 아이들의 삶을 통해 증명되는 공간",
              en: "Where GCM's philosophy is proven through our players' real lives",
            })}
          </h2>
          <div className="mt-6 space-y-4">
            {PHILOSOPHY.map((p, i) => (
              <p key={i} className="break-keep text-base leading-relaxed text-muted sm:text-lg">
                {pick(locale, p)}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 연재 주제 → 전달할 교육 가치 */}
      <Section>
        <SectionHeading
          eyebrow={pick(locale, { ko: "연재 주제", en: "Story Themes" })}
          title={pick(locale, {
            ko: "선수마다 다른 성장, 다른 가치",
            en: "A Different Growth, A Different Value",
          })}
          lead={pick(locale, {
            ko: "선수 한 명 한 명의 이야기는 서로 다른 성장의 의미를 담습니다. 앞으로 이런 주제로 선수들의 이야기를 이어갑니다.",
            en: "Each player's story carries a different meaning of growth. These are the themes we will tell them through.",
          })}
        />
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-line">
          <div className="grid grid-cols-[1.4fr_1fr] gap-px bg-line">
            <div className="bg-card/60 px-5 py-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-muted">
              {pick(locale, { ko: "연재 주제", en: "Story Theme" })}
            </div>
            <div className="bg-card/60 px-5 py-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-court-bright">
              {pick(locale, { ko: "전달할 교육 가치", en: "Educational Value" })}
            </div>
            {SERIES_THEMES.map((row) => (
              <Fragment key={row.value.en}>
                <div className="bg-base/60 px-5 py-5 break-keep text-sm font-semibold leading-relaxed sm:text-base">
                  {pick(locale, row.theme)}
                </div>
                <div className="bg-base/60 px-5 py-5 break-keep text-sm leading-relaxed text-court sm:text-base">
                  {pick(locale, row.value)}
                </div>
              </Fragment>
            ))}
          </div>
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
