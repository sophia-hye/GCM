import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { LockedPanel } from "@/components/LockedPanel";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";
import { createClient } from "@/lib/supabase/server";

type Bi = I18nText;
type Item = { title: Bi; body: Bi };

const LOGIN_HREF = "/login?next=/english-communication";

const HERO_TITLE: Bi = {
  ko: "암기가 아닌, 나를 표현하는 영어",
  en: "English that expresses you — not memorization",
};
const HERO_LEAD: Bi = {
  ko: "GCM은 선수가 영어를 시험용 단어로만 외우는 것이 아니라, 국제대회와 원정 생활, 코치·동료와의 대화, 나아가 사회 속 다양한 상황 앞에서 자신의 생각과 태도를 자연스럽게 표현할 수 있는 힘을 기르도록 돕습니다.",
  en: "GCM helps players build the power to express their thoughts and attitude naturally — not just memorize words for a test — at international tournaments, on the road, in conversations with coaches and teammates, and across the many situations of life in society.",
};

const INTRO: Bi = {
  ko: "동계 전지훈련처럼 고강도 트레이닝을 이어가는 시기에도, 매일 저녁 동료 선수들과 유쾌하고 즐겁게 호흡하며 부담 없이 이어갈 수 있도록 시작점부터 함께합니다. 주입식 암기가 아니라 실제 상황에 꼭 필요한 말을 익히는 과정이기에, 테니스 선수로서의 여정은 물론 이후 어떤 길로 나아가든 사회인으로서 필요한 소통과 표현 역량까지 다방면으로 유익하게 남습니다.",
  en: "Even through high-intensity blocks like winter training camp, we start from the very beginning so players can keep it up without pressure — sharing a fun, upbeat evening routine with teammates. Because it's about learning the words that real situations actually require rather than rote memorization, it stays useful in many ways: across a player's tennis journey and, whatever path they take afterward, as the communication and expression they'll need as members of society.",
};

const S1_INTRO: Bi = {
  ko: "선수들은 자라고, 실력은 변하며, 마주하는 상황마다 더욱 성장하기 위한 기준 그리고 태도까지 모두 성숙하게 달라집니다. 선수마다 지금 필요한 언어와 성장 속도가 다르기에, GCM은 모두에게 똑같은 교재를 일괄로 진행하지 않습니다.",
  en: "Players grow, ability changes, and with each new situation their standards — and even their attitude — mature. Because the language each player needs now and their pace of growth differ, GCM doesn't run one and the same workbook for everyone.",
};
const S1_ITEMS: Item[] = [
  {
    title: { ko: "성장 단계별 시리즈 제공", en: "A series by growth stage" },
    body: {
      ko: "입단과 함께 시즌·일상 훈련·성장 단계에 맞춰 이어지는 시리즈 교재를 제공합니다.",
      en: "From the moment a player joins, we provide a series of workbooks that follow the season, everyday training and growth stage.",
    },
  },
  {
    title: { ko: "개인별 맞춤 반영 및 즉시 구성", en: "Personalized and built on the spot" },
    body: {
      ko: "선수의 현재 수준과 실력 변화, 다가오는 일정에 맞춰 필요한 방향성과 유형을 조율하고, 그에 맞는 내용으로 교재를 구성해 제공합니다.",
      en: "We tune direction and format to each player's current level, changing ability and upcoming schedule, then build and provide the workbook around that.",
    },
  },
  {
    title: { ko: "방식과 유형의 유연한 전환", en: "Flexible shifts in method and format" },
    body: {
      ko: "자녀가 성장하며 학습 방식과 실력에 변화가 생길 때마다, 지금 시점에 가장 알맞은 형태로 학습 유형과 구성을 바꿔 나갑니다.",
      en: "Whenever a child's learning style and ability shift as they grow, we change the learning type and structure to whatever best fits the current moment.",
    },
  },
];

