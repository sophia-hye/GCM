import { computeRoster } from "@/lib/supporters-apply";

const GOLD = "#c9a877";

/**
 * 서포터즈 정원 현황 — 다크 '클레이 블랙' 프리미엄 카드(샤롯데 마퀴 톤).
 * 광택 있는 딥 블랙 + 상단 골드 헤어라인 + 가는 레터스페이싱으로 럭셔리하게.
 * '목표/달성'이 아니라 '전국 한정 N석'의 초대형 멤버십(금액 비노출).
 * (light prop은 하위호환용으로 받되 사용하지 않음)
 */
export function SupportersFunding({ count }: { count: number; light?: boolean }) {
  const r = computeRoster(count);

  return (
    <div
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#c9a877]/20 p-5 text-left shadow-[0_22px_70px_-24px_rgba(0,0,0,0.9)]"
      style={{
        background:
          "radial-gradient(135% 110% at 50% 0%, #1b150d 0%, #0b0a08 52%, #060504 100%)",
      }}
    >
      {/* 마퀴 글로스 — 상단 골드 헤어라인 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c9a877]/45 to-transparent"
      />

      <div className="relative">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em]">
          <span className="text-[#c9a877]">Members Only</span>
          <span className="text-white/25">REF · GCM-SUP-{r.capacity}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              전국 한정 정원
            </p>
            <p className="mt-1.5 font-display text-4xl font-bold leading-none text-white">
              {r.count.toLocaleString("ko-KR")}
              <span className="text-xl text-white/30">
                /{r.capacity.toLocaleString("ko-KR")}
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              {r.full ? "마감" : "잔여"}
            </p>
            <p className="mt-1 font-display text-2xl font-bold" style={{ color: GOLD }}>
              {r.full ? "0" : r.remaining.toLocaleString("ko-KR")}
              <span className="text-sm">석</span>
            </p>
          </div>
        </div>

        {/* 좌석 배치도 — 정원만큼의 칸, 채워진 자리는 골드 */}
        <div
          className="mt-4 grid gap-[3px]"
          style={{
            gridTemplateColumns: `repeat(${Math.min(r.capacity, 25)}, minmax(0, 1fr))`,
          }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={r.capacity}
          aria-valuenow={r.count}
          aria-label={`전국 한정 ${r.capacity}석 중 ${r.count}석 합류`}
        >
          {Array.from({ length: r.capacity }).map((_, i) => (
            <span
              key={i}
              className="h-4 rounded-[2px]"
              style={{
                background:
                  i < r.count
                    ? "linear-gradient(180deg,#e2c68c,#b8935a)"
                    : "rgba(255,255,255,0.06)",
              }}
            />
          ))}
        </div>

        <p className="mt-4 break-keep text-[11px] leading-relaxed text-white/45">
          추천과 검증을 거친 분들만 합류하는 소수 정예 멤버십입니다.
        </p>
      </div>
    </div>
  );
}
