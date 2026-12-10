import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { PlayersVault } from "@/components/sections/PlayersVault";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";
import { createClient } from "@/lib/supabase/server";

type Bi = I18nText;
type Item = { title: Bi; body: Bi };
type Step = { no: string; title: Bi; body: Bi };

const LOGIN_HREF = "/login?next=/student-athlete-balance";

const HERO_TITLE: Bi = { ko: "Student-Athlete Balance", en: "Student-Athlete Balance" };
const HERO_LEAD: Bi = {
  ko: "훈련과 학업의 병행, 일정 관리, 학습 습관, 개인별 준비 계획. GCM Academy는 선수가 오늘의 훈련을 스스로 돌아보고, 내일과 앞으로의 진로를 직접 설계하도록 돕습니다.",
  en: "Balancing training and study, managing the schedule, building study habits, a personalized plan. GCM Academy helps players reflect on today's training for themselves and design their own path for tomorrow and beyond.",
};
const HERO_CHIPS: Bi[] = [
  { ko: "Career Track", en: "Career Track" },
  { ko: "Growth Record", en: "Growth Record" },
  { ko: "Global Ready", en: "Global Ready" },
];

const PROMISES: Item[] = [
  {
    title: { ko: "훈련과 학업의 병행", en: "Training and study together" },
    body: {
      ko: "훈련 강도와 학교 일정을 함께 보고, 시험 기간과 시즌 일정에 맞춰 부담을 조절합니다.",
      en: "We look at training load and school schedules together, adjusting the burden around exam periods and the season.",
    },
  },
  {
    title: { ko: "일정 관리", en: "Schedule management" },
    body: {
      ko: "주간 계획표를 선수가 직접 작성하고 코치와 함께 점검하며, 시간을 쓰는 감각을 키웁니다.",
      en: "Players write their own weekly plan and review it with a coach, building a real sense of how to use time.",
    },
  },
  {
    title: { ko: "학습 습관", en: "Study habits" },
    body: {
      ko: "이동 시간, 훈련 후 회복 시간을 활용한 짧은 학습 루틴으로 꾸준함을 만듭니다.",
      en: "Short study routines that use travel time and post-training recovery build consistency.",
    },
  },
  {
    title: { ko: "개인별 준비 계획", en: "A personalized plan" },
    body: {
      ko: "선수마다 목표 진로가 다르므로, 진학·해외 진출·지도자 등 개인별 로드맵을 따로 세웁니다.",
      en: "Because each player's goal differs, we build a separate roadmap for college, going abroad, coaching and more.",
    },
  },
];

const RECORD_STEPS: Step[] = [
  {
    no: "1",
    title: { ko: "훈련", en: "Train" },
    body: { ko: "오늘의 훈련 내용과 컨디션을 확인합니다.", en: "Check today's training content and condition." },
  },
  {
    no: "2",
    title: { ko: "기록", en: "Record" },
    body: {
      ko: "훈련 직후 직접 글, 사진, 수치로 남깁니다.",
      en: "Right after training, log it yourself in words, photos and numbers.",
    },
  },
  {
    no: "3",
    title: { ko: "돌아보기", en: "Reflect" },
    body: {
      ko: "잘한 점과 보완할 점을 스스로 정리하고 코치 코멘트를 받습니다.",
      en: "Sum up what went well and what to improve, and get your coach's comments.",
    },
  },
  {
    no: "4",
    title: { ko: "진로 연결", en: "Connect to career" },
    body: {
      ko: "쌓인 기록으로 강점을 찾고 다음 목표를 정합니다.",
      en: "Use the accumulated record to find strengths and set the next goal.",
    },
  },
];

const CAREER_ITEMS: Item[] = [
  {
    title: { ko: "자기주도 생활", en: "Self-directed living" },
    body: {
      ko: "스스로 일정을 짜고 회복, 식사, 학습을 관리하는 힘",
      en: "The ability to plan your own schedule and manage recovery, meals and study",
    },
  },
  {
    title: { ko: "커뮤니케이션", en: "Communication" },
    body: {
      ko: "영어를 포함한 의사 표현과 팀 안에서의 소통 경험",
      en: "Expressing yourself — including in English — and communicating within a team",
    },
  },
  {
    title: { ko: "진로 탐색", en: "Career exploration" },
    body: {
      ko: "기록을 바탕으로 한 상담과 개인별 로드맵 점검",
      en: "Counseling based on your record, and reviews of your personal roadmap",
    },
  },
  {
    title: { ko: "환경 적응", en: "Adapting to new places" },
    body: {
      ko: "국제대회·해외 훈련을 위한 사전 준비와 생활 안내",
      en: "Preparation and daily-life guidance for international tournaments and training abroad",
    },
  },
];

