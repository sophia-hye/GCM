import { type ReactNode } from "react";
import Image from "next/image";
import { Section, SectionHeading, Container } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";
import { getLocale } from "@/lib/i18n";
import { pick, localizeHref, type Locale } from "@/lib/i18n-pick";
import { getContentMap, cmsText } from "@/lib/cms";
import { KB_TEXT, KIDS_REASONS, type Bi } from "@/lib/kids-content";

const HERO_TITLE: Record<Locale, ReactNode> = {
  ko: (
    <>
      왜 아이의 첫 스포츠는
      <br />
      <span className="text-[#d4ff3d]">테니스</span>여야 할까요?
    </>
  ),
  en: (
    <>
      Why should a child&apos;s
      <br />
      first sport be <span className="text-[#d4ff3d]">tennis</span>?
    </>
  ),
  zh: (
    <>
      孩子的第一项运动
      <br />
      为什么应该是<span className="text-[#d4ff3d]">网球</span>？
    </>
  ),
  ja: (
    <>
      子どもの最初のスポーツは
      <br />
      なぜ<span className="text-[#d4ff3d]">テニス</span>であるべきか？
    </>
  ),
  it: (
    <>
      Perché il primo sport di un bambino
      <br />
      dovrebbe essere il <span className="text-[#d4ff3d]">tennis</span>?
    </>
  ),
  fr: (
    <>
      Pourquoi le premier sport d&apos;un enfant
      <br />
      devrait-il être le <span className="text-[#d4ff3d]">tennis</span> ?
    </>
  ),
  es: (
    <>
      ¿Por qué el primer deporte de un niño
      <br />
      debería ser el <span className="text-[#d4ff3d]">tenis</span>?
    </>
  ),
};

export async function KidsBenefits() {
  const locale = await getLocale();
  const map = await getContentMap();
  const t = (b: Bi) => pick(locale, b);
  const cx = (key: string, b: Bi) => cmsText(map, key, t(b), locale);

  return (
    <>
      {/* 인트로 (HERO) */}
      <section className="relative overflow-hidden bg-court-gradient">
        <Image
          src="/img/kids-hero.webp"
          alt={t({
            ko: "석양빛 클레이 코트에서 다양한 연령대의 아이들이 코치와 함께 즐겁게 테니스를 치는 모습",
            en: "Children of different ages happily playing tennis with a coach on a clay court at golden hour",
            zh: "黄昏时分，不同年龄的孩子们在红土球场上与教练一起开心地打网球",
            ja: "夕暮れのクレーコートで、様々な年代の子どもたちがコーチと一緒に楽しくテニスをする様子",
            it: "Bambini di diverse età giocano felici a tennis con un coach su un campo in terra rossa all'ora dorata",
            fr: "Des enfants d'âges différents jouent joyeusement au tennis avec un coach sur un court en terre battue à l'heure dorée",
            es: "Niños de diferentes edades juegan felices al tenis con un entrenador en una pista de tierra batida a la hora dorada",
          })}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none select-none object-cover"
        />
        {/* 가독성 스크림 — 중앙 정렬 텍스트가 밝은 하늘 위에서도 또렷하게 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-court/25" />
        <Container className="relative py-20 text-center sm:py-28">
          <Reveal>
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-white/80">
              GCM Kids
            </p>
            <h1 className="mx-auto mt-5 max-w-3xl break-keep font-display text-3xl font-black leading-[1.2] text-white sm:text-5xl">
              {HERO_TITLE[locale]}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl break-keep text-base leading-relaxed text-white/90 sm:text-lg">
              {cx("kids.hero.intro", KB_TEXT.heroIntro)}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 5가지 근거 */}
      <Section>
        <SectionHeading
          eyebrow="The Evidence"
          title={cx("kids.evid.title", KB_TEXT.evidTitle)}
          lead={cx("kids.evid.lead", KB_TEXT.evidLead)}
          wideLead
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {KIDS_REASONS.map((r, i) => (
            <Reveal
              key={i}
              delay={i * 60}
              className="rounded-2xl border border-line bg-card/40 p-6"
            >
              <div className="flex items-start gap-4">
                <span className="font-display text-lg font-black tabular-nums text-court/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="break-keep font-display text-xl font-bold">{cx(`kids.reason.${i}.title`, r.title)}</h3>
                  <p className="mt-0.5 text-sm font-semibold text-court-bright">{cx(`kids.reason.${i}.sub`, r.sub)}</p>
                </div>
              </div>
              <p className="mt-4 break-keep text-sm leading-relaxed text-ink/85">{cx(`kids.reason.${i}.body`, r.body)}</p>
              {r.source ? (
                <p className="mt-4 inline-block rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {cx(`kids.reason.${i}.source`, r.source)}
                </p>
              ) : null}
            </Reveal>
          ))}
        </div>
      </Section>

      {/* VIP 특별 혜택 CTA */}
      <Section tone="muted">
        <Reveal className="mx-auto max-w-2xl rounded-3xl border border-court/25 bg-court/5 p-8 text-center sm:p-12">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-court-bright">
            VIP Offer
          </p>
          <h2 className="mt-3 break-keep font-display text-2xl font-black sm:text-3xl">
            {cx("kids.vip.title", KB_TEXT.vipTitle)}
          </h2>
          <p className="mx-auto mt-4 max-w-xl break-keep text-sm leading-relaxed text-ink sm:text-[1rem]">
            {cx("kids.vip.desc", KB_TEXT.vipDesc)}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#curriculum"
              className="rounded-full bg-court px-7 py-3.5 text-sm font-bold text-white transition hover:bg-court-deep"
            >
              {pick(locale, {
                ko: "키즈 커리큘럼 자세히 보기 →",
                en: "See the Kids Curriculum →",
                zh: "查看儿童课程 →",
                ja: "キッズ・カリキュラムを見る →",
                it: "Scopri il curriculum Kids →",
                fr: "Voir le programme Kids →",
                es: "Ver el currículo Kids →",
              })}
            </a>
            <a
              href={localizeHref("/contact", locale)}
              className="rounded-full border border-line px-7 py-3.5 text-sm font-bold text-ink transition hover:border-court-bright"
            >
              {pick(locale, { ko: "상담 신청", en: "Book a consultation", zh: "预约咨询", ja: "相談を申し込む", it: "Prenota una consulenza", fr: "Demander une consultation", es: "Solicitar consulta" })}
            </a>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
