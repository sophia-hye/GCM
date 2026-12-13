// GCM 인스타(@gcm_tennis) 피드 위젯 — 프로필 헤더 + 최신 4개 캐러셀.
// Behold(behold.so) JSON 피드에서 "항상 최신 4개"를 가져온다.
// 설정: Behold에서 @gcm_tennis 피드를 만들고 feed id 를 아래 FEED_ID 또는 환경변수 BEHOLD_FEED_ID 에 넣는다.
import { InstagramFeedCarousel, type IgPost } from "@/components/sections/InstagramFeedCarousel";

const HANDLE = "gcm_tennis";
const PROFILE_URL = `https://www.instagram.com/${HANDLE}/`;
const BIO = "고성능 테니스 아카데미 · 기술·피지컬·멘탈을 통합한 엘리트 육성";

// Behold feed id (behold.so에서 발급). 넣으면 Vercel env 없이 바로 켜진다. (env 가 있으면 우선)
const FEED_ID = "";

type BeholdSize = { mediaUrl?: string };
type BeholdPost = {
  id?: string;
  mediaType?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  permalink?: string;
  caption?: string;
  prompt?: string;
  likeCount?: number;
  commentsCount?: number;
  commentCount?: number;
  sizes?: { small?: BeholdSize; medium?: BeholdSize; large?: BeholdSize; full?: BeholdSize };
};
type BeholdProfile = {
  username?: string;
  biography?: string;
  followersCount?: number;
  mediaCount?: number;
};

function pickImage(p: BeholdPost): string {
  return (
    p.sizes?.medium?.mediaUrl ||
    p.sizes?.large?.mediaUrl ||
    p.sizes?.small?.mediaUrl ||
    p.sizes?.full?.mediaUrl ||
    p.mediaUrl ||
    p.thumbnailUrl ||
    ""
  );
}

async function fetchFeed(
  feedId: string,
): Promise<{ posts: IgPost[]; profile: BeholdProfile | null }> {
  try {
    const res = await fetch(`https://feeds.behold.so/${feedId}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return { posts: [], profile: null };
    const data: unknown = await res.json();
    const obj = (data ?? {}) as Record<string, unknown>;
    const raw: BeholdPost[] = Array.isArray(data)
      ? (data as BeholdPost[])
      : ((obj.posts as BeholdPost[]) ?? (obj.feed as BeholdPost[]) ?? []);
    const profile = (obj.profile as BeholdProfile) ?? null;
    const posts: IgPost[] = raw
      .map((p) => ({
        id: String(p.id ?? pickImage(p)),
        image: pickImage(p),
        permalink: p.permalink || PROFILE_URL,
        caption: (p.caption || p.prompt || "").trim() || undefined,
        likeCount: typeof p.likeCount === "number" ? p.likeCount : null,
        commentCount:
          typeof p.commentsCount === "number"
            ? p.commentsCount
            : typeof p.commentCount === "number"
              ? p.commentCount
              : null,
        isAlbum: p.mediaType === "CAROUSEL_ALBUM",
        isVideo: p.mediaType === "VIDEO",
      }))
      .filter((p) => p.image)
      .slice(0, 4);
    return { posts, profile };
  } catch {
    return { posts: [], profile: null };
  }
}

function InstaIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
    </svg>
  );
}
function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.5a3 3 0 0 1 0 5.8M16.5 19a5.5 5.5 0 0 0-2-4.3" />
    </svg>
  );
}

export async function SupportersInstagram() {
  const feedId = process.env.BEHOLD_FEED_ID || FEED_ID;
  const { posts, profile } = feedId ? await fetchFeed(feedId) : { posts: [], profile: null };

  return (
    <section className="border-t border-[#c9a877]/15 py-16 sm:py-20">
      <div className="mx-auto max-w-md px-5 text-center sm:px-8">
        <h2 className="font-display text-2xl font-bold text-white/85 sm:text-3xl">
          Follow us on Instagram
        </h2>

        {/* 프로필 헤더 */}
        <div className="mt-7 flex flex-col items-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a877]/40 font-display text-base font-bold tracking-tight text-[#d8bd8c]">
            GCM
          </span>
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 font-display text-lg font-bold text-white transition hover:text-[#d8bd8c]"
          >
            @{HANDLE}
          </a>

          {profile &&
            (typeof profile.mediaCount === "number" ||
              typeof profile.followersCount === "number") && (
              <div className="mt-2 flex items-center justify-center gap-4 text-sm text-[#c9a877]">
                {typeof profile.mediaCount === "number" && (
                  <span className="inline-flex items-center gap-1.5">
                    <GridIcon /> {profile.mediaCount}
                  </span>
                )}
                {typeof profile.followersCount === "number" && (
                  <span className="inline-flex items-center gap-1.5">
                    <PeopleIcon /> {profile.followersCount}
                  </span>
                )}
              </div>
            )}

          <p className="mt-3 break-keep text-sm leading-relaxed text-white/55">
            {profile?.biography?.trim() || BIO}
          </p>
        </div>

        {/* 최신 4개 캐러셀 또는 폴백 */}
        <div className="mt-8">
          {posts.length > 0 ? (
            <InstagramFeedCarousel posts={posts} />
          ) : (
            <div className="mx-auto w-full max-w-md rounded-2xl border border-dashed border-[#c9a877]/25 px-6 py-12">
              <p className="break-keep text-sm leading-relaxed text-white/55">
                훈련과 성장의 순간을 인스타그램에서 가장 먼저 만나보세요.
              </p>
            </div>
          )}
        </div>

        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#c9a877] px-6 py-2.5 text-sm font-semibold text-[#1a1610] transition hover:bg-[#d8bd8c]"
        >
          <InstaIcon />
          인스타그램에서 더 보기
        </a>
      </div>
    </section>
  );
}
