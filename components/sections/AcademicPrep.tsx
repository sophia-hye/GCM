import { Section, SectionHeading, Button } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

type Bi = I18nText;
type Item = { title: Bi; body: Bi };
type Program = { no: string; title: Bi; items: Bi[] };

const HERO_BADGE: Bi = {
  ko: "눈앞의 대회를 넘어, 한국을 대표하는 글로벌 인재이자 사회에서 함께하고 싶은 리더로",
  en: "Beyond the next tournament — toward a global talent who represents Korea and a leader others want beside them",
};

const HERO_TITLE: Bi = {
  ko: "코트 밖의 미래까지, GCM이 함께합니다",
  en: "GCM is with you, all the way to the future beyond the court",
};

const HERO_LEAD: Bi = {
  ko: "GCM은 자녀가 테니스를 통해 더 넓은 세상을 만나 삶 전체의 자부심이 될 수 있도록, 경기력과 단단한 내면을 키워 어디서든 GCM 후배들이 닮고 싶은 어른으로 자라나도록 진심을 다해 동행합니다.",
  en: "Through tennis, GCM walks with your child wholeheartedly — so they meet a wider world that becomes a source of lifelong pride, growing both performance and a strong inner core until they become the kind of adult GCM's younger players look up to, wherever they go.",
};

const INTRO: Bi[] = [
  {
    ko: "어린 시기부터 훈련과 대회 일정 속에서도 학업의 흐름을 놓치지 않도록 연령과 시기에 맞춘 단기·장기 학습 전략을 세우고, 국제대회에서 자신의 생각을 당당히 전하며, 프로로서 쌓은 역량을 사회에 환원해 누구든 함께하고 싶은 리더형 인재로 성장하도록 돕습니다.",
    en: "From an early age, even amid training and competition, we build short- and long-term study strategies matched to age and stage so the flow of learning is never lost — helping players speak their minds with confidence at international tournaments and give back the capabilities they build as professionals, growing into leaders anyone wants to work with.",
  },
  {
    ko: "GCM Academic Prep은 입단 선수의 현재 학업 및 언어 역량을 정밀 진단한 뒤, 맞춤형 1:1 영어 코칭, 국내 검정고시·미국 GED 대비 멘토링, 그리고 미국·영국·캐나다 3개국 온라인 고교 졸업장·대학 진학 과정을 훈련·대회 일정에 맞춰 함께 설계합니다.",
    en: "GCM Academic Prep precisely diagnoses each incoming player's academic and language ability, then designs — around their training and competition calendar — personalized 1:1 English coaching, mentoring for Korea's qualification exam and the U.S. GED, and online high-school diploma and university-pathway programs across three countries: the United States, the United Kingdom, and Canada.",
  },
];

const S1_ITEMS: Item[] = [
  {
    title: { ko: "현재 역량 정밀 진단", en: "Precise diagnosis of current ability" },
    body: {
      ko: "입단 시 4대 영역(읽기·듣기·쓰기·말하기)과 기존 학교 성적·학습 성향을 진단해 개인별 학습 로드맵을 수립합니다.",
      en: "At entry we assess the four skills (reading, listening, writing, speaking) along with existing school records and learning tendencies to build a personalized study roadmap.",
    },
  },
  {
    title: { ko: "초등·주니어 기초 및 사고력 강화", en: "Elementary & junior foundations and thinking skills" },
    body: {
      ko: "단순 진도 경쟁이 아닌 리딩·보카·그래머·라이팅의 균형 잡힌 학습으로 영어 사고력과 표현력을 다지며, 훈련과 대회 병행 중에도 학습 리듬이 끊기지 않게 관리합니다.",
      en: "Rather than a race through the syllabus, balanced work across reading, vocabulary, grammar and writing builds English thinking and expression — and we keep the learning rhythm unbroken even while training and competing.",
    },
  },
  {
    title: { ko: "레벨테스트 및 입학·국제학교 인터뷰 대비", en: "Level tests & admissions / international-school interview prep" },
    body: {
      ko: "국내외 주요 영어·국제학교 입학시험과 레벨테스트를 앞두고 리딩·라이팅·스몰토크·모의 인터뷰를 단기간에 집중 준비합니다.",
      en: "Ahead of major English and international-school entrance exams and level tests at home and abroad, we intensively prepare reading, writing, small talk and mock interviews in a short window.",
    },
  },
  {
    title: { ko: "입시 공인어학 및 스피치 역량", en: "Standardized tests & speech ability for admissions" },
    body: {
      ko: "TOEFL, Duolingo English Test(DET), TOEIC 등 목표 시험 대비와 함께 학술 영어(Academic Reading·Writing·Speaking), 국제대회 전후 인터뷰 및 스피치 대회 발표 역량을 단계별로 끌어올립니다.",
      en: "Alongside target exams such as TOEFL, the Duolingo English Test (DET) and TOEIC, we raise academic English (reading, writing, speaking) and the ability to handle interviews around international tournaments and deliver speech-contest presentations, step by step.",
    },
  },
];

