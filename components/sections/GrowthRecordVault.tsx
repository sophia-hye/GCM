import Image from "next/image";
import { Button } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

type Bi = I18nText;

/** 흐릿하게 깔리는 데코용 "성장 기록" 타일. 모두 aria-hidden 처리(미리보기 연출). */
type Tile =
  | { k: "photo"; src: string }
  | { k: "note"; date: string; lines: number[] }
  | { k: "routine" }
  | { k: "calendar" };

const TILES: Tile[] = [
  { k: "photo", src: "/img/elite-hero.webp" },
  { k: "note", date: "11.28", lines: [100, 92, 70] },
  { k: "photo", src: "/img/winter-camp-hero.webp" },
  { k: "routine" },
  { k: "photo", src: "/img/kids-curriculum-photo.webp" },
  { k: "note", date: "11.24", lines: [100, 80, 95, 60] },
  { k: "calendar" },
  { k: "photo", src: "/img/tactical-training-hero.webp" },
  { k: "note", date: "11.19", lines: [90, 100, 72] },
  { k: "photo", src: "/img/scholarship-team.jpg" },
  { k: "routine" },
  { k: "photo", src: "/img/why-junior-tennis-hero.webp" },
  { k: "note", date: "11.12", lines: [100, 88, 94, 66] },
  { k: "photo", src: "/img/winter-camp-cta.webp" },
  { k: "calendar" },
  { k: "photo", src: "/img/main-clay.png" },
];

function BlurBar({ w }: { w: number }) {
  return <span className="block h-2.5 rounded-full bg-ink/15" style={{ width: `${w}%` }} />;
}

function TileCard({ tile }: { tile: Tile }) {
  const base = "mb-4 break-inside-avoid overflow-hidden rounded-xl border border-line bg-card/60";
  if (tile.k === "photo") {
    return (
      <div className={base}>
        <Image
          src={tile.src}
          alt=""
          width={400}
          height={300}
          className="h-auto w-full object-cover"
        />
      </div>
    );
  }
  if (tile.k === "note") {
    return (
      <div className={`${base} p-4`}>
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-court/10 px-2 py-0.5 text-[11px] font-semibold text-court">
            {tile.date}
          </span>
          <span className="h-2.5 w-14 rounded-full bg-ink/10" />
        </div>
        <div className="space-y-2">
          {tile.lines.map((w, i) => (
            <BlurBar key={i} w={w} />
          ))}
        </div>
        <div className="mt-4 flex gap-1.5">
          <span className="h-5 w-12 rounded-full bg-ink/10" />
          <span className="h-5 w-10 rounded-full bg-ink/10" />
        </div>
      </div>
    );
  }
  if (tile.k === "routine") {
    return (
      <div className={`${base} p-4`}>
        <span className="h-2.5 w-20 rounded-full bg-ink/15" />
        <div className="mt-4 flex items-end gap-2">
          {[60, 85, 45, 95, 70, 55, 80].map((h, i) => (
            <span key={i} className="w-full rounded-t bg-court/30" style={{ height: `${h * 0.5}px` }} />
          ))}
        </div>
      </div>
    );
  }
  // calendar
  return (
    <div className={`${base} p-4`}>
      <span className="h-2.5 w-16 rounded-full bg-ink/15" />
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-[3px] ${i % 5 === 0 ? "bg-court/40" : "bg-ink/10"}`}
          />
        ))}
      </div>
    </div>
  );
}

function LockBadge() {
  return (
    <span className="relative flex h-16 w-16 items-center justify-center">
      <span className="absolute inset-0 rounded-full bg-court/20 blur-md" aria-hidden="true" />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-court/30 bg-court text-white shadow-lg">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </span>
    </span>
  );
}

const UI = {
  lockedTitle: { ko: "GCM 선수 전용 성장 기록", en: "A growth journal for GCM players only" },
  lockedDesc: {
    ko: "훈련·학업·일정·루틴을 기록한 수많은 사진과 글이 이 안에 차곡차곡 쌓입니다. GCM 선수 회원으로 로그인하면 나의 전체 기록을 볼 수 있습니다.",
    en: "Countless photos and entries — training, academics, schedules and routines — stack up inside. Log in as a GCM player member to see your full record.",
  },
  memberTitle: { ko: "성장 기록을 준비하고 있습니다", en: "Your growth journal is coming" },
  memberDesc: {
    ko: "선수별 성장 기록 공간을 순차적으로 열어가고 있습니다. 곧 이곳에서 나의 사진과 기록을 확인하실 수 있습니다.",
    en: "We're rolling out each player's growth-record space. You'll soon find your photos and entries here.",
  },
  previewTag: { ko: "미리보기", en: "Preview" },
  loginCta: { ko: "GCM 선수 로그인", en: "Log in as a GCM player" },
  chips: {
    ko: "사진 · 성장 일지 · 주간 루틴 · 일정 관리",
    en: "Photos · Journal · Weekly routine · Schedule",
  },
} satisfies Record<string, Bi>;

export async function GrowthRecordVault({
  isLoggedIn,
  loginHref,
}: {
  isLoggedIn: boolean;
  loginHref: string;
}) {
  const locale = await getLocale();
  const t = (b: Bi) => pick(locale, b);

  return (
    <div className="relative mt-12 overflow-hidden rounded-3xl border border-line">
      {/* 흐릿하게 깔리는 기록 월(데코) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none p-5 blur-[6px] [column-fill:_balance] columns-2 gap-4 opacity-90 sm:columns-3 lg:columns-4"
      >
        {TILES.map((tile, i) => (
          <TileCard key={i} tile={tile} />
        ))}
      </div>

      {/* 유리질감 오버레이 */}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-base/40 via-base/70 to-base/95 p-6 backdrop-blur-[2px]">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-base/80 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-10">
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-court/25 bg-court/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-court">
            {t(UI.previewTag)}
          </span>
          <div className="flex justify-center">
            <LockBadge />
          </div>
          <h3 className="mt-5 break-keep font-display text-xl font-bold text-court-bright sm:text-2xl">
            {t(isLoggedIn ? UI.memberTitle : UI.lockedTitle)}
          </h3>
          <p className="mt-3 break-keep text-sm leading-relaxed text-muted">
            {t(isLoggedIn ? UI.memberDesc : UI.lockedDesc)}
          </p>
          <p className="mt-4 text-xs font-medium tracking-wide text-ink/60">{t(UI.chips)}</p>
          {!isLoggedIn ? (
            <div className="mt-7">
              <Button href={loginHref} variant="court">
                {t(UI.loginCta)}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
