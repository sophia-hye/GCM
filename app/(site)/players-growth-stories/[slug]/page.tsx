import Image from "next/image";
import { Link } from "@/components/i18n/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { Container } from "@/components/ui";
import { getStoryBySlug, getPublishedStories } from "@/lib/player-stories-query";
import { localizeStory, filledSections, type PlayerStory } from "@/lib/player-stories";
import { PlayerStoryProse } from "@/components/PlayerStoryProse";
import { getPlayerById } from "@/lib/players-query";
import { localizePlayer, TRACK_LABEL, type Player } from "@/lib/players";
import { SITE_URL } from "@/lib/site-url";
import { getLocale } from "@/lib/i18n";
import { pick, type Locale } from "@/lib/i18n-pick";

export async function generateStaticParams() {
  const stories = await getPublishedStories();
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = await getStoryBySlug(slug);
  const locale = await getLocale();
  if (!raw)
    return {
      title: pick(locale, {
        ko: "선수 성장 스토리 | GCM 테니스 아카데미",
        en: "Players' Growth Stories | GCM Tennis Academy",
      }),
    };
  const s = localizeStory(raw, locale);
  const title =
    s.seo_title ||
    pick(locale, {
      ko: `${s.name} | GCM 선수 성장 스토리`,
      en: `${s.name} | GCM Player Growth Story`,
    });
  const description =
    s.seo_description ||
    s.tagline ||
    pick(locale, {
      ko: `GCM 테니스 아카데미 ${s.name} 선수의 전인적 성장 스토리.`,
      en: `The whole-person growth story of ${s.name} at GCM Tennis Academy.`,
    });
  const base = await pageMetadata({
    title,
    description,
    path: `/players-growth-stories/${s.slug}`,
  });
  return { ...base, keywords: raw.keywords?.length ? raw.keywords : undefined };
}

/** GEO/AEO: ProfilePage + Person(이름 변형 alternateName·전인적 knowsAbout) + Breadcrumb */
function StoryJsonLd({
  story,
  player,
  profilePath,
}: {
  story: PlayerStory;
  player: Player | null;
  profilePath: string | null;
}) {
  const url = `${SITE_URL}/players-growth-stories/${story.slug}`;
  const altNames = (story.keywords || []).filter(
    (k) => k !== story.name && k.toLowerCase() !== "gcm tennis academy",
  );

  const person: Record<string, unknown> = {
    "@type": "Person",
    name: story.name,
    url,
    jobTitle: "테니스 선수",
    memberOf: { "@type": "SportsOrganization", name: "GCM 테니스 아카데미", url: SITE_URL },
    knowsAbout: [
      "Tennis",
      "테니스",
      "Junior tennis",
      "Academics",
      "Global experience",
      "Mental and character growth",
      "College tennis recruiting",
    ],
  };
  if (altNames.length) person.alternateName = altNames;
  if (story.hero_image) person.image = `${SITE_URL}${story.hero_image}`;
  if (story.seo_description || story.tagline)
    person.description = story.seo_description || story.tagline;
  if (player?.nationality) person.nationality = player.nationality;
  if (profilePath) person.sameAs = `${SITE_URL}${profilePath}`;

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: story.seo_title || story.name,
    url,
    mainEntity: person,
    isPartOf: { "@type": "WebSite", name: "GCM 테니스 아카데미", url: SITE_URL },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "선수 성장 이야기",
        item: `${SITE_URL}/players-growth-stories`,
      },
      { "@type": "ListItem", position: 3, name: story.name, item: url },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([profilePage, breadcrumb]) }}
    />
  );
}

function profileRows(player: Player, locale: Locale): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [];
  if (player.birthday)
    rows.push({ label: pick(locale, { ko: "생년월일", en: "Birthday" }), value: player.birthday });
  if (player.birthplace)
    rows.push({ label: pick(locale, { ko: "출생지", en: "Birthplace" }), value: player.birthplace });
  if (player.nationality)
    rows.push({ label: pick(locale, { ko: "국적", en: "Nationality" }), value: player.nationality });
  if (player.plays) rows.push({ label: "Plays", value: player.plays });
  if (player.backhand) rows.push({ label: "Backhand", value: player.backhand });
  if (player.utr) rows.push({ label: "UTR", value: player.utr });
  if (player.track)
    rows.push({
      label: pick(locale, { ko: "트랙", en: "Track" }),
      value: pick(locale, TRACK_LABEL[player.track]),
    });
  if (player.joined_date)
    rows.push({ label: pick(locale, { ko: "GCM 합류", en: "GCM Joined" }), value: player.joined_date });
  return rows;
}

