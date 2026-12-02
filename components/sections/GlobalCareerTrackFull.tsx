import { Section, SectionHeading, Button } from "@/components/ui";

/**
 * GCM GLOBAL CAREER TRACK — 장기 성장 프레임워크 전용 페이지 본문.
 * 5단계 트랙 + 서비스/가치 표 + 3대 핵심 축 + 슬로건. (한국어 원문 그대로, 영문 번역 추후)
 */

const STAGES: { no: string; name: string; headline: string; desc: string }[] = [
  {
    no: "01",
    name: "DISCOVER",
    headline: "아이의 가능성을 발견합니다.",
    desc: "운동 적성, 성향, 목표, 학업과 언어 역량을 살펴보고 개인별 성장 방향을 설정합니다.",
  },
  {
    no: "02",
    name: "DEVELOP",
    headline: "경쟁력과 경험을 축적합니다.",
    desc: "훈련, 경기 기록, UTR, 대회 경험, 영어 소통, 자기관리 역량을 단계적으로 발전시킵니다.",
  },
  {
    no: "03",
    name: "EXPLORE",
    headline: "가능한 진로를 탐색합니다.",
    desc: "선수, 코치, 미국 대학 진학, 스포츠 산업, 다양한 전문 분야를 아이의 관심과 역량에 맞춰 탐색합니다.",
  },
  {
    no: "04",
    name: "PLAN",
    headline: "현실적인 경로를 설계합니다.",
    desc: "대학별 입학 및 운동 자격, 학업, 영어, 경기력, 재정 지원 조건을 검토해 실행 계획을 세웁니다.",
  },
  {
    no: "05",
    name: "MENTOR",
    headline: "선택의 과정에 함께합니다.",
    desc: "성장 상황에 따라 목표를 점검하고, 진로가 바뀌더라도 다음 선택을 함께 고민합니다.",
  },
];

const SERVICES: { service: string; value: string }[] = [
  { service: "개인별 성장 리포트", value: "아이가 어떻게 발전하고 있는지 확인" },
  { service: "UTR 및 경기 기록 관리", value: "객관적인 경기력 변화 확인" },
  { service: "영어 학습 및 소통 기록", value: "글로벌 역량의 발전 확인" },
  { service: "미국 대학 진학 로드맵", value: "준비해야 할 사항과 시기 확인" },
  { service: "정기 진로 상담", value: "아이의 방향을 함께 점검" },
];

const PILLARS: { no: string; eyebrow: string; title: string; desc: string }[] = [
  {
    no: "01",
    eyebrow: "EDUCATION",
    title: "BUILD THE PERSON.",
    desc: "테니스를 통해 실력뿐 아니라 판단력, 회복탄력성, 자기관리, 책임감을 기릅니다.",
  },
  {
    no: "02",
    eyebrow: "OPPORTUNITY",
    title: "OPEN THE WORLD.",
    desc: "국제 경험, 영어, 미국 대학 진학, 글로벌 네트워크 등 더 넓은 기회를 탐색합니다.",
  },
  {
    no: "03",
    eyebrow: "GUIDANCE",
    title: "DESIGN THE FUTURE.",
    desc: "선수 이후까지 고려하며 아이의 가능성과 선택에 맞는 진로를 함께 설계합니다.",
  },
];

export function GlobalCareerTrackFull() {
  return (
    <>
      {/* 인트로 + 5단계 트랙 */}
      <Section id="track">
        <SectionHeading
          eyebrow="GCM Global Career Track"
          title="장기 성장 프레임워크"
          lead="A Long-Term Development Framework — 아이의 가능성을 발견하는 것에서 시작해, 선수 이후의 미래까지 함께 설계하는 다섯 단계."
        />

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink/85">
          GCM은 아이의 현재 실력만 보는 것이 아니라, 아이가 앞으로 어떤 사람이 될 수 있을지를 생각합니다.
          선수, 미국 대학 진학, 그리고 또 다른 전문 분야까지 — 아이가 더 많은 선택지를 가질 수 있도록 다섯
          단계로 체계적으로 준비합니다.
        </p>

        <ol className="mt-12 space-y-0">
          {STAGES.map((s, i) => (
            <li
              key={s.no}
              className={`grid gap-4 py-7 sm:grid-cols-[88px_1fr] ${
                i < STAGES.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <div className="flex items-baseline gap-2 sm:flex-col sm:gap-1">
                <span className="font-display text-2xl font-extrabold text-court">{s.no}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  STAGE
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-court">
                  {s.name}
                </p>
                <p className="mt-1.5 font-display text-lg font-bold text-ink sm:text-xl">
                  {s.headline}
                </p>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 제공 서비스 / 학부모가 느끼는 가치 */}
      <Section id="services" tone="muted">
        <SectionHeading
          eyebrow="What We Provide"
          title="제공 서비스와 학부모가 느끼는 가치"
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-base">
          <div className="grid grid-cols-2 bg-card/60 text-sm font-semibold text-ink">
            <div className="px-5 py-4 sm:px-7">제공 서비스</div>
            <div className="border-l border-line px-5 py-4 sm:px-7">학부모가 느끼는 가치</div>
          </div>
          {SERVICES.map((r) => (
            <div key={r.service} className="grid grid-cols-2 border-t border-line">
              <div className="px-5 py-4 text-base font-medium text-ink sm:px-7">{r.service}</div>
              <div className="border-l border-line px-5 py-4 text-base text-muted sm:px-7">
                {r.value}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 3대 핵심 축 */}
      <Section id="pillars">
        <SectionHeading
          eyebrow="Three Pillars"
          title="브랜드의 세 가지 핵심 축"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.no} className="rounded-2xl border border-line bg-base p-7">
              <span className="font-display text-sm font-bold text-court">
                {p.no} · {p.eyebrow}
              </span>
              <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">
                {p.title}
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted">{p.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-2xl border-l-2 border-court pl-5 text-lg font-semibold leading-relaxed text-ink">
          GCM은 아이의 미래를 대신 결정하는 곳이 아니라, 아이가 더 많은 선택지를 가질 수 있도록
          준비시키는 곳입니다.
        </p>
      </Section>

      {/* 슬로건 + CTA */}
      <Section tone="court" compact>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            BEYOND TENNIS.
            <br />
            BEYOND LIMITS.
          </p>
          <p className="mx-auto mt-5 max-w-xl break-keep text-base leading-relaxed text-white/85">
            테니스 그 이상의 가능성. 한계를 넘어선 한 선수의 미래.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/consulting" variant="lime">
              상담하기
            </Button>
            <Button href="/about" variant="outline-light">
              아카데미 소개
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
