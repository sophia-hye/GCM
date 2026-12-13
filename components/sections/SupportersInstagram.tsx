// GCM 인스타(@gcm_tennis) 피드 마퀴 — Behold(behold.so) JSON 피드를 받아
// 사이트 톤의 가로 마퀴로 렌더한다. 피드가 연결되기 전/실패 시엔 팔로우 CTA 폴백.
// 설정: Behold에서 @gcm_tennis 피드를 만들고 feed id 를 환경변수 BEHOLD_FEED_ID 에 넣는다.

const HANDLE = "gcm_tennis";
const PROFILE_URL = `https://www.instagram.com/${HANDLE}/`;

// Behold(behold.so)에서 @gcm_tennis 피드를 만든 뒤 받은 Feed ID 를 아래 따옴표 안에 넣으면
// 환경변수 설정 없이 바로 실시간 피드가 켜진다. (환경변수 BEHOLD_FEED_ID 가 있으면 그게 우선)
const FEED_ID = "";

type IgPost = { id: string; image: string; permalink: string };

type BeholdSize = { mediaUrl?: string };
type BeholdPost = {
  id?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  permalink?: string;
  sizes?: { small?: BeholdSize; medium?: BeholdSize; large?: BeholdSize; full?: BeholdSize };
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

async function fetchFeed(feedId: string): Promise<IgPost[]> {
  try {
    const res = await fetch(`https://feeds.behold.so/${feedId}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data: unknown = await res.json();
    const raw: BeholdPost[] = Array.isArray(data)
      ? (data as BeholdPost[])
      : (((data as Record<string, unknown>)?.posts as BeholdPost[]) ??
        ((data as Record<string, unknown>)?.feed as BeholdPost[]) ??
        []);
    return raw
      .map((p) => ({
        id: String(p.id ?? pickImage(p)),
        image: pickImage(p),
        permalink: p.permalink || PROFILE_URL,
      }))
      .filter((p) => p.image)
      .slice(0, 16);
  } catch {
    return [];
  }
}

function InstaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

export async function SupportersInstagram() {
  const feedId = process.env.BEHOLD_FEED_ID || FEED_ID;
  const posts = feedId ? await fetchFeed(feedId) : [];

  return (
    <section className="border-t border-[#c9a877]/15 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#c9a877]">
              Instagram
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              @{HANDLE}
            </h2>
          </div>
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#c9a877] px-5 py-2.5 text-sm font-semibold text-[#1a1610] transition hover:bg-[#d8bd8c]"
          >
            <InstaIcon />
            팔로우
          </a>
        </div>

        {posts.length > 0 ? (
          <div className="gcm-marquee mt-8">
            <div className="gcm-marquee-track gap-3">
              {[...posts, ...posts].map((p, i) => (
                <a
                  key={`${p.id}-${i}`}
                  href={p.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block h-44 w-44 shrink-0 overflow-hidden rounded-xl border border-[#c9a877]/15 bg-[#241f18] sm:h-52 sm:w-52"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt="GCM 인스타그램 게시물"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#c9a877]/25 px-6 py-12 text-center">
            <p className="break-keep text-sm leading-relaxed text-white/55">
              훈련과 성장의 순간을 인스타그램에서 가장 먼저 만나보세요.
            </p>
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#c9a877]/40 px-5 py-2.5 text-sm font-semibold text-[#d8bd8c] transition hover:border-[#c9a877]"
            >
              <InstaIcon />
              @{HANDLE} 바로가기
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
