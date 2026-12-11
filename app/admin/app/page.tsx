import Image from "next/image";

export const metadata = { title: "앱 소개 | GCM Admin" };

const TABS = ["홈", "일정", "피드백", "출석", "프로필"] as const;

type Feature = {
  title: string;
  desc: string;
  points: string[];
};

// 현재 앱에 탑재되어 동작하는 기능.
const SHIPPED: Feature[] = [
  {
    title: "소셜·간편 로그인",
    desc: "카카오·네이버 앱으로 바로 로그인하거나 이메일 코드로 로그인합니다.",
    points: [
      "카카오·네이버 네이티브 로그인(앱 전환), 이메일 코드(OTP) 로그인",
      "이메일 기억하기 · 자동 로그인",
      "기존 회원 전용 — 신규 가입은 웹에서",
    ],
  },
  {
    title: "레슨 일정",
    desc: "흩어져 있던 수업 일정을 앱 하나에서 봅니다. (기존 타임트리 대체)",
    points: [
      "월 캘린더로 다가오는 수업과 지난 일정 확인",
      "레슨별 출석 상태 표시",
      "코치는 담당 레슨, 학생은 본인 예약 기준",
    ],
  },
  {
    title: "NFC 출석",
    desc: "코트에 비치된 NFC 태그를 휴대폰으로 탭해 출석합니다. 상주 직원 없이 원격 확인.",
    points: [
      "코트 태그 매칭 검증으로 부정 출석 방지",
      "출석 즉시 실시간 반영, 코치용 출석 로그",
      "NFC 미지원 기기는 진행 중 수업에서 수동 출석",
    ],
  },
  {
    title: "매치피드백",
    desc: "경기와 훈련을 스스로 돌아보고, 코치가 피드백을 남깁니다. 성장 기록과 코칭 데이터의 시작.",
    points: [
      "학생이 토너먼트·정규 훈련 피드백 작성(상대·결과 등)",
      "코치가 전체 제출을 확인하고 피드백 답변",
      "미답변 · 답변완료 상태 구분",
    ],
  },
  {
    title: "프로필",
    desc: "내 정보를 확인하고 수정합니다.",
    points: ["프로필 조회·수정", "코치 뷰 · 학생 뷰 구분", "로그아웃"],
  },
];

// 출시 이후 단계적으로 제공 예정인 기능.
const ROADMAP: Feature[] = [
  {
    title: "자기주도 학습 (어학·학습)",
    desc: "듀오링고처럼 연령대에 맞춘 학습을 GCM 숙제로 제공합니다.",
    points: [
      "어학·학습 게임, 모의 테스트",
      "영어 자기소개 · 인터뷰 연습",
      "지정 경기 시청 등 자기주도 과제 관리",
    ],
  },
  {
    title: "선수 데이터 · 스마트밴드",
    desc: "훈련일지와 코칭 내용을 데이터화해 GCM만의 선수 데이터를 쌓습니다.",
    points: [
      "일일 훈련일지로 스스로 성장 기록 관리",
      "코칭 내용 데이터화 → 선수 데이터 확보",
      "스마트밴드 연동, 브랜드 광고·협찬 연계 가능",
    ],
  },
  {
    title: "푸시 알림",
    desc: "안내 누락과 소통 부재로 인한 컴플레인을 줄이고 책임 소지를 명확히 합니다.",
    points: [
      "입금 · 훈련 일정 · 준비물 리마인드",
      "학부모 공지, 교류전·행사 모객",
      "GCM 자체 프로모션 이벤트 안내",
    ],
  },
  {
    title: "예약 관리 고도화",
    desc: "원격 운영을 더 촘촘하게 다집니다.",
    points: ["사용 기록 기반 관리 강화", "부정 이용 방지 심화"],
  },
];

// 실기기에서 캡처한 앱 화면(개인정보는 프로필에서 마스킹).
const SCREENS: { src: string; caption: string; w: number; h: number }[] = [
  { src: "/app-screens/home.webp", caption: "홈 — 기능 바로가기", w: 540, h: 1269 },
  { src: "/app-screens/schedule.webp", caption: "일정 — 월 캘린더·출석 상태", w: 540, h: 1262 },
  { src: "/app-screens/attendance-open.webp", caption: "출석 — 세션 열기·코트 NFC 태그", w: 540, h: 1271 },
  { src: "/app-screens/attendance-log.webp", caption: "출석 — 실시간 출석 로그", w: 540, h: 1268 },
  { src: "/app-screens/feedback-list.webp", caption: "매치피드백 — 제출 목록", w: 540, h: 1269 },
  { src: "/app-screens/feedback-detail.webp", caption: "매치피드백 — 작성 상세", w: 540, h: 1272 },
  { src: "/app-screens/profile.webp", caption: "프로필 — 내 정보", w: 540, h: 1267 },
];

export default function AdminAppIntro() {
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-lime font-display text-xl font-extrabold text-white shadow-sm">
          GCM<span className="opacity-60">.</span>
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold">GCM 앱</h1>
          <p className="mt-1 text-sm text-muted">
            회원·학부모용 모바일 앱 · 출시 준비 현황
          </p>
        </div>
      </div>

      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink">
        흩어져 있던 일정·출석·소통을 GCM 앱 하나로 모읍니다. 아래는 지금 앱에
        탑재되어 동작하는 기능과, 출시 이후 단계적으로 제공할 로드맵입니다.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted">앱 구성</span>
        {TABS.map((t) => (
          <span
            key={t}
            className="rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-ink"
          >
            {t}
          </span>
        ))}
      </div>

      <section className="mt-10">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-lg font-bold">지금 되는 기능</h2>
          <span className="rounded-full bg-lime/10 px-2.5 py-1 text-[11px] font-bold text-lime">
            구현됨
          </span>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {SHIPPED.map((f) => (
            <FeatureCard key={f.title} feature={f} shipped />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-lg font-bold">앱 화면</h2>
          <span className="rounded-full bg-lime/10 px-2.5 py-1 text-[11px] font-bold text-lime">
            실제 화면
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">현재 앱에서 바로 캡처한 화면입니다.</p>
        <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {SCREENS.map((s) => (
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
              <figcaption className="mt-2 text-center text-xs leading-snug text-muted">
                {s.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-lg font-bold">로드맵</h2>
          <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-bold text-muted">
            개발 예정
          </span>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {ROADMAP.map((f) => (
            <FeatureCard key={f.title} feature={f} shipped={false} />
          ))}
        </div>
      </section>

      <p className="mt-10 border-t border-line pt-5 text-xs leading-relaxed text-muted">
        구현됨 = 현재 앱에 탑재되어 동작하는 기능 · 로드맵 = 출시 이후 단계적 제공
        예정. 기준일 2026-12-12.
      </p>
    </div>
  );
}

function FeatureCard({
  feature,
  shipped,
}: {
  feature: Feature;
  shipped: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border bg-card p-6 ${
        shipped ? "border-line" : "border-dashed border-line/80"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-bold text-ink">
          {feature.title}
        </h3>
        {shipped ? (
          <span className="shrink-0 rounded-full bg-lime/10 px-2.5 py-1 text-[11px] font-bold text-lime">
            구현됨
          </span>
        ) : (
          <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] font-bold text-muted">
            예정
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{feature.desc}</p>
      <ul className="mt-3 flex flex-col gap-1.5">
        {feature.points.map((p) => (
          <li key={p} className="flex gap-2 text-sm text-ink">
            <span
              className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                shipped ? "bg-lime" : "bg-muted"
              }`}
              aria-hidden
            />
            <span className="leading-relaxed">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
