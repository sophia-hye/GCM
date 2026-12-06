"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { pick } from "@/lib/i18n-pick";
import { US_MAP_VIEWBOX, US_STATE_SHAPES } from "@/lib/us-map";
import { US_STATE_NAMES, type LocalizedUSSchool } from "@/lib/us-schools";

type VB = [number, number, number, number];

function parseVB(s: string): VB {
  const [x, y, w, h] = s.split(/\s+/).map(Number);
  return [x, y, w, h];
}

const FULL_VB = parseVB(US_MAP_VIEWBOX);
const FULL_RATIO = FULL_VB[2] / FULL_VB[3];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** 주 bbox를 지도 비율에 맞춰 확장하고 여백을 준 줌 타깃을 만든다. */
function zoomTarget(bbox: DOMRect): VB {
  const pad = 1.45;
  let w = bbox.width * pad;
  let h = bbox.height * pad;
  // 지도 뷰박스 비율 유지
  if (w / h > FULL_RATIO) h = w / FULL_RATIO;
  else w = h * FULL_RATIO;
  const cx = bbox.x + bbox.width / 2;
  const cy = bbox.y + bbox.height / 2;
  return [cx - w / 2, cy - h / 2, w, h];
}

const pad2 = (n: number) => String(n).padStart(2, "0");

