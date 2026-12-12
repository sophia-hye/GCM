import { computeRoster } from "@/lib/supporters-apply";

/**
 * 서포터즈 정원 현황 — 한정 정원(잔여석) 표시.
 * '목표 달성'이 아니라 '정원 N명 한정'의 소수 정예 멤버십 톤(금액 비노출).
 * light=true 는 어두운 배경(Gate 히어로) 위에서 밝은 텍스트/트랙을 쓴다.
 */
export function SupportersFunding({
  count,
  light = false,
}: {
  count: number;
  light?: boolean;
}) {
  const r = computeRoster(count);
  const fill = r.percent;

  const labelMuted = light ? "text-white/70" : "text-muted";
  const labelStrong = light ? "text-white" : "text-ink";
  const accent = light ? "text-lime" : "text-court";
  const track = light ? "bg-white/20" : "bg-court/15";
  const fillColor = light ? "bg-lime" : "bg-court";
  const cardBorder = light ? "border-white/20 bg-white/5" : "border-line bg-card/50";

  return (
    <div
      className={`mx-auto w-full max-w-md rounded-2xl border ${cardBorder} p-5 text-left backdrop-blur-sm`}
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${accent}`}>
            한정 정원
          </p>
          <p className={`mt-1.5 font-display text-3xl font-bold leading-none ${labelStrong}`}>
            {r.count.toLocaleString("ko-KR")}
            <span className="text-xl">/{r.capacity.toLocaleString("ko-KR")}명</span>
          </p>
        </div>
        <div className={`text-right text-xs leading-relaxed ${labelMuted}`}>
          {r.full ? (
            <b className={labelStrong}>정원 마감</b>
          ) : (
            <>
              잔여 <b className={labelStrong}>{r.remaining.toLocaleString("ko-KR")}석</b>
            </>
          )}
        </div>
      </div>

      <div
        className={`mt-3 h-3 w-full overflow-hidden rounded-full ${track}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={r.capacity}
        aria-valuenow={r.count}
        aria-label={`서포터즈 정원 ${r.capacity}명 중 ${r.count}명 합류`}
      >
        <div
          className={`h-full rounded-full ${fillColor} transition-[width] duration-700 ease-out`}
          style={{ width: `${fill}%` }}
        />
      </div>

      <div className={`mt-2 flex items-center justify-between text-[11px] ${labelMuted}`}>
        <span>현재 {r.count.toLocaleString("ko-KR")}명 합류</span>
        <span>정원 {r.capacity.toLocaleString("ko-KR")}명</span>
      </div>

      <p className={`mt-3 break-keep text-[11px] leading-relaxed ${labelMuted}`}>
        추천과 검증을 거친 분들만 함께하는 소수 정예 서포터즈입니다.
      </p>
    </div>
  );
}
