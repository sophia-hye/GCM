import { Link } from "@/components/i18n/Link";
import { Section, SectionHeading } from "@/components/ui";
import { getUI } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";
import { postToBlocks, flattenBlockImages, type GalleryBlock } from "@/lib/gallery";

export type GalleryPost = {
  id: string;
  title: string;
  body: string | null;
  images: string[];
  blocks: GalleryBlock[] | null;
  created_at: string;
};

function dateFormat(locale: Locale) {
  return locale === "ko" ? "ko-KR" : locale === "ja" ? "ja-JP" : locale === "zh" ? "zh-CN" : "en-US";
}

/** 한 구간의 사진 — 장수에 따라 블로그처럼 자연스러운 레이아웃 */
function BlockImages({ images, alt }: { images: string[]; alt: string }) {
  if (images.length === 0) return null;

  if (images.length === 1) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={images[0]}
        alt={alt}
        loading="lazy"
        className="mt-5 w-full rounded-2xl border border-line bg-court-deep"
      />
    );
  }

  if (images.length === 2) {
    return (
      <div className="mt-5 grid grid-cols-2 gap-3">
        {images.map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full rounded-xl border border-line bg-court-deep"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-5 columns-2 gap-3 sm:columns-3 [&>*]:mb-3 [&>*]:break-inside-avoid">
      {images.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full rounded-xl border border-line bg-court-deep"
        />
      ))}
    </div>
  );
}

function BlockView({ block, title }: { block: GalleryBlock; title: string }) {
  return (
    <div>
      {block.heading ? (
        <h4 className="break-keep font-display text-lg font-bold text-ink sm:text-xl">
          {block.heading}
        </h4>
      ) : null}
      {block.text ? (
        <p className="mt-3 whitespace-pre-line break-keep text-[15px] leading-relaxed text-muted">
          {block.text}
        </p>
      ) : null}
      <BlockImages images={block.images} alt={block.heading || title} />
    </div>
  );
}

/** 상세 페이지 본문 — 구간(블록)을 순서대로 세로 배치한 블로그형 뷰 */
export function GalleryArticle({ post, locale = "ko" }: { post: GalleryPost; locale?: Locale }) {
  const blocks = postToBlocks(post);
  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="break-keep font-display text-2xl font-bold sm:text-3xl">{post.title}</h1>
      <p className="mt-1.5 text-xs text-muted">
        {new Date(post.created_at).toLocaleDateString(dateFormat(locale))}
      </p>
      <div className="mt-8 space-y-10">
        {blocks.map((b, i) => (
          <BlockView key={i} block={b} title={post.title} />
        ))}
      </div>
    </article>
  );
}

/** 갤러리 인덱스 — 글(페이지)마다 카드 하나, 클릭하면 상세 페이지로 */
export function Gallery({ posts, locale = "ko" }: { posts: GalleryPost[]; locale?: Locale }) {
  const ui = getUI(locale);
  const fmt = dateFormat(locale);

  return (
    <Section id="gallery">
      <SectionHeading eyebrow="Gallery" title={ui.galleryTitle} lead={ui.galleryLead} />

      {posts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="text-sm text-muted">{ui.galleryComing}</p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const blocks = postToBlocks(post);
            const cover =
              post.images?.[0] || blocks.find((b) => b.images.length > 0)?.images[0] || null;
            const count = flattenBlockImages(blocks).length;
            return (
              <Link
                key={post.id}
                href={`/gallery/${post.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition hover:border-court/40 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-court-deep">
                  {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cover}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="break-keep font-display text-lg font-bold text-ink">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    {new Date(post.created_at).toLocaleDateString(fmt)}
                    {count > 0 ? ` · ${count}` : ""}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Section>
  );
}