export function UsSchoolsMap({ schools }: { schools: LocalizedUSSchool[] }) {
  const locale = useLocale();

  const schoolsByState = useMemo(() => {
    const m = new Map<string, LocalizedUSSchool[]>();
    for (const s of schools) {
      const arr = m.get(s.state) ?? [];
      arr.push(s);
      m.set(s.state, arr);
    }
    return m;
  }, [schools]);

  const activeStates = useMemo(
    () =>
      US_STATE_SHAPES.filter((s) => schoolsByState.has(s.id)).sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    [schoolsByState],
  );

  const [selected, setSelected] = useState<string | null>(null);
  const [viewBox, setViewBox] = useState<string>(US_MAP_VIEWBOX);

  const vbRef = useRef<VB>(FULL_VB);
  const rafRef = useRef<number | null>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const panelRef = useRef<HTMLDivElement | null>(null);

  // 주 라벨 위치(경로 bbox 중심) — 렌더 후 1회 계산
  const [centroids, setCentroids] = useState<
    Record<string, { cx: number; cy: number; r: number }>
  >({});
  useEffect(() => {
    const next: Record<string, { cx: number; cy: number; r: number }> = {};
    for (const s of US_STATE_SHAPES) {
      const el = pathRefs.current[s.id];
      if (!el) continue;
      const b = el.getBBox();
      next[s.id] = { cx: b.x + b.width / 2, cy: b.y + b.height / 2, r: Math.min(b.width, b.height) };
    }
    setCentroids(next);
  }, []);

  const animateTo = useCallback((target: VB) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = vbRef.current;
    const t0 = performance.now();
    const dur = 650;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = easeInOutCubic(k);
      const vb: VB = [
        start[0] + (target[0] - start[0]) * e,
        start[1] + (target[1] - start[1]) * e,
        start[2] + (target[2] - start[2]) * e,
        start[3] + (target[3] - start[3]) * e,
      ];
      vbRef.current = vb;
      setViewBox(vb.join(" "));
      if (k < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  const selectState = useCallback(
    (id: string) => {
      if (!schoolsByState.has(id)) return;
      setSelected(id);
      const el = pathRefs.current[id];
      if (el) animateTo(zoomTarget(el.getBBox()));
      // 모바일: 상세 패널로 부드럽게 스크롤
      requestAnimationFrame(() => {
        if (window.matchMedia("(max-width: 1023px)").matches) {
          panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    },
    [schoolsByState, animateTo],
  );

  const reset = useCallback(() => {
    setSelected(null);
    animateTo(FULL_VB);
  }, [animateTo]);

  const stateName = (id: string) =>
    US_STATE_NAMES[id] ? pick(locale, { ko: US_STATE_NAMES[id].ko, en: US_STATE_NAMES[id].en }) : id;

  const selectedSchools = selected ? schoolsByState.get(selected) ?? [] : [];

  // 현재 줌 배율 — 확대해도 라벨이 화면상 비슷한 크기를 유지하도록 폰트를 역보정
  const curVBW = Number(viewBox.split(/\s+/)[2]) || FULL_VB[2];
  const labelScale = curVBW / FULL_VB[2];

  const t = {
    intro: pick(locale, {
      ko: "주를 누르면 지도가 확대되고, 그 주의 캠퍼스와 대학들이 한 편의 큐레이션처럼 펼쳐집니다.",
      en: "Tap a state and the map zooms in, unfolding its campuses and universities like a curated feature.",
      zh: "点击一个州，地图随即放大，将该州的校园与大学如一场策展般徐徐展开。",
      ja: "州をタップすると地図が拡大し、その州のキャンパスと大学が一編のキュレーションのように広がります。",
      it: "Tocca uno stato e la mappa si ingrandisce, svelando campus e università come in un servizio curato.",
      fr: "Touchez un État : la carte zoome et déploie ses campus et universités comme un cahier curatorial.",
      es: "Toca un estado y el mapa se amplía, desplegando sus campus y universidades como una curaduría.",
    }),
    curated: pick(locale, {
      ko: "큐레이션 캠퍼스",
      en: "Curated campuses",
      zh: "策展校园",
      ja: "キュレーション・キャンパス",
      it: "Campus curati",
      fr: "Campus en vitrine",
      es: "Campus en exhibición",
    }),
    tapHint: pick(locale, {
      ko: "지도에서 주를 눌러보세요",
      en: "Tap a state on the map",
      zh: "点击地图上的州",
      ja: "地図の州をタップ",
      it: "Tocca uno stato sulla mappa",
      fr: "Touchez un État sur la carte",
      es: "Toca un estado en el mapa",
    }),
    pickState: pick(locale, {
      ko: "주 선택",
      en: "Browse by state",
      zh: "按州浏览",
      ja: "州を選ぶ",
      it: "Esplora per stato",
      fr: "Explorer par État",
      es: "Explorar por estado",
    }),
    schoolsHere: pick(locale, {
      ko: "곳의 대학",
      en: "universities",
      zh: "所大学",
      ja: "校の大学",
      it: "università",
      fr: "universités",
      es: "universidades",
    }),
    viewAll: pick(locale, {
      ko: "전체 지도 보기",
      en: "View full map",
      zh: "查看完整地图",
      ja: "全体地図を見る",
      it: "Vedi mappa completa",
      fr: "Voir la carte complète",
      es: "Ver mapa completo",
    }),
    homepage: pick(locale, {
      ko: "공식 홈페이지",
      en: "Official site",
      zh: "官方网站",
      ja: "公式サイト",
      it: "Sito ufficiale",
      fr: "Site officiel",
      es: "Sitio oficial",
    }),
    wiki: pick(locale, {
      ko: "위키백과",
      en: "Wikipedia",
      zh: "维基百科",
      ja: "ウィキペディア",
      it: "Wikipedia",
      fr: "Wikipédia",
      es: "Wikipedia",
    }),
    alumni: pick(locale, {
      ko: "GCM 동문",
      en: "GCM alumnus",
      zh: "GCM 校友",
      ja: "GCM 卒業生",
      it: "Ex allievo GCM",
      fr: "Ancien GCM",
      es: "Exalumno GCM",
    }),
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
      {/* 지도 — 갤러리 플레이트 */}
      <div className="lg:sticky lg:top-24">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-base to-card p-4 shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_24px_60px_-40px_rgba(39,34,25,0.5)] sm:p-7">
          <span className="pointer-events-none absolute right-6 top-4 font-accent text-xs italic tracking-wide text-ink/30">
            United States
          </span>
          <svg
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="h-auto w-full"
            role="img"
            aria-label={pick(locale, {
              ko: "미국 대학 지도",
              en: "Map of U.S. universities",
              zh: "美国大学地图",
              ja: "アメリカの大学地図",
              it: "Mappa delle università statunitensi",
              fr: "Carte des universités américaines",
              es: "Mapa de universidades de EE. UU.",
            })}
          >
            <defs>
              <linearGradient id="gcmStateActive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-court)" />
                <stop offset="100%" stopColor="var(--color-court-deep)" />
              </linearGradient>
              <filter id="gcmStateGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow
                  dx="0"
                  dy="0.6"
                  stdDeviation="1.6"
                  floodColor="var(--color-court-deep)"
                  floodOpacity="0.55"
                />
              </filter>
            </defs>
            {US_STATE_SHAPES.map((s) => {
              const isSelected = selected === s.id;
              const dimmed = !!selected && !isSelected;
              const count = schoolsByState.get(s.id)?.length ?? 0;
              return (
                <path
                  key={s.id}
                  ref={(el) => {
                    pathRefs.current[s.id] = el;
                  }}
                  d={s.path}
                  vectorEffect="non-scaling-stroke"
                  fill="url(#gcmStateActive)"
                  filter={isSelected ? "url(#gcmStateGlow)" : undefined}
                  className={[
                    "cursor-pointer outline-none transition-[opacity] duration-500 ease-out [stroke:var(--color-base)]",
                    isSelected
                      ? "opacity-100"
                      : dimmed
                        ? "opacity-25 hover:opacity-60"
                        : "opacity-90 hover:opacity-100",
                  ].join(" ")}
                  style={{ strokeWidth: 0.9 }}
                  onClick={() => selectState(s.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectState(s.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${stateName(s.id)} — ${count}${t.schoolsHere}`}
                >
                  <title>{`${stateName(s.id)} · ${count}${t.schoolsHere}`}</title>
                </path>
              );
            })}

            {/* 주 약자 라벨 — 줌 배율에 맞춰 화면상 크기를 일정하게 유지 */}
            {US_STATE_SHAPES.map((s) => {
              const c = centroids[s.id];
              if (!c) return null;
              const isSelected = selected === s.id;
              const dimmed = !!selected && !isSelected;
              const fs = Math.max(8, Math.min(16, c.r * 0.5)) * labelScale;
              return (
                <text
                  key={`lbl-${s.id}`}
                  x={c.cx}
                  y={c.cy}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="pointer-events-none select-none fill-white font-semibold"
                  style={{
                    fontSize: fs,
                    paintOrder: "stroke",
                    stroke: "var(--color-court-deep)",
                    strokeWidth: fs * 0.08,
                    opacity: dimmed ? 0.3 : 0.95,
                    transition: "opacity 500ms ease-out",
                  }}
                >
                  {s.id}
                </text>
              );
            })}
          </svg>

          {/* 안내 + 전체보기 */}
          <div className="mt-4 flex min-h-8 flex-wrap items-center justify-between gap-3 px-1">
            <span className="text-xs tracking-wide text-muted">
              {selected ? stateName(selected) : t.tapHint}
            </span>
            {selected ? (
              <button
                type="button"
                onClick={reset}
                className="rounded-full border border-line bg-base/70 px-3.5 py-1.5 text-xs font-semibold text-ink backdrop-blur transition-colors hover:border-court hover:text-court"
              >
                ← {t.viewAll}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* 상세 패널 — 매거진 큐레이션 */}
      <div ref={panelRef} className="scroll-mt-24">
        {selected ? (
          <div>
            <div className="border-b border-line pb-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-court-bright">
                {t.curated}
              </p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <h3 className="font-accent text-4xl font-medium leading-none text-ink sm:text-5xl">
                  {stateName(selected)}
                </h3>
                <span className="shrink-0 font-accent text-lg italic text-muted">
                  {pad2(selectedSchools.length)} {t.schoolsHere}
                </span>
              </div>
            </div>

            <ul className="mt-8 space-y-10">
              {selectedSchools.map((s, i) => (
                <Reveal key={s.slug} delay={Math.min(i, 8) * 70}>
                  <li className="group">
                    {/* 인덱스 */}
                    <div className="mb-3 flex items-center gap-3">
                      <span className="font-accent text-sm tabular-nums text-court/70">
                        {pad2(i + 1)}
                      </span>
                      <span className="h-px flex-1 bg-line" />
                    </div>

                    {/* 비주얼 플레이트 */}
                    <div className="relative overflow-hidden rounded-2xl border border-line">
                      {s.photo ? (
                        <div className="relative aspect-[4/3] w-full bg-ink/5">
                          <Image
                            src={s.photo}
                            alt={s.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 520px"
                            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 p-5">
                            <h4 className="font-accent text-2xl font-medium leading-tight text-white drop-shadow">
                              {s.name}
                            </h4>
                            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/75">
                              {s.city}
                              {s.note ? ` · ${s.note}` : ""}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-card via-base to-card p-6">
                          <span className="pointer-events-none absolute -right-3 -top-8 select-none font-accent text-[9rem] font-bold leading-none text-court/[0.07]">
                            {s.state}
                          </span>
                          <div className="relative text-center">
                            <h4 className="font-accent text-2xl font-medium leading-tight text-ink">
                              {s.name}
                            </h4>
                            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-muted">
                              {s.city}
                              {s.note ? ` · ${s.note}` : ""}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* 배지 */}
                      {(s.gcmAlumni || s.usNewsRank) && (
                        <div className="absolute right-3 top-3 flex flex-col items-end gap-1.5">
                          {s.gcmAlumni ? (
                            <span className="inline-flex items-center rounded-full bg-court px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                              {t.alumni} · {s.gcmAlumni}
                            </span>
                          ) : null}
                          {s.usNewsRank ? (
                            <span className="inline-flex items-center rounded-full bg-base/85 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur">
                              US News #{s.usNewsRank}
                            </span>
                          ) : null}
                        </div>
                      )}
                    </div>

                    {/* 캡션 */}
                    <div className="mt-4 px-0.5">
                      <p className="break-keep text-sm leading-relaxed text-ink/80">{s.summary}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm font-semibold">
                        <a
                          href={s.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1 text-court transition-colors hover:text-court-deep"
                        >
                          {t.homepage}
                          <span aria-hidden className="transition-transform group-hover/link:translate-x-0.5">
                            ↗
                          </span>
                        </a>
                        <a
                          href={s.wiki}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                        >
                          {t.wiki}
                          <span aria-hidden>↗</span>
                        </a>
                      </div>
                      {s.photoCredit ? (
                        <p className="mt-2.5 text-[11px] leading-snug text-muted/70">{s.photoCredit}</p>
                      ) : null}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        ) : (
          <div className="lg:pt-6">
            <p className="font-accent text-xl italic leading-relaxed text-ink/80 sm:text-2xl">
              {t.intro}
            </p>
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-court-bright">
              {t.pickState}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeStates.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectState(s.id)}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-base px-3.5 py-1.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-court hover:text-court hover:shadow-sm"
                >
                  {stateName(s.id)}
                  <span className="text-xs text-muted transition-colors group-hover:text-court/70">
                    {schoolsByState.get(s.id)?.length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
