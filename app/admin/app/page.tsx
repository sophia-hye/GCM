import Image from "next/image";

export const metadata = { title: "앱 소개 | GCM Admin" };

type Shot = { src: string; caption: string; w: number; h: number };

type Perspective = {
  eyebrow: string;
  title: string;
  lead: string;
  points: string[];
  screens: Shot[];
};

// 지금 바로 도입 가능한 운영 역량(현재 앱에 탑재되어 동작).
const KEY_POINTS: { title: string; desc: string }[] = [
  {
    title: "상주 직원 없이 원격 운영",
    desc: "코트에 비치된 NFC 태그를 탭해 출석. 코트 태그 매칭 검증으로 부정 출석을 차단합니다.",
  },
  {
    title: "실시간 출석 로그",
    desc: "누가·언제 출석했는지 즉시 확인. 수업별·코트별로 기록이 남습니다.",
  },
  {
    title: "코칭 기록의 데이터화",
    desc: "경기·훈련 피드백을 코치가 한곳에서 관리·답변하며 선수별 성장 기록을 쌓습니다.",
  },
  {
    title: "현재 인원 그대로",
    desc: "추가 인력 없이, 지금 코치진만으로 체계적인 코트 운영이 가능합니다.",
  },
];

// 운영·관리 관점(코치·운영진이 보는 화면).
const ADMIN: Perspective = {
  eyebrow: "운영 관점",
  title: "코치·운영진 — 체계적으로 관리합니다",
  lead: "출석·피드백·일정을 원격에서 실시간으로 관리합니다. 현장에 상주하지 않아도 코트 운영 상황을 한눈에 파악하고 통제할 수 있습니다.",
  points: [
    "NFC 출석 세션을 열고 코트 태그로 부정 출석 차단",
    "실시간 출석 로그로 출결을 즉시 확인·점검",
    "제출된 경기·훈련 피드백을 한곳에서 관리하고 답변",
    "미답변·답변완료 상태로 코칭 진행도 관리",
  ],
  screens: [
    { src: "/app-screens/attendance-open.webp", caption: "출석 세션 열기 · 코트 NFC 태그", w: 540, h: 1271 },
    { src: "/app-screens/attendance-log.webp", caption: "실시간 출석 로그", w: 540, h: 1268 },
    { src: "/app-screens/feedback-list.webp", caption: "피드백 제출 관리 · 답변", w: 540, h: 1269 },
  ],
};

// 회원·학부모 관점(고객이 보는 화면).
const CUSTOMER: Perspective = {
  eyebrow: "고객 관점",
  title: "회원·학부모 — 편리하게 사용합니다",
  lead: "흩어져 있던 일정·출석·소통을 앱 하나로. 복잡한 안내 없이, 내 수업과 피드백을 직관적으로 확인합니다.",
  points: [
    "홈에서 주요 기능으로 바로 이동",
    "월 캘린더로 다가오는 수업과 지난 일정 확인",
    "경기·훈련 피드백을 작성하고 코치 답변 확인",
    "내 프로필 조회·수정, 간편·소셜 로그인",
  ],
  screens: [
    { src: "/app-screens/home.webp", caption: "홈 — 기능 바로가기", w: 540, h: 1269 },
    { src: "/app-screens/schedule.webp", caption: "일정 — 월 캘린더·출석 상태", w: 540, h: 1262 },
    { src: "/app-screens/feedback-detail.webp", caption: "매치피드백 — 작성·답변", w: 540, h: 1272 },
    { src: "/app-screens/profile.webp", caption: "프로필 — 내 정보", w: 540, h: 1267 },
  ],
};

// 정식 출시 이후 단계적으로 제공 예정.
const ROADMAP: { title: string; desc: string }[] = [
  {
    title: "GCM 서포터즈 통합 관리",
    desc: "정식 출시 후 서포터즈 회비·활동을 앱에서 세련되게 관리합니다.",
  },
  {
    title: "푸시 알림",
    desc: "입금·훈련 일정·준비물 리마인드, 학부모 공지와 행사 모객.",
  },
  {
    title: "선수 데이터 · 스마트밴드",
    desc: "훈련일지·코칭 내용을 데이터화해 GCM만의 선수 데이터를 축적.",
  },
  {
    title: "자기주도 학습",
    desc: "연령대에 맞춘 어학·학습 과제를 듀오링고처럼 GCM 숙제로 제공.",
  },
];

