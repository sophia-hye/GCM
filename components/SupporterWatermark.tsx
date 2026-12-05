/**
 * 서포터즈 전용 페이지 워터마크 — 로그인한 회원의 식별 정보(이메일/ID)를
 * 화면 전체에 반복 타일로 깔아, 캡처·외부 유출 시 유포자를 추적할 수 있게 한다.
 *
 * - position: fixed 로 뷰포트를 덮으므로 어느 스크롤 위치에서 캡처해도 함께 찍힌다.
 * - pointer-events-none: 클릭/스크롤을 방해하지 않는다.
 * - 실질적 DRM 이 아닌 '억제 + 추적' 장치. 실제 접근 차단은 서버사이드 승인 검증이 담당한다.
 */
export function SupporterWatermark({ label }: { label: string }) {
  // 뷰포트를 충분히 덮도록 반복(회전 시 모서리까지 채우려면 넉넉히).
  // 간격을 넓히고 수·불투명도를 낮춰, 추적 기능은 유지하되 본문 가독성을 확보한다.
  const tiles = Array.from({ length: 220 });
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 select-none overflow-hidden"
    >
      <div className="absolute left-1/2 top-1/2 flex h-[220vmax] w-[220vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[24deg] flex-wrap content-start justify-center gap-x-[5.5rem] gap-y-[4.5rem] opacity-[0.07]">
        {tiles.map((_, i) => (
          <span
            key={i}
            className="whitespace-nowrap text-[11px] font-semibold tracking-wider text-ink"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
