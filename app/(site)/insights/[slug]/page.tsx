import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Link } from "@/components/i18n/Link";
import { Section } from "@/components/ui";
import { pageMetadata } from "@/lib/page-metadata";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { INSIGHT_SOURCES, findInsight } from "@/lib/insights";

export function generateStaticParams() {
  return INSIGHT_SOURCES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findInsight(slug);
  const locale = await getLocale();
  if (!item) {
    return {
      title: pick(locale, {
        ko: "인사이트 | GCM 테니스 아카데미",
        en: "Insights | GCM Tennis Academy",
      }),
    };
  }
  return pageMetadata({
    title: pick(locale, {
      ko: `${item.title} | GCM 인사이트`,
      en: `${item.title} | GCM Insights`,
      zh: `${item.title} | GCM 洞察`,
      ja: `${item.title} | GCM インサイト`,
      it: `${item.title} | GCM Insights`,
      fr: `${item.title} | GCM Insights`,
      es: `${item.title} | GCM Insights`,
    }),
    description: pick(locale, item.teaser),
    path: `/insights/${item.slug}`,
  });
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findInsight(slug);
  if (!item) notFound();

  const locale = await getLocale();
  const paragraphs = pick(locale, item.body)
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="pt-16">
      <Section id={`insight-${item.slug}`}>
        <div className="mx-auto max-w-3xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-court"
          >
            <span aria-hidden>←</span>
            {pick(locale, {
              ko: "인사이트 목록",
              en: "All Insights",
              zh: "返回洞察列表",
              ja: "インサイト一覧へ",
              it: "Tutti gli Insights",
              fr: "Tous les Insights",
              es: "Todos los Insights",
            })}
          </Link>

          <div className="mt-6 overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
            <Image
              src={item.image}
              alt={`${item.org} — ${item.title}`}
              width={1400}
              height={792}
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full"
            />
          </div>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-court">
            {pick(locale, item.category)}
          </p>
          <h1 className="mt-3 break-keep font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {item.title}
          </h1>
          <p className="mt-2 text-sm font-medium text-muted">{item.org}</p>

          <div className="mt-8 space-y-5">
            {paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-ink/85">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-court">
              {pick(locale, {
                ko: "원문 보기",
                en: "Source",
                zh: "查看原文",
                ja: "原文を見る",
                it: "Fonte",
                fr: "Source",
                es: "Fuente",
              })}
            </p>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-start gap-2 text-base font-semibold text-ink transition-colors hover:text-court"
            >
              <span aria-hidden className="mt-0.5 text-court">
                →
              </span>
              <span className="break-keep">
                {item.org} — {item.title}
              </span>
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
}