const S2_INTRO: Bi = {
  ko: "훈련과 학업을 함께해 나갈 수 있을지 고민하는 선수와 학부모님께서 무리 없이 이어갈 수 있도록, 코트 안팎의 실제 상황과 맞닿은 실용적인 구성을 담았습니다.",
  en: "So that players and parents wondering whether training and study can go together can keep it up with ease, the content is practical and tied to real situations on and off the court.",
};
const S2_ITEMS: Item[] = [
  {
    title: { ko: "실전 회화 & 상황별 소통", en: "Real conversation & situational communication" },
    body: {
      ko: "경기·훈련·원정 등 현장에서 실제로 마주하는 다양한 상황을 바탕으로 자연스럽게 말문을 트는 연습을 합니다.",
      en: "Based on the varied situations players actually face — matches, training, road trips — we practise opening up and speaking naturally.",
    },
  },
  {
    title: { ko: "발표, 자기소개 & 인터뷰", en: "Presentations, self-introductions & interviews" },
    body: {
      ko: "자신의 생각과 강점, 목표를 조리 있게 정리해 전하는 힘을 기릅니다.",
      en: "We build the power to organize and convey your thoughts, strengths and goals coherently.",
    },
  },
  {
    title: { ko: "다방면으로 유익한 소통 역량", en: "Communication skills useful in every direction" },
    body: {
      ko: "테니스 선수로서의 경험은 물론, 이후 어떤 진로를 선택하더라도 사람과 관계를 맺고 스스로를 표현하는 사회인 역량으로 이어집니다.",
      en: "Beyond the experience of being a tennis player, it carries over — whatever career comes next — into the social ability to build relationships and express yourself.",
    },
  },
];

const S3_RESOURCES: Bi[] = [
  { ko: "시즌·훈련별 GCM 자체 워크북 다운로드", en: "Download GCM's own workbooks by season and training block" },
  { ko: "성장 단계에 맞춰 이어지는 시리즈 교재 열람", en: "Browse the series that follows each growth stage" },
  { ko: "개인별 변화에 맞춰 구성된 맞춤형 자료 확인", en: "Access tailored materials built around each player's changes" },
];

const UI = {
  s1Title: { ko: "왜 GCM의 영어는 ‘시리즈 맞춤형’으로 계속 달라질까?", en: "Why GCM's English keeps changing — a tailored series" },
  s2Title: { ko: "실전 상황과 사회인 역량으로 이어지는 교육", en: "Learning that leads to real situations and life skills" },
  s3Title: { ko: "GCM 전용 교재·자료실", en: "GCM members' workbook library" },
  s3Lead: {
    ko: "GCM의 자체 워크북과 선수별 맞춤형 학습 자료는 로그인한 회원에게만 제공됩니다.",
    en: "GCM's own workbooks and player-specific study materials are available to logged-in members only.",
  },
  memberOnly: { ko: "GCM 회원 전용 자료실", en: "Members-only library" },
  memberOnlyDesc: {
    ko: "세부 교재 구성과 실제 학습 자료는 회원 로그인 후 다운로드하실 수 있습니다. 입단 선수의 성장 단계와 필요에 맞춰 업데이트되는 전용 시리즈를 확인해 보세요.",
    en: "Detailed workbook contents and the actual study materials are available to download after you log in. Explore the exclusive series, updated to match each player's growth stage and needs.",
  },
  lockedS2Title: { ko: "회원 전용 상세 커리큘럼", en: "Members-only detailed curriculum" },
  lockedS2Desc: {
    ko: "실전 회화·발표·인터뷰로 이어지는 상세 구성은 회원 로그인 후 전체 내용을 확인하실 수 있습니다.",
    en: "The detailed breakdown — real conversation, presentations and interviews — is visible in full after you log in.",
  },
  loginCta: { ko: "로그인하고 전용 교재 목차 및 커리큘럼 확인하기", en: "Log in to see the workbook contents and curriculum" },
  workbook: { ko: "GCM English Quest Workbook — 2026 동계 전지훈련", en: "GCM English Quest Workbook — 2026 Winter Training" },
} satisfies Record<string, Bi>;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "English & Communication | GCM 테니스 아카데미",
      en: "English & Communication | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "암기가 아닌, 코트·대회장·일상의 실제 상황에서 나를 표현하는 영어. GCM 자체 워크북과 성장 단계별 맞춤 시리즈, 실전 회화·발표·인터뷰.",
      en: "English for expressing yourself in real situations — on court, at tournaments and in daily life. GCM's own workbooks, a growth-stage series, and real conversation, presentations and interviews.",
    }),
    path: "/english-communication",
  });
}