const UI = {
  promisesTitle: { ko: "균형은 네 가지 약속으로 관리합니다", en: "Balance, managed through four promises" },
  promisesLead: {
    ko: "운동만 잘하는 선수가 아니라, 어디서든 스스로 살아갈 수 있는 사람으로 성장하는 것이 목표입니다.",
    en: "The goal isn't just an athlete who plays well, but a person who can stand on their own anywhere.",
  },
  recordTitle: { ko: "GCM Growth Record · 선수 성장기록부", en: "GCM Growth Record" },
  recordLead: {
    ko: "학교 생활기록부처럼, 선수 한 명 한 명의 성장 과정을 차곡차곡 쌓는 개인 기록입니다. 평가를 받기 위한 문서가 아니라, 선수가 스스로 자신을 알아가는 기준이 됩니다.",
    en: "Like a school record, it's a personal archive that stacks up each player's growth, step by step. Not a document to be judged by, but a way for a player to come to know themselves.",
  },
  careerTitle: { ko: "Career Track · 글로벌 인재로 자라기 위해", en: "Career Track · growing into global talent" },
  careerLead: {
    ko: "국제대회와 해외 기회는 언제 찾아올지 모릅니다. 낯선 환경에서도 독립적으로 적응하고 생활할 수 있도록, 운동 외의 준비까지 GCM이 체계적으로 함께합니다.",
    en: "You never know when an international tournament or an overseas chance will come. So players can adapt and live independently in unfamiliar places, GCM systematically supports the preparation beyond the sport.",
  },
  vaultTitle: { ko: "Players' Vault", en: "Players' Vault" },
  vaultLead: {
    ko: "GCM 선수만 열 수 있는 개인 공간입니다. 훈련 사진, 성장 기록, 코치 코멘트가 선수별로 안전하게 보관됩니다.",
    en: "A personal space only GCM players can open. Training photos, growth records and coach comments are kept safely, per player.",
  },
} satisfies Record<string, Bi>;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "Student-Athlete Balance | GCM 테니스 아카데미",
      en: "Student-Athlete Balance | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "훈련과 학업의 병행, 일정 관리, 학습 습관과 개인별 준비 계획. 선수 성장기록부와 GCM 선수 전용 공간(Players' Vault)으로 하루의 리듬과 진로를 함께 설계합니다.",
      en: "Balancing training and study, schedule management, study habits and a personalized plan. With a growth record and the GCM Players' Vault, we design each day's rhythm and career path together.",
    }),
    path: "/student-athlete-balance",
  });
}

export default async function StudentAthleteBalancePage() {
  const locale = await getLocale();
  const t = (b: Bi) => pick(locale, b);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isLoggedIn = !!user;

  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, { ko: "Student-Athlete Balance", en: "Student-Athlete Balance" })}
        path="/student-athlete-balance"
      />

      {/* HERO */}
      <Section
        tone="court"
        bgImage="/img/sab-hero.webp"
        bgImageAlt={t({ ko: "노을 진 클레이 코트로 들어서는 학생선수", en: "A student-athlete walking onto a clay court at sunset" })}
      >
        <div className="max-w-4xl">
          <SectionHeading onCourt eyebrow="Student-Athlete Balance" title={t(HERO_TITLE)} lead={t(HERO_LEAD)} wideLead />
          <div className="mt-8 flex flex-wrap gap-2.5">
            {HERO_CHIPS.map((c) => (
              <span
                key={c.en}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90"
              >
                {t(c)}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* 네 가지 약속 */}
      <Section tone="muted">
        <SectionHeading eyebrow="Approach" title={t(UI.promisesTitle)} lead={t(UI.promisesLead)} wideLead />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p, i) => (
            <Reveal key={i} delay={i * 60} className="rounded-2xl border border-line bg-base/60 p-6">
              <h3 className="break-keep font-display text-lg font-bold text-court-bright">{t(p.title)}</h3>
              <p className="mt-3 break-keep text-sm leading-relaxed text-ink/85">{t(p.body)}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 성장기록부 4단계 */}
      <Section>
        <SectionHeading eyebrow="Growth Record" title={t(UI.recordTitle)} lead={t(UI.recordLead)} wideLead />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RECORD_STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 60} className="rounded-2xl border-t-2 border-court/60 bg-card/40 p-6">
              <span className="font-display text-3xl font-bold text-court">{s.no}</span>
              <h3 className="mt-3 break-keep font-display text-lg font-bold">{t(s.title)}</h3>
              <p className="mt-2 break-keep text-sm leading-relaxed text-muted">{t(s.body)}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Career Track */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Career Track" title={t(UI.careerTitle)} lead={t(UI.careerLead)} />
            <div className="mt-8 overflow-hidden rounded-2xl border border-line shadow-sm">
              <Image
                src="/img/sab-career.webp"
                alt={t({ ko: "코트 옆에서 태블릿으로 기록을 확인하는 주니어 선수", en: "A junior player reviewing records on a tablet courtside" })}
                width={1600}
                height={1066}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="divide-y divide-line">
            {CAREER_ITEMS.map((it, i) => (
              <div key={i} className="py-5 first:pt-0">
                <h3 className="break-keep font-display text-lg font-bold text-court-bright">{t(it.title)}</h3>
                <p className="mt-1.5 break-keep text-sm leading-relaxed text-muted">{t(it.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Players' Vault (선수 전용 · 잠금) */}
      <Section>
        <SectionHeading eyebrow="Players only" title={t(UI.vaultTitle)} lead={t(UI.vaultLead)} wideLead />
        <PlayersVault isLoggedIn={isLoggedIn} loginHref={LOGIN_HREF} />
      </Section>
    </div>
  );
}
