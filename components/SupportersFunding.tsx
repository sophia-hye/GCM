import { computeRoster } from "@/lib/supporters-apply";

const GOLD = "#c9a877";

/** 네 모서리 황동 볼트 — 명판 질감 */
function Bolt({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute h-1.5 w-1.5 rounded-full ${className}`}
      style={{
        background: "radial-gradient(circle at 35% 35%, #e9d6a8, #9c7b45)",
        boxShadow: "0 0 4px rgba(201,168,119,0.5)",
      }}
    />
  );
}

/**
 * 서포터즈 정원 현황 — '명예의 전당' 명판 톤(VIP).
 * 황동 프레임 + 모서리 볼트 + GCM 크레스트 + 각인된 세리프 카운트.
 * 좌석 그리드(예매 느낌)를 걷어내고, 진행은 얇은 각인 라인 하나로만.
 * 금액 비노출 · 전국 한정 N인 · '이름을 새기다' 톤.
 * (light prop은 하위호환용으로 받되 사용하지 않음)
 */
export function SupportersFunding({ count }: { count: number; light?: boolean }) {
  const r = computeRoster(count);

  return (
    <div
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl p-[3px] shadow-[0_26px_80px_-26px_rgba(0,0,0,0.92)]"
      style={{
        background:
          "linear-gradient(160deg, rgba(201,168,119,0.5), rgba(201,168,119,0.08) 42%, rgba(201,168,119,0.45))",
      }}
    >
      <div
        className="relative overflow-hidden rounded-[13px] px-6 py-8 text-center"
        style={{
          background:
            "radial-gradient(135% 120% at 50% 0%, #2a2318 0%, #1d1812 55%, #161109 100%)",
        }}
      >
        {/* 내부 음각 프레임 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-3 rounded-[9px] border border-[#c9a877]/25"
        />
        {/* 네 모서리 황동 볼트 */}
        <Bolt className="left-4 top-4" />
        <Bolt className="right-4 top-4" />
        <Bolt className="bottom-4 left-4" />
        <Bolt className="bottom-4 right-4" />

        <div className="relative">
          {/* GCM 크레스트 */}
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a877]/40">
            <span className="font-display text-[11px] font-bold tracking-[0.12em] text-[#c9a877]">
              GCM
            </span>
          </div>

          <p
            className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-[#d8bd8c]"
            style={{ textShadow: "0 1px 0 rgba(0,0,0,0.6)" }}
          >
            GCM Honors Supporters
          </p>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-white/40">
            명예 서포터즈 · 전국 한정 {r.capacity}인
          </p>

          {/* 장식 디바이더 */}
          <div className="mx-auto mt-5 flex max-w-[210px] items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c9a877]/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#c9a877]/70" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c9a877]/40" />
          </div>

          {/* 각인된 카운트 */}
          <p
            className="mt-5 font-display text-5xl font-bold leading-none"
            style={{
              color: "#f0e3c6",
              textShadow: "0 2px 1px rgba(0,0,0,0.7), 0 -1px 0 rgba(255,255,255,0.08)",
            }}
          >
            {String(r.count).padStart(2, "0")}
            <span className="text-2xl text-white/25"> / {r.capacity}</span>
          </p>

          <p className="mt-3 break-keep text-sm leading-relaxed text-white/55">
            {r.full
              ? `${r.capacity}인의 이름이 모두 새겨졌습니다.`
              : r.count > 0
                ? `지금까지 ${r.count}인의 이름이 새겨졌습니다.`
                : "첫 번째로 기록될 분을 기다립니다."}
          </p>

          {/* 진행 — 좌석 그리드 대체, 얇은 각인 라인 하나 */}
          <div
            className="mx-auto mt-5 h-1.5 w-full max-w-[240px] overflow-hidden rounded-full"
            style={{
              background: "rgba(255,255,255,0.06)",
              boxShadow: "inset 0 1px 2px rgba(0,0,0,0.6)",
            }}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={r.capacity}
            aria-valuenow={r.count}
            aria-label={`전국 한정 ${r.capacity}인 중 ${r.count}인 합류`}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${r.percent}%`,
                background: "linear-gradient(90deg,#b8935a,#e2c68c)",
              }}
            />
          </div>
          <p
            className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em]"
            style={{ color: GOLD }}
          >
            {r.full ? "자리 마감" : `남은 자리 ${r.remaining}`}
          </p>

          <p className="mx-auto mt-5 max-w-xs break-keep text-[11px] leading-relaxed text-white/40">
            추천과 검증을 거친 분들만 새겨지게 되는 명예 서포터즈입니다.
          </p>
        </div>
      </div>
    </div>
  );
}
