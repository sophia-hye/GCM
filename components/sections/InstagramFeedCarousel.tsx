"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type IgPost = {
  id: string;
  image: string;
  permalink: string;
  caption?: string;
  likeCount?: number | null;
  commentCount?: number | null;
  isAlbum?: boolean;
  isVideo?: boolean;
};

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M12 21s-7.5-4.6-10-9.1C.3 8.6 2 5.5 5.2 5.5c2 0 3.2 1.1 3.8 2.2.6-1.1 1.8-2.2 3.8-2.2 3.2 0 4.9 3.1 3.2 6.4C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}
function CommentIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
    </svg>
  );
}
function AlbumIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="8" y="3" width="13" height="13" rx="2.5" />
      <path d="M4 8v11a2 2 0 0 0 2 2h11" />
    </svg>
  );
}

export function InstagramFeedCarousel({ posts }: { posts: IgPost[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = posts.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearInterval(t);
  }, [paused, count]);

  if (count === 0) return null;
  const post = posts[index];

  return (
    <div
      className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#c9a877]/20 bg-[#201b14]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <a
        href={post.permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-square w-full overflow-hidden bg-[#161109]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.caption ? post.caption.slice(0, 60) : "GCM 인스타그램 게시물"}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {(post.isAlbum || post.isVideo) && (
          <span className="absolute right-3 top-3 text-white/90 drop-shadow">
            <AlbumIcon />
          </span>
        )}
      </a>

      <div className="px-5 pb-5 pt-4">
        {post.caption ? (
          <p className="line-clamp-2 break-keep text-sm leading-relaxed text-white/75">
            {post.caption}
          </p>
        ) : null}

        {(typeof post.likeCount === "number" || typeof post.commentCount === "number") && (
          <div className="mt-3 flex items-center gap-5 text-sm text-[#c9a877]">
            {typeof post.likeCount === "number" && (
              <span className="inline-flex items-center gap-1.5">
                <HeartIcon /> {post.likeCount}
              </span>
            )}
            {typeof post.commentCount === "number" && (
              <span className="inline-flex items-center gap-1.5">
                <CommentIcon /> {post.commentCount}
              </span>
            )}
          </div>
        )}

        {count > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {posts.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`${i + 1}번째 게시물 보기`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-5 bg-[#c9a877]" : "w-2 bg-[#c9a877]/30 hover:bg-[#c9a877]/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
