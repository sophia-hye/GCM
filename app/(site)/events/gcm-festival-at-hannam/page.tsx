import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/components/i18n/Link";
import { pageMetadata } from "@/lib/page-metadata";
import { Section, SectionHeading, Container } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import { formatEventDate, type SeouliteEvent } from "@/lib/events";

const FESTIVAL_NAME = "GCM Festival at Hannam";

export async function generateMetadata(): Promise<import("next").Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: `${FESTIVAL_NAME} | ${pick(locale, {
      ko: "GCM 테니스 아카데미",
      en: "GCM Tennis Academy",
      zh: "GCM Tennis Academy",
      ja: "GCM Tennis Academy",
      it: "GCM Tennis Academy",
      fr: "GCM Tennis Academy",
      es: "GCM Tennis Academy",
    })}`,
    description: pick(locale, {
      ko: "TENNIS. MUSIC. LIGHT. 한남에서 열리는 GCM Festival at Hannam — 커뮤니티 · 뮤직 · 글로우 테니스 축제. 2027 HANNAM, SEOUL. 일정 업데이트 예정.",
      en: "TENNIS. MUSIC. LIGHT. GCM Festival at Hannam — a community, music and glow tennis festival. 2027 HANNAM, SEOUL. Dates to be announced.",
      zh: "TENNIS. MUSIC. LIGHT. 在汉南举办的 GCM Festival at Hannam — 社区 · 音乐 · 荧光网球节。2027 HANNAM, SEOUL。日程待更新。",
      ja: "TENNIS. MUSIC. LIGHT. 漢南（ハンナム）で開催されるGCM Festival at Hannam — コミュニティ · ミュージック · グロウテニスのフェスティバル。2027 HANNAM, SEOUL。日程は後日更新。",
      it: "TENNIS. MUSIC. LIGHT. GCM Festival at Hannam — un festival di community, musica e glow tennis. 2027 HANNAM, SEOUL. Date da annunciare.",
      fr: "TENNIS. MUSIC. LIGHT. GCM Festival at Hannam — un festival communautaire, musique et glow tennis. 2027 HANNAM, SEOUL. Dates à venir.",
      es: "TENNIS. MUSIC. LIGHT. GCM Festival at Hannam — un festival de comunidad, música y glow tennis. 2027 HANNAM, SEOUL. Fechas por anunciar.",
    }),
    path: "/events/gcm-festival-at-hannam",
  });
}