const S2_PROGRAMS: Program[] = [
  {
    no: "1",
    title: { ko: "미국 고교 졸업장·학점 & NCAA 진학 과정", en: "U.S. high-school diploma & credits, and the NCAA pathway" },
    items: [
      {
        ko: "학점 이관(Credit Transfer) 기반 조기·복수 졸업장: 기존에 이수한 학교 성적 및 학점 평가를 바탕으로 필요한 교과목을 이수해, 국내 학업과 병행하는 복수 고교 졸업장(Dual Diploma) 또는 조기 졸업을 추진할 수 있습니다.",
        en: "Early / dual diplomas based on credit transfer: building on evaluated prior school records and credits, players complete the needed courses to pursue a dual high-school diploma alongside their Korean studies, or early graduation.",
      },
      {
        ko: "NCAA 공인 교과목(NCAA Approved Courses) 이수: 미국 대학 스포츠 협회(NCAA) 자격 기준에 부합하는 공인 교과목 및 학업 관리를 통해 미국 대학 진학 및 체육 장학생 요건을 체계적으로 준비합니다.",
        en: "NCAA Approved Courses: through approved coursework and academic management that meet NCAA eligibility standards, we systematically prepare for U.S. university admission and athletic-scholarship requirements.",
      },
      {
        ko: "고교 재학 중 대학 학점 선이수: 준비된 학생은 고교 과정과 함께 온라인 대학 과목을 수강해 선제적으로 학점을 확보할 수 있습니다.",
        en: "College credits earned during high school: ready students can take online college courses alongside their high-school program to secure credits in advance.",
      },
    ],
  },
  {
    no: "2",
    title: { ko: "영국 대학 예비·편입 과정", en: "U.K. university foundation & transfer pathways" },
    items: [
      {
        ko: "International Foundation Year(대학 예비 과정): 고교 수료 및 일정 학업·어학 기준 충족 시 전공 기초 과목과 아카데믹 영어를 이수한 뒤, 협약된 영국 대학 학부 1학년으로 진학하는 과정입니다.",
        en: "International Foundation Year: on completing high school and meeting set academic and language standards, students take foundational major courses and academic English, then progress into Year 1 of a partner U.K. university.",
      },
      {
        ko: "International Year One(국제 1학년 편입 과정): 일정 학력 요건을 갖춘 학생이 집중 과정을 마친 뒤 영국 대학 학사 2학년으로 진입해 학업 기간과 비용 효율을 높일 수 있는 진학 경로입니다.",
        en: "International Year One: students who meet the required academic standards complete an intensive program and enter Year 2 of a U.K. bachelor's degree, improving both time and cost efficiency.",
      },
    ],
  },
  {
    no: "3",
    title: { ko: "캐나다 온라인 정규 고교 졸업장(OSSD) 과정", en: "Canada online accredited high-school diploma (OSSD)" },
    items: [
      {
        ko: "온라인 OSSD 취득: 캐나다 온타리오주 교육과정 기반 온라인 수업을 통해 온타리오 정규 고등학교 졸업장(OSSD)을 취득하고 북미 및 해외 대학 진학 자격을 갖추는 과정입니다.",
        en: "Earning the OSSD online: through online courses based on Ontario's curriculum, students earn the Ontario Secondary School Diploma (OSSD) and qualify for university admission in North America and beyond.",
      },
      {
        ko: "기존 이수 학력 인정 및 과정 중심 평가: 기존 학업 이력 평가를 통해 이수 과목 부담을 줄일 수 있으며, 단일 시험 위주가 아닌 과제·에세이·발표·프로젝트 등 과정 중심 평가 구조로 훈련·대회와 학업의 균형을 맞추기 유리합니다.",
        en: "Prior-learning recognition and process-based assessment: evaluating prior academic history can reduce the course load, and because assessment is process-based — assignments, essays, presentations and projects rather than a single exam — it's easier to balance academics with training and competition.",
      },
    ],
  },
  {
    no: "4",
    title: { ko: "국내 검정고시 & 미국 GED 대비 멘토링·가이드", en: "Mentoring & guidance for Korea's qualification exam & the U.S. GED" },
    items: [
      {
        ko: "유연한 학력 취득 선택지 지원: 학교 출석이나 기존 학제 운영 방식이 선수 일정과 맞지 않거나 보다 효율적인 학력 취득 경로를 원하는 경우, 국내 검정고시와 미국 GED 준비를 위한 코칭·멘토링·학습 가이드를 제공합니다.",
        en: "Flexible credential options: when school attendance or a conventional school system doesn't fit a player's schedule, or when a more efficient route to a credential is preferred, we provide coaching, mentoring and study guidance for Korea's qualification exam and the U.S. GED.",
      },
      {
        ko: "훈련·대회 일정에 맞춘 단계별 가이드: 시험 일정과 선수 컨디션에 맞춰 과목별 학습 우선순위와 멘토링 루틴을 조율해, 학업에 대한 막연한 부담 없이 다음 진학·진로 단계로 나아갈 수 있도록 돕습니다.",
        en: "Step-by-step guidance around training and competition: we tune subject priorities and mentoring routines to exam dates and the player's condition, so they can move on to the next admissions and career step without vague academic anxiety.",
      },
    ],
  },
];

