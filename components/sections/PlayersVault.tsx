import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

type Bi = I18nText;

/**
 * 다크 Vault 뒤로 흐릿하게 깔리는 데코 타일(잠긴 기록 느낌). 모두 aria-hidden.
 * 실제 사진 대신 순수 CSS 타일만 사용해 다른 페이지 이미지와 중복되지 않는다.
 */
type Tile =
  | { k: "bars"; lines: number[] }
  | { k: "shot"; h: number }
  | { k: "grid" };

const BACKDROP: Tile[] = [
  { k: "shot", h: 150 },
  { k: "bars", lines: [100, 86, 70] },
  { k: "grid" },
  { k: "shot", h: 120 },
  { k: "bars", lines: [92, 100, 64, 80] },
  { k: "shot", h: 170 },
  { k: "bars", lines: [100, 74, 90] },
  { k: "grid" },
  { k: "shot", h: 130 },
  { k: "bars", lines: [88, 100, 68, 94] },
];

const CHIPS: Bi[] = [
  { ko: "훈련 일지", en: "Training log" },
  { ko: "피지컬 데이터", en: "Physical data" },
  { ko: "훈련 사진·영상", en: "Photos & video" },
  { ko: "학업 기록", en: "Academic record" },
  { ko: "코치 코멘트", en: "Coach comments" },
  { ko: "진로 노트", en: "Career notes" },
];

const UI = {
  lockedTitle: { ko: "선수 전용 공간", en: "Players' Vault" },
  lockedDesc: {
    ko: "로그인한 GCM 선수와 담당 코치, 보호자에게만 공개됩니다.",
    en: "Open only to logged-in GCM players, their coach and guardians.",
  },
  memberTitle: { ko: "곧 나의 기록이 여기에 쌓입니다", en: "Your records will gather here soon" },
  memberDesc: {
    ko: "선수별 성장 기록 공간을 순차적으로 열어가고 있습니다.",
    en: "We're opening each player's growth-record space, step by step.",
  },
  loginCta: { ko: "선수 로그인", en: "Player login" },
} satisfies Record<string, Bi>;

function CenterLock() {
  return (
    <span className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full border border-court/40 bg-[#1b1710] text-[#e68a63] shadow-[0_0_44px_rgba(194,73,43,0.45)]">
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </span>
  );
}

/** 회전하는 "GCM · PLAYERS ONLY" 원형 씰. */
function RotatingSeal() {
  return (
    <div
      className="absolute inset-0 motion-safe:animate-spin motion-safe:[animation-duration:26s]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path id="gcm-vault-seal" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text
          className="fill-[#d4663f] font-display uppercase"
          fontSize="13"
          fontWeight="600"
          letterSpacing="2"
          textLength="515"
          lengthAdjust="spacing"
        >
          <textPath href="#gcm-vault-seal" startOffset="0">
            GCM · PLAYERS ONLY · GCM · PLAYERS ONLY ·
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export async function PlayersVault({
  isLoggedIn,
  loginHref,
}: {
  isLoggedIn: boolean;
  loginHref: string;
}) {
  const locale = await getLocale();
  const t = (b: Bi) => pick(locale, b);

  return (
    <div className="mt-12">
      <div className="relative overflow-hidden rounded-[28px] border border-court/25 bg-[#211c14]">
        {/* 잠긴 기록(데코) — 아주 흐릿하게 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none columns-2 gap-3 p-4 opacity-[0.14] blur-[8px] sm:columns-3"
        >
          {BACKDROP.map((tile, i) =>
            tile.k === "shot" ? (
              <div
                key={i}
                className="mb-3 rounded-lg bg-gradient-to-br from-court/45 via-[#d4663f]/25 to-[#1b1710]/40"
                style={{ height: `${tile.h}px` }}
              />
            ) : tile.k === "grid" ? (
              <div key={i} className="mb-3 grid grid-cols-5 gap-1.5 rounded-lg bg-white/10 p-4">
                {Array.from({ length: 20 }).map((_, j) => (
                  <span key={j} className="aspect-square rounded-sm bg-white/20" />
                ))}
              </div>
            ) : (
              <div key={i} className="mb-3 space-y-2 rounded-lg bg-white/10 p-4">
                {tile.lines.map((w, j) => (
                  <span key={j} className="block h-2.5 rounded-full bg-white/25" style={{ width: `${w}%` }} />
                ))}
              </div>
            ),
          )}
        </div>

        {/* 따뜻한 글로우 + 다크 비네트 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,102,63,0.22),transparent_58%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#211c14]/80 via-[#211c14]/90 to-[#1b1710]"
        />

        {/* 콘텐츠 */}
        <div className="relative px-6 py-16 text-center sm:py-20">
          <div className="relative mx-auto flex h-48 w-48 items-center justify-center">
            <RotatingSeal />
            <CenterLock />
          </div>

          <h3 className="mt-9 break-keep font-display text-2xl font-bold text-[#f0e9da] sm:text-3xl">
            {t(isLoggedIn ? UI.memberTitle : UI.lockedTitle)}
          </h3>
          <p className="mx-auto mt-3 max-w-md break-keep text-sm leading-relaxed text-[#f0e9da]/65">
            {t(isLoggedIn ? UI.memberDesc : UI.lockedDesc)}
          </p>

          {!isLoggedIn ? (
            <div className="mt-8">
              <a
                href={loginHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-court to-[#d4663f] px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-court/30 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                </svg>
                {t(UI.loginCta)}
              </a>
            </div>
          ) : null}
        </div>
      </div>

      {/* 보관 항목 칩 */}
      <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
        {CHIPS.map((c) => (
          <li
            key={c.en}
            className="rounded-full border border-line bg-card/50 px-4 py-2 text-xs font-medium text-muted"
          >
            {t(c)}
          </li>
        ))}
      </ul>
    </div>
  );
}
