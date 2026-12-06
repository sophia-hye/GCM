import Image from "next/image";
import { Section, SectionHeading, Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { getDict, getUI } from "@/lib/site-content";

const CLASS_IMAGES: Record<string, string> = {
  KIDS: "/img/kids-class.webp",
  ADULT: "/img/adult-class.webp",
};

/** 단일 취미 클래스(키즈/성인) 상세 — /kids, /amateurs 페이지용 */
export async function RecreationalClass({
  classKey,
  eyebrow,
  videoId,
  id,
}: {
  classKey: "KIDS" | "ADULT";
  eyebrow: string;
  /** 지정 시 좌측 이미지 대신 유튜브 쇼츠(세로)를 페이지 안에서 바로 재생한다. */
  videoId?: string;
  /** 섹션 앵커 id (페이지 내 이동용). */
  id?: string;
}) {
  const locale = await getLocale();
  const { recreational } = getDict(locale);
  const ui = getUI(locale);
  const c = recreational.classes.find((x) => x.key === classKey);
  if (!c) return null;

  return (
    <Section id={id} tone="muted">
      <SectionHeading eyebrow={eyebrow} title={c.title} lead={c.desc} />
      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
        {videoId ? (
          <div className="mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-2xl border border-line bg-black lg:mx-0">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1`}
              title={c.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        ) : CLASS_IMAGES[classKey] ? (
          <Image
            src={CLASS_IMAGES[classKey]}
            alt={c.title}
            width={1536}
            height={1024}
            className="aspect-[3/2] w-full rounded-2xl border border-line object-cover"
          />
        ) : null}
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-court">
              {c.key}
            </span>
            {c.age ? <span className="text-sm text-muted">{c.age}</span> : null}
          </div>
          <ul className="mt-6 space-y-3 text-base text-ink/90">
            {c.points.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span className="text-court">·</span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href={classKey === "ADULT" ? "/apply/adult" : "/contact"} variant="court">
              {ui.classApply}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