const S3_STEPS: Item[] = [
  {
    title: { ko: "입단 진단 및 상담", en: "Entry diagnosis & consultation" },
    body: {
      ko: "현재 영어 실력·성적표·훈련 및 대회 일정을 종합 분석해 적합한 국가, 학력 취득 방식, 학습 과정을 제안합니다.",
      en: "We analyze current English ability, school records, and training and competition schedules together to propose the right country, credential route and study program.",
    },
  },
  {
    title: { ko: "개인별 커리큘럼 확정", en: "Personalized curriculum set" },
    body: {
      ko: "단기(레벨테스트·인터뷰·공인어학) 및 장기(미국·영국·캐나다 고교 졸업장·대학 진학 과정, 검정고시·GED) 목표에 맞춘 주간 계획을 세웁니다.",
      en: "We build a weekly plan matched to short-term goals (level tests, interviews, standardized tests) and long-term goals (U.S./U.K./Canada diplomas and university pathways, qualification exam / GED).",
    },
  },
  {
    title: { ko: "상시 진도 및 피드백 관리", en: "Ongoing progress & feedback" },
    body: {
      ko: "온라인 과제·토론 평가와 맞춤 코칭을 연계해 학업 누락 없이 목표 점수와 학점을 쌓아갑니다.",
      en: "Linking online assignments and discussion assessments with tailored coaching, players accumulate target scores and credits with no gaps in their studies.",
    },
  },
  {
    title: { ko: "대학 진학 및 커리어 연계", en: "University & career connection" },
    body: {
      ko: "진학·진로 상담과 맞물려 학업 기록을 완성하고, 한국을 대표하는 글로벌 인재이자 사회에서 함께하고 싶은 리더로 성장하도록 지원합니다.",
      en: "Together with admissions and career counseling, we complete the academic record and support each player's growth into a global talent who represents Korea and a leader others want beside them.",
    },
  },
];

const PROMISE: Bi[] = [
  {
    ko: "우리가 이토록 세심하게 학업과 진로, 어학까지 함께 챙기는 이유는 단 하나입니다.",
    en: "There is only one reason we tend to academics, career and language this carefully.",
  },
  {
    ko: "선수가 코트 위에서 오직 테니스에만 온전히 몰입할 수 있도록, 그리고 눈앞의 한두 개 대회 결과에 일희일비하며 조급해하거나 시야가 좁아지지 않도록 든든한 안전망을 만들어 주기 위해서입니다.",
    en: "To build a dependable safety net so that on court, players can immerse themselves in tennis alone — and never grow anxious, hurried or narrow in view over the results of one or two tournaments in front of them.",
  },
  {
    ko: "학업과 진로, 미래에 대한 불안은 GCM이 함께 고민하고 짊어지겠습니다. 선수가 당장의 성적표나 결과에 쫓기지 않고 더 큰 꿈과 긴 호흡으로 자신의 길을 걸어갈 수 있도록, 학부모님의 마음까지 안심시키는 가장 세심하고 단단한 One Team, GCM이 되겠습니다.",
    en: "The anxiety about academics, career and the future — GCM will carry it with you. So players can walk their own path with a bigger dream and a longer breath, unchased by the next report card or result, we will be the most attentive and steadfast One Team — GCM — that puts even parents' hearts at ease.",
  },
];