export default function AdminAppIntro() {
  return (
    <div>
      {/* 헤더 */}
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-lime font-display text-xl font-extrabold text-white shadow-sm">
          GCM<span className="opacity-60">.</span>
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold">GCM 앱</h1>
          <p className="mt-1 text-sm text-muted">
            회원·코치용 통합 운영 앱 · 정식 출시 준비 중
          </p>
        </div>
      </div>

      {/* 인트로 */}
      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink">
        흩어져 있던 일정·출석·소통·피드백을 GCM 앱 하나로 모았습니다. 지금 인원
        그대로, 상주 직원 없이도 코트 운영을 체계적으로 관리할 수 있습니다. 아래는
        코치·운영진이 보는 <b>운영 관점</b>과 회원·학부모가 보는 <b>고객 관점</b>을
        각각 실제 화면으로 정리한 것입니다.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-lime/10 px-3 py-1 text-xs font-bold text-lime">
          지금 도입 가능
        </span>
        <span className="rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-muted">
          앱스토어·플레이스토어 정식 출시 준비 중
        </span>
      </div>

      {/* 지금 바로 도입 — 핵심 운영 역량 */}
      <section className="mt-10 rounded-2xl border border-line bg-card p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold">지금 바로 도입할 수 있습니다</h2>
        <p className="mt-1 text-sm text-muted">
          아래 기능은 현재 앱에 탑재되어 실제로 동작합니다.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {KEY_POINTS.map((k) => (
            <div key={k.title} className="flex gap-3">
              <span
                className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/15 text-[11px] font-bold text-lime"
                aria-hidden
              >
                ✓
              </span>
              <div>
                <p className="font-display text-sm font-bold text-ink">{k.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">{k.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 두 관점 */}
      <div className="mt-12 space-y-12">
        <PerspectiveBlock perspective={ADMIN} tone="admin" />
        <PerspectiveBlock perspective={CUSTOMER} tone="customer" />
      </div>

      {/* 로드맵 (서포터즈 통합 관리 포함) */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-lg font-bold">정식 출시 후 로드맵</h2>
          <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-bold text-muted">
            개발 예정
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">
          정식 출시와 함께 GCM 서포터즈 운영까지 앱에서 통합 관리됩니다.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {ROADMAP.map((r, i) => (
            <div
              key={r.title}
              className={`rounded-2xl border border-dashed p-6 ${
                i === 0 ? "border-lime/50 bg-lime/[0.06]" : "border-line/80 bg-card"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-bold text-ink">{r.title}</h3>
                <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] font-bold text-muted">
                  예정
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-12 border-t border-line pt-5 text-xs leading-relaxed text-muted">
        운영 관점·고객 관점 화면은 현재 앱에서 캡처한 실제 화면입니다(개인정보는
        마스킹). 로드맵 = 정식 출시 이후 단계적 제공 예정. 기준일 2026-12-12.
      </p>
    </div>
  );
}

function PerspectiveBlock({
  perspective,
  tone,
}: {
  perspective: Perspective;
  tone: "admin" | "customer";
}) {
  const accent = tone === "admin" ? "text-court" : "text-lime";
  const chip =
    tone === "admin"
      ? "bg-court/10 text-court"
      : "bg-lime/10 text-lime";
  const cols =
    perspective.screens.length >= 4
      ? "grid-cols-2 sm:grid-cols-4"
      : "grid-cols-2 sm:grid-cols-3";

  return (
    <section>
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${chip}`}
        >
          {perspective.eyebrow}
        </span>
      </div>
      <h2 className="mt-3 font-display text-xl font-bold text-ink">
        {perspective.title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        {perspective.lead}
      </p>

      <ul className="mt-4 grid max-w-2xl gap-2 sm:grid-cols-2">
        {perspective.points.map((p) => (
          <li key={p} className="flex gap-2 text-sm text-ink">
            <span
              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                tone === "admin" ? "bg-court" : "bg-lime"
              }`}
              aria-hidden
            />
            <span className="leading-relaxed">{p}</span>
          </li>
        ))}
      </ul>

      <div className={`mt-6 grid gap-5 ${cols}`}>
        {perspective.screens.map((s) => (
          <figure key={s.src}>
            <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-[26px] border-4 border-ink/80 bg-ink shadow-md">
              <Image
                src={s.src}
                alt={s.caption}
                width={s.w}
                height={s.h}
                className="block h-auto w-full"
              />
            </div>
            <figcaption className={`mt-2 text-center text-xs font-medium leading-snug ${accent}`}>
              {s.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
