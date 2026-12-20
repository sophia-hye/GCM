import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { getStoryBySlug, getPublishedStories } from "@/lib/player-stories-query";
import { localizeStory } from "@/lib/player-stories";
import { PlayerStoryView, StoryJsonLd } from "@/components/PlayerStoryView";
import { getPlayerById } from "@/lib/players-query";
import { localizePlayer } from "@/lib/players";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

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

  return (
    <div className="pt-16">
      <StoryJsonLd story={story} player={player} profilePath={profilePath} />
      <PlayerStoryView
        story={story}
        player={player}
        profilePath={profilePath}
        locale={locale}
        showBackLink
      />
    </div>
  );
}