const UI = {
  s1Title: { ko: "입단 선수 정밀 진단 & 단계별 영어 코칭", en: "Precise diagnosis & step-by-step English coaching" },
  s1Lead: {
    ko: "선수의 현재 실력과 성장 단계에 따라 지금 당장 필요한 단기 목표와 장기 진학·커리어 목표를 현실적으로 조율합니다.",
    en: "We realistically align the short-term goals you need right now with long-term admissions and career goals, according to each player's current level and stage of growth.",
  },
  s2Title: { ko: "훈련·대회와 병행하는 학력·진학 과정", en: "Academic & pathway programs alongside training and competition" },
  s2Lead: {
    ko: "국내외 대회와 전지훈련 일정이 유동적인 학생선수도 시간과 장소에 구애받지 않고 학업을 이어갈 수 있도록, 온라인 학습 시스템과 전담 학습 관리(주간 진도 점검·과제 피드백·화상 토론 평가)를 결합했습니다.",
    en: "So that student-athletes with fluid competition and training-camp schedules can keep studying regardless of time or place, we combine an online learning system with dedicated academic management — weekly progress checks, assignment feedback and video discussion assessments.",
  },
  s3Title: { ko: "GCM Academic Prep 진행 절차", en: "How GCM Academic Prep works" },
  promiseTitle: { ko: "학부모님과 선수에게 드리는 GCM의 약속", en: "GCM's promise to parents and players" },
  ctaConsult: { ko: "상담 문의하기", en: "Request a consultation" },
  ctaTrack: { ko: "글로벌 커리어 트랙", en: "Global Career Track" },
} satisfies Record<string, Bi>;

export async function AcademicPrep() {
  const locale = await getLocale();
  const t = (b: Bi) => pick(locale, b);

  return (
    <>
      {/* HERO */}
      <Section tone="court">
        <div className="max-w-4xl">
          <span className="mb-5 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90">
            {t(HERO_BADGE)}
          </span>
          <SectionHeading onCourt eyebrow="GCM Academic Prep" title={t(HERO_TITLE)} lead={t(HERO_LEAD)} wideLead />
        </div>
      </Section>

      {/* INTRO */}
      <Section tone="muted">
        <div className="max-w-3xl space-y-5">
          {INTRO.map((p, i) => (
            <p key={i} className="break-keep text-base leading-loose text-ink/85">
              {t(p)}
            </p>
          ))}
        </div>
      </Section>

      {/* 01 — 진단 & 영어 코칭 */}
      <Section>
        <SectionHeading eyebrow="01" title={t(UI.s1Title)} lead={t(UI.s1Lead)} wideLead />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {S1_ITEMS.map((it, i) => (
            <Reveal key={i} delay={i * 70} className="rounded-2xl border border-line bg-card/40 p-6">
              <h3 className="break-keep font-display text-lg font-bold text-court-bright">{t(it.title)}</h3>
              <p className="mt-3 break-keep text-sm leading-relaxed text-ink/85">{t(it.body)}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 02 — 학력·진학 과정 */}
      <Section tone="muted">
        <SectionHeading eyebrow="02 · US · UK · Canada · GED" title={t(UI.s2Title)} lead={t(UI.s2Lead)} wideLead />
        <div className="mt-12 space-y-8">
          {S2_PROGRAMS.map((p, i) => (
            <Reveal key={p.no} delay={i * 60} className="rounded-2xl border border-line bg-base/60 p-6 sm:p-8">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-sm font-semibold tabular-nums text-court">{p.no}</span>
                <h3 className="break-keep font-display text-xl font-bold">{t(p.title)}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {p.items.map((it, j) => (
                  <li key={j} className="flex gap-2.5 break-keep text-sm leading-relaxed text-ink/85">
                    <span className="mt-0.5 shrink-0 text-court">·</span>
                    <span>{t(it)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 03 — 진행 절차 */}
      <Section>
        <SectionHeading eyebrow="03 · Process" title={t(UI.s3Title)} />
        <div className="mt-12 space-y-8">
          {S3_STEPS.map((s, i) => (
            <Reveal key={i} delay={i * 60} className="border-t border-line pt-6">
              <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="break-keep font-display text-xl font-bold">{t(s.title)}</h3>
                </div>
                <p className="break-keep text-sm leading-relaxed text-muted">{t(s.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* GCM의 약속 */}
      <Section tone="court" compact>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="break-keep font-display text-3xl font-bold sm:text-4xl">{t(UI.promiseTitle)}</h2>
          <div className="mt-6 space-y-5">
            {PROMISE.map((p, i) => (
              <p key={i} className="break-keep text-base leading-loose text-white/85">
                {t(p)}
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="lime">
              {t(UI.ctaConsult)}
            </Button>
            <Button href="/global-career-track" variant="outline-light">
              {t(UI.ctaTrack)}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
