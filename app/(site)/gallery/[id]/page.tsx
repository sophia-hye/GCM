import { Link } from "@/components/i18n/Link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { Container } from "@/components/ui";
import { PageJsonLd } from "@/components/PageJsonLd";
import { GalleryArticle, type GalleryPost } from "@/components/sections/Gallery";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

async function getPost(id: string): Promise<GalleryPost | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("gcm_gallery")
    .select("id, title, body, images, blocks, created_at")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle();
  return (data as GalleryPost | null) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();
  const post = await getPost(id);
  const suffix = pick(locale, {
    ko: "갤러리 | GCM 테니스 아카데미",
    en: "Gallery | GCM Tennis Academy",
    zh: "画廊 | GCM Tennis Academy",
    ja: "ギャラリー | GCM Tennis Academy",
    it: "Galleria | GCM Tennis Academy",
    fr: "Galerie | GCM Tennis Academy",
    es: "Galería | GCM Tennis Academy",
  });
  if (!post) return { title: suffix };
  return pageMetadata({
    title: `${post.title} | ${suffix}`,
    description: pick(locale, {
      ko: `GCM 테니스 아카데미 · ${post.title}`,
      en: `GCM Tennis Academy · ${post.title}`,
      zh: `GCM Tennis Academy · ${post.title}`,
      ja: `GCM Tennis Academy · ${post.title}`,
      it: `GCM Tennis Academy · ${post.title}`,
      fr: `GCM Tennis Academy · ${post.title}`,
      es: `GCM Tennis Academy · ${post.title}`,
    }),
    path: `/gallery/${post.id}`,
  });
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const locale = await getLocale();
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <div className="pt-16">
      <PageJsonLd name={post.title} path={`/gallery/${post.id}`} />
      <Container className="py-12 sm:py-16">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-1 text-sm text-muted transition hover:text-ink"
        >
          ←{" "}
          {pick(locale, {
            ko: "갤러리",
            en: "Gallery",
            zh: "画廊",
            ja: "ギャラリー",
            it: "Galleria",
            fr: "Galerie",
            es: "Galería",
          })}
        </Link>
        <div className="mt-6">
          <GalleryArticle post={post} locale={locale} />
        </div>
      </Container>
    </div>
  );
}