export default async function GcmFestivalPage() {
  // TEMP: 페이지 임시 숨김 — 복구 시 이 notFound() 한 줄 제거 + site-data.ts의 nav 항목 주석 해제
  notFound();
  const locale = await getLocale();

  const supabase = await createClient();
  const { data } = await supabase
    .from("gcm_events")
    .select("id, slug, title, location, event_date, body, images, sort_order, published")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  const events = (data ?? []) as SeouliteEvent[];

  return (
    <div className="pt-16">
      {/* 축제 히어로 (Glow Night) */}
      <section className="relative overflow-hidden bg-[#07070e] text-white">
        {/* 모바일: 세로 이미지 / 데스크탑: 가로 이미지 */}
        <Image
          src="/img/festival-glow-vertical.png"
          alt={FESTIVAL_NAME}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50 sm:hidden"
        />
        <Image
          src="/img/festival-glow.png"
          alt={FESTIVAL_NAME}
          fill
          priority
          sizes="100vw"
          className="hidden object-cover opacity-50 sm:block"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070e]/85 via-[#0b0b1a]/80 to-[#07070e]/95" />
        <Container className="relative py-24 text-center sm:py-36">
          <p className="font-display text-xs font-bold uppercase tracking-[0.35em] text-[#d4ff3d]">
            Social Events
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-black leading-[1.05] sm:text-6xl">
            GCM Festival <span className="text-[#d4ff3d]">at Hannam</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm uppercase tracking-[0.15em] text-white/70 sm:text-base">
            A network built around the net.
            <br />
            Different games. One connected culture.
          </p>

          <p className="mt-8 font-display text-lg font-bold text-[#d4ff3d] sm:text-xl">
            TENNIS. MUSIC. LIGHT.
            <br />
            ONE COURT. ONE CULTURE.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
            <span className="rounded-full border border-[#d4ff3d]/50 px-4 py-1.5 font-bold text-[#d4ff3d]">
              2027
            </span>
            <span className="rounded-full border border-white/25 px-4 py-1.5 text-white/85">
              HANNAM, SEOUL
            </span>
            <span className="rounded-full border border-white/25 px-4 py-1.5 text-white/70">
              {pick(locale, {
                ko: "일정 업데이트 예정",
                en: "Dates to be announced",
                zh: "日程待更新",
                ja: "日程は後日更新",
                it: "Date da annunciare",
                fr: "Dates à venir",
                es: "Fechas por anunciar",
              })}
            </span>
          </div>

          <p className="mx-auto mt-10 max-w-md break-keep text-sm leading-relaxed text-white/70">
            {pick(locale, {
              ko: "커뮤니티 · 뮤직 · 글로우 테니스. 키즈부터 시니어까지, 모두가 하나의 코트에서.",
              en: "Community · Music · Glow Tennis. From kids to seniors — everyone on one court.",
              zh: "社区 · 音乐 · 荧光网球。从儿童到长者，所有人共聚一片球场。",
              ja: "コミュニティ · ミュージック · グロウテニス。キッズからシニアまで、みんなが一つのコートで。",
              it: "Community · Musica · Glow Tennis. Dai bambini ai senior — tutti su un unico campo.",
              fr: "Communauté · Musique · Glow Tennis. Des enfants aux seniors — tous sur un même court.",
              es: "Comunidad · Música · Glow Tennis. Desde niños hasta seniors — todos en una misma cancha.",
            })}
          </p>
          <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.25em] text-white/50">
            #GCMFESTIVAL
          </p>
        </Container>
      </section>

      {/* Day & Glow Night — one court */}
      <section className="bg-[#07070e] pb-16 sm:pb-24">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {[
              {
                lg: "/img/festival-day.png",
                sm: "/img/festival-day-vertical.png",
                label: "Day Tennis",
                sub: pick(locale, {
                  ko: "By day",
                  en: "By day",
                  zh: "白昼的球场",
                  ja: "昼のコート",
                  it: "Di giorno",
                  fr: "De jour",
                  es: "De día",
                }),
              },
              {
                lg: "/img/festival-glow.png",
                sm: "/img/festival-glow-vertical.png",
                label: "Glow Night",
                sub: pick(locale, {
                  ko: "By night",
                  en: "By night",
                  zh: "夜晚的球场",
                  ja: "夜のコート",
                  it: "Di notte",
                  fr: "De nuit",
                  es: "De noche",
                }),
              },
            ].map((v) => (
              <figure
                key={v.label}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 sm:aspect-[4/3]"
              >
                {/* 모바일: 세로 이미지 / 데스크탑: 가로 이미지 */}
                <Image
                  src={v.sm}
                  alt={v.label}
                  fill
                  sizes="100vw"
                  className="object-cover sm:hidden"
                />
                <Image
                  src={v.lg}
                  alt={v.label}
                  fill
                  sizes="50vw"
                  className="hidden object-cover sm:block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 p-5">
                  <p className="font-display text-xl font-black text-white">{v.label}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#d4ff3d]">{v.sub}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* 등록된 모임/현장 이미지 피드 */}
      {events.length > 0 ? (
        <Section>
          <SectionHeading
            eyebrow="Moments"
            title={pick(locale, {
              ko: "현장의 순간들",
              en: "Moments from the festival",
              zh: "现场的瞬间",
              ja: "会場の瞬間たち",
              it: "Momenti dal festival",
              fr: "Moments du festival",
              es: "Momentos del festival",
            })}
            lead={pick(locale, {
              ko: `${FESTIVAL_NAME}, 그날의 순간들을 담았습니다.`,
              en: `${FESTIVAL_NAME} — moments we captured.`,
              zh: `${FESTIVAL_NAME}，我们记录下了那一天的瞬间。`,
              ja: `${FESTIVAL_NAME}、その日の瞬間を収めました。`,
              it: `${FESTIVAL_NAME} — i momenti che abbiamo immortalato.`,
              fr: `${FESTIVAL_NAME} — les moments que nous avons capturés.`,
              es: `${FESTIVAL_NAME} — los momentos que capturamos.`,
            })}
            wideLead
          />
          <div className="mt-14 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {events.map((ev) => (
              <Link
                key={ev.id}
                href={`/events/gcm-festival-at-hannam/${ev.slug}`}
                className="group relative aspect-square overflow-hidden rounded-lg bg-court-deep"
              >
                {ev.images[0] ? (
                  <Image
                    src={ev.images[0]}
                    alt={ev.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                ) : null}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="line-clamp-2 text-sm font-bold text-white">{ev.title}</p>
                  {ev.event_date ? (
                    <p className="mt-0.5 text-xs text-white/80">{formatEventDate(ev.event_date)}</p>
                  ) : null}
                </div>
                {ev.images.length > 1 ? (
                  <span className="absolute right-2 top-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                    {ev.images.length}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        </Section>
      ) : null}
    </div>
  );
}