export default async function EnglishCommunicationPage() {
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
        name={pick(locale, { ko: "English & Communication", en: "English & Communication" })}
        path="/english-communication"
      />

      {/* HERO */}
      <Section
        tone="court"
        bgImage="/img/winter-camp-hero.webp"
        bgImageAlt={t({ ko: "해질녘 산 아래 테니스 코트", en: "A tennis court below the mountains at dusk" })}
      >
        <div className="max-w-4xl">
          <SectionHeading onCourt eyebrow="English & Communication" title={t(HERO_TITLE)} lead={t(HERO_LEAD)} wideLead />
        </div>
      </Section>

      {/* INTRO */}
      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <p className="break-keep text-base leading-loose text-ink/85">{t(INTRO)}</p>
          <div className="overflow-hidden rounded-2xl border border-line shadow-sm">
            <Image
              src="/img/kids-curriculum-photo.webp"
              alt={t({ ko: "함께 웃으며 호흡하는 GCM 선수들", en: "GCM players laughing and training together" })}
              width={1080}
              height={1350}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      {/* 01 — 시리즈 맞춤형 */}
      <Section>
        <SectionHeading eyebrow="01" title={t(UI.s1Title)} lead={t(S1_INTRO)} wideLead />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {S1_ITEMS.map((it, i) => (
            <Reveal key={i} delay={i * 70} className="rounded-2xl border border-line bg-card/40 p-6">
              <h3 className="break-keep font-display text-lg font-bold text-court-bright">{t(it.title)}</h3>
              <p className="mt-3 break-keep text-sm leading-relaxed text-ink/85">{t(it.body)}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 02 — 실전 상황 (로그인 시 상세 공개) */}
      <Section tone="muted">
        <SectionHeading eyebrow="02" title={t(UI.s2Title)} lead={t(S2_INTRO)} wideLead />
        <div className="mt-12">
          {isLoggedIn ? (
            <div className="grid gap-6 lg:grid-cols-3">
              {S2_ITEMS.map((it, i) => (
                <Reveal key={i} delay={i * 70} className="rounded-2xl border border-line bg-base/60 p-6">
                  <h3 className="break-keep font-display text-lg font-bold text-court-bright">{t(it.title)}</h3>
                  <p className="mt-3 break-keep text-sm leading-relaxed text-ink/85">{t(it.body)}</p>
                </Reveal>
              ))}
            </div>
          ) : (
            <LockedPanel
              title={t(UI.lockedS2Title)}
              desc={t(UI.lockedS2Desc)}
              items={S2_ITEMS.map((it) => t(it.title))}
              ctaLabel={t(UI.loginCta)}
              ctaHref={LOGIN_HREF}
            />
          )}
        </div>
      </Section>

      {/* 03 — 전용 교재·자료실 (로그인 후 다운로드) */}
      <Section>
        <SectionHeading eyebrow="03 · Members" title={t(UI.s3Title)} lead={t(UI.s3Lead)} wideLead />
        <div className="mt-12">
          {isLoggedIn ? (
            <div className="rounded-2xl border border-court/30 bg-court/5 p-8 sm:p-10">
              <h3 className="break-keep font-display text-xl font-bold text-court-bright">{t(UI.memberOnly)}</h3>
              <p className="mt-3 break-keep text-sm leading-relaxed text-muted">{t(UI.memberOnlyDesc)}</p>
              <ul className="mt-6 space-y-3">
                {[t(UI.workbook), ...S3_RESOURCES.map((r) => t(r))].map((label) => (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 rounded-lg border border-line bg-base/60 px-4 py-3 text-sm text-ink/90"
                  >
                    <span className="text-court">·</span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
              {/* TODO: 실제 워크북 파일 연결(다운로드 링크/대시보드 자료실) */}
            </div>
          ) : (
            <LockedPanel
              title={t(UI.memberOnly)}
              desc={t(UI.memberOnlyDesc)}
              items={S3_RESOURCES.map((r) => t(r))}
              ctaLabel={t(UI.loginCta)}
              ctaHref={LOGIN_HREF}
            />
          )}
        </div>
      </Section>
    </div>
  );
}
