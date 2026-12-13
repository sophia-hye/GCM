import { Section, SectionHeading } from "@/components/ui";
import { getUI } from "@/lib/site-content";
import type { Locale } from "@/lib/i18n";
import { postToBlocks, type GalleryBlock } from "@/lib/gallery";

export type GalleryPost = {
  id: string;
  title: string;
  body: string | null;
  images: string[];
  blocks: GalleryBlock[] | null;
  created_at: string;
};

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

export function Gallery({ posts, locale = "ko" }: { posts: GalleryPost[]; locale?: Locale }) {
  const ui = getUI(locale);
  const dateFmt = locale === "ko" ? "ko-KR" : locale === "ja" ? "ja-JP" : locale === "zh" ? "zh-CN" : "en-US";

  return (
    <Section id="gallery">
      <SectionHeading eyebrow="Gallery" title={ui.galleryTitle} lead={ui.galleryLead} />

      {posts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="text-sm text-muted">{ui.galleryComing}</p>
        </div>
      ) : (
        <div className="mt-12 space-y-20">
          {posts.map((post) => {
            const blocks = postToBlocks(post);
            return (
              <article key={post.id} className="mx-auto max-w-3xl">
                <h3 className="break-keep font-display text-2xl font-bold sm:text-3xl">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-xs text-muted">
                  {new Date(post.created_at).toLocaleDateString(dateFmt)}
                </p>
                <div className="mt-6 space-y-10">
                  {blocks.map((b, i) => (
                    <BlockView key={i} block={b} title={post.title} />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </Section>
  );
}
