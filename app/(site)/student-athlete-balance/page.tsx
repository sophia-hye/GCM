import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { GrowthRecordVault } from "@/components/sections/GrowthRecordVault";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";
import { createClient } from "@/lib/supabase/server";

type Bi = I18nText;
type Item = { title: Bi; body: Bi };

const LOGIN_HREF = "/login?next=/student-athlete-balance";

const HERO_TITLE: Bi = {
  ko: "훈련과 학업, 두 길을 함께 걷는 법",
  en: "How to walk both paths — training and study",
};
const HERO_LEAD: Bi = {
  ko: "훈련과 학업의 병행, 일정 관리, 학습 습관, 그리고 개인별 준비 계획. GCM은 선수가 코트 위 몰입과 코트 밖 성장을 모두 놓치지 않도록 하루의 리듬부터 함께 설계합니다.",
  en: "Balancing training and study, managing the schedule, building study habits, and a personalized preparation plan. GCM designs the rhythm of each day with you, so players lose neither focus on court nor growth off it.",
};

const INTRO: Bi = {
  ko: "대회와 전지훈련으로 하루가 빠듯한 학생선수에게 가장 어려운 일은 ‘꾸준함’입니다. GCM은 훈련 강도와 시험·과제 일정, 컨디션을 함께 보며 무리 없이 이어갈 수 있는 현실적인 루틴을 만들고, 그 과정을 선수와 함께 기록하고 점검합니다.",
  en: "For a student-athlete whose days are packed with tournaments and training camps, the hardest thing is consistency. GCM looks at training load, exam and assignment schedules, and condition together to build a realistic, sustainable routine — then records and reviews that journey alongside the player.",
};

const PILLARS: Item[] = [
  {
    title: { ko: "훈련과 학업의 병행", en: "Training and study, together" },
    body: {
      ko: "훈련 강도와 학업 부담을 함께 저울질해, 어느 한쪽도 무너지지 않도록 주·월 단위 균형을 설계합니다.",
      en: "We weigh training load against academic demands to design a weekly and monthly balance where neither side collapses.",
    },
  },
  {
    title: { ko: "일정 관리", en: "Schedule management" },
    body: {
      ko: "대회·전지훈련·시험 일정을 한 흐름으로 정리하고, 변동이 생겨도 다시 리듬을 잡을 수 있도록 함께 조율합니다.",
      en: "We line up tournaments, camps and exams into one flow and re-sync the rhythm together whenever things change.",
    },
  },
  {
    title: { ko: "학습 습관 & 개인별 준비 계획", en: "Study habits & a personalized plan" },
    body: {
      ko: "선수마다 다른 성향과 목표에 맞춰 공부 습관을 세우고, 다음 단계를 위한 개인별 준비 계획을 꾸준히 갱신합니다.",
      en: "We build study habits around each player's temperament and goals, and keep updating a personalized plan for the next step.",
    },
  },
];

const UI = {
  pillarsTitle: { ko: "균형을 만드는 세 가지 축", en: "Three axes that create balance" },
  vaultTitle: { ko: "나의 성장 기록", en: "My growth journal" },
  vaultLead: {
    ko: "일정·루틴·학습 습관과 그날의 기록이 사진과 글로 쌓입니다. 선수 전용 공간이라 로그인 후 확인할 수 있습니다.",
    en: "Schedules, routines, study habits and daily notes stack up as photos and writing. It's a players-only space, visible after you log in.",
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
      ko: "훈련과 학업의 병행, 일정 관리, 학습 습관과 개인별 준비 계획. GCM 선수 전용 성장 기록으로 하루의 리듬을 함께 설계합니다.",
      en: "Balancing training and study, schedule management, study habits and a personalized plan. GCM designs the rhythm of each day with a players-only growth journal.",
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
      <Section tone="court">
        <div className="max-w-4xl">
          <SectionHeading onCourt eyebrow="Student-Athlete Balance" title={t(HERO_TITLE)} lead={t(HERO_LEAD)} wideLead />
        </div>
      </Section>

      {/* INTRO + 3 PILLARS (공개) */}
      <Section tone="muted">
        <p className="max-w-3xl break-keep text-base leading-loose text-ink/85">{t(INTRO)}</p>
        <div className="mt-12">
          <SectionHeading eyebrow="Approach" title={t(UI.pillarsTitle)} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={i} delay={i * 70} className="rounded-2xl border border-line bg-base/60 p-6">
                <h3 className="break-keep font-display text-lg font-bold text-court-bright">{t(p.title)}</h3>
                <p className="mt-3 break-keep text-sm leading-relaxed text-ink/85">{t(p.body)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 성장 기록 — 선수 전용 (잠금 쇼케이스) */}
      <Section>
        <SectionHeading eyebrow="Players only" title={t(UI.vaultTitle)} lead={t(UI.vaultLead)} wideLead />
        <GrowthRecordVault isLoggedIn={isLoggedIn} loginHref={LOGIN_HREF} />
      </Section>
    </div>
  );
}
