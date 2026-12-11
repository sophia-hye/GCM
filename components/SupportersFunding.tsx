import { computeFunding, formatWon } from "@/lib/supporters-apply";

/**
 * 서포터즈 신청 현황 — 펀딩형 progress bar(공개).
 * 인원 × 월회비로 '목표 금액'을 채우고, 초과 시 "250% 목표 달성" 식으로 표시한다.
 * light=true 는 어두운 배경(Gate 히어로) 위에서 밝은 텍스트/트랙을 쓴다.
 */
export function SupportersFunding({
  count,
  light = false,
}: {
  count: number;
  light?: boolean;
}) {
  const f = computeFunding(count);
  const fill = Math.min(Math.max(f.percent, 0), 100);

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
            신청 현황
          </p>
          <p className={`mt-1.5 font-display text-3xl font-bold leading-none ${labelStrong}`}>
            {f.percent}
            <span className="text-xl">%</span>{" "}
            <span className={`text-sm font-semibold ${accent}`}>
              {f.exceeded ? "목표 달성 🎉" : "달성"}
            </span>
          </p>
        </div>
        <div className={`text-right text-xs leading-relaxed ${labelMuted}`}>
          현재 <b className={labelStrong}>{f.count.toLocaleString("ko-KR")}명</b> 참여
          <br />월 {formatWon(f.amount)}
        </div>
      </div>

      <div
        className={`mt-3 h-3 w-full overflow-hidden rounded-full ${track}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={fill}
        aria-label={`서포터즈 신청 현황 ${f.percent}% 달성`}
      >
        <div
          className={`h-full rounded-full ${fillColor} transition-[width] duration-700 ease-out`}
          style={{ width: `${fill}%` }}
        />
      </div>

      <div className={`mt-2 flex items-center justify-between text-[11px] ${labelMuted}`}>
        <span>월 {formatWon(f.amount)}</span>
        <span>목표 월 {formatWon(f.goal)}</span>
      </div>
    </div>
  );
}