export default async function PlayerGrowthStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const raw = await getStoryBySlug(slug);
  if (!raw) notFound();

  const locale = await getLocale();
  const story = localizeStory(raw, locale);

  const rawPlayer = raw.player_id ? await getPlayerById(raw.player_id) : null;
  const player = rawPlayer ? localizePlayer(rawPlayer, locale) : null;
  const profilePath = player ? `/players/${player.slug}` : null;

  const sections = filledSections(story);
  const rows = player ? profileRows(player, locale) : [];

  return (
    <div className="pt-16">
      <StoryJsonLd story={story} player={player} profilePath={profilePath} />

      <section className="py-16 sm:py-24">
        <Container className="max-w-4xl">
          <Link
            href="/players-growth-stories"
            className="inline-flex items-center gap-1 text-sm font-semibold text-muted transition-colors hover:text-court"
          >
            <span>←</span> {pick(locale, { ko: "선수 성장 이야기", en: "Player Stories" })}
          </Link>

          {/* 1. 대표 이미지 · 이름 / 2. 한 줄 소개 · 프로필 */}
          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-court-deep">
              {story.hero_image ? (
                <Image
                  src={story.hero_image}
                  alt={pick(locale, {
                    ko: `${story.name} 선수 대표 이미지`,
                    en: `${story.name}, GCM tennis player`,
                  })}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-6xl font-black text-white/40">
                  {story.name.slice(0, 1)}
                </div>
              )}
            </div>

            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-court-bright">
                {pick(locale, { ko: "선수 성장 이야기", en: "Player Stories" })}
              </p>
              <h1 className="mt-3 break-keep font-display text-4xl font-bold tracking-tight sm:text-5xl">
                {story.name}
              </h1>
              {story.headline ? (
                <p className="mt-3 break-keep font-display text-lg font-semibold text-court sm:text-xl">
                  {story.headline}
                </p>
              ) : null}
              {story.tagline ? (
                <p className="mt-4 break-keep text-base leading-relaxed text-ink/80">
                  {story.tagline}
                </p>
              ) : null}

              {rows.length ? (
                <dl className="mt-6 space-y-2 border-t border-line pt-5">
                  {rows.map((r) => (
                    <div key={r.label} className="flex gap-3 text-sm leading-relaxed">
                      <dt className="w-24 shrink-0 font-semibold uppercase tracking-wide text-court">
                        {r.label}
                      </dt>
                      <dd className="break-keep text-ink/80">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {profilePath ? (
                <Link
                  href={profilePath}
                  className="mt-6 inline-block text-sm font-semibold text-court hover:text-court-deep"
                >
                  {pick(locale, { ko: "선수 프로필 보기 →", en: "View player profile →" })}
                </Link>
              ) : null}
            </div>
          </div>

          {/* 스토리 섹션 — 매거진 에디토리얼 읽기 폭 */}
          {sections.length ? (
            <div className="mx-auto mt-16 max-w-2xl space-y-16">
              {sections.map((sec, i) => (
                <section key={i} className="scroll-mt-24">
                  {sec.eyebrow ? (
                    <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-court-bright">
                      {sec.eyebrow}
                    </p>
                  ) : null}
                  {sec.title ? (
                    <h2 className="mt-2 break-keep font-display text-2xl font-bold tracking-tight sm:text-[1.75rem]">
                      {sec.title}
                    </h2>
                  ) : null}
                  <PlayerStoryProse text={sec.body} locale={locale} />
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-14 rounded-2xl border border-line bg-card/40 px-6 py-8 text-center">
              <p className="break-keep leading-relaxed text-muted">
                {pick(locale, {
                  ko: `${story.name} 선수의 전인적 성장 스토리 — 테니스·학업·글로벌 경험·인성·진로 — 를 준비하고 있습니다. 곧 공개됩니다.`,
                  en: `The whole-person growth story of ${story.name} — tennis, academics, global experience, character, and career — is in preparation. Coming soon.`,
                })}
              </p>
            </div>
          )}

          {/* 학부모 관점의 메시지 */}
          {story.parent_message ? (
            <figure className="mx-auto mt-16 max-w-2xl rounded-2xl bg-card/50 px-7 py-8 sm:px-10 sm:py-10">
              <figcaption className="font-display text-xs font-bold uppercase tracking-[0.22em] text-court-bright">
                {pick(locale, { ko: "학부모님의 이야기", en: "A Parent's Note" })}
              </figcaption>
              <blockquote className="mt-4 whitespace-pre-line break-keep font-display text-lg font-semibold leading-relaxed text-ink sm:text-xl">
                {story.parent_message}
              </blockquote>
            </figure>
          ) : null}

          {/* 시기별 사진 및 성장 기록 */}
          {story.gallery.length ? (
            <div className="mt-16">
              <h2 className="font-display text-2xl font-bold tracking-tight">
                {pick(locale, { ko: "시기별 성장 기록", en: "Growth Through the Seasons" })}
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {story.gallery.map((g, i) => (
                  <figure key={`${g.url}-${i}`}>
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-court-deep">
                      <Image
                        src={g.url}
                        alt={g.alt || `${story.name}${g.date ? ` · ${g.date}` : ""}`}
                        fill
                        sizes="(max-width: 640px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    {g.date || g.alt ? (
                      <figcaption className="mt-2 break-keep text-xs leading-relaxed text-muted">
                        {[g.date, g.alt].filter(Boolean).join(" · ")}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>
    </div>
  );
}
