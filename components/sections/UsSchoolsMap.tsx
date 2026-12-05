"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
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

  const animateTo = useCallback((target: VB) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = vbRef.current;
    const t0 = performance.now();
    const dur = 550;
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

  const t = {
    intro: pick(locale, {
      ko: "주를 누르면 지도가 확대되고, 그 주의 캠퍼스 사진과 대학 목록을 볼 수 있어요.",
      en: "Tap a state to zoom in and see its campus photos and the universities located there.",
      zh: "点击一个州即可放大，查看该州的校园照片与所在大学列表。",
      ja: "州をタップすると拡大し、その州のキャンパス写真と大学一覧を表示します。",
      it: "Tocca uno stato per ingrandirlo e vedere le foto dei campus e le università che ospita.",
      fr: "Touchez un État pour zoomer et voir ses photos de campus et les universités qui s'y trouvent.",
      es: "Toca un estado para ampliarlo y ver sus fotos de campus y las universidades que alberga.",
    }),
    pickState: pick(locale, {
      ko: "대학이 있는 주",
      en: "States with universities",
      zh: "设有大学的州",
      ja: "大学がある州",
      it: "Stati con università",
      fr: "États avec universités",
      es: "Estados con universidades",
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
      ko: "GCM 동문 진학",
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
      {/* 지도 */}
      <div className="rounded-3xl border border-line bg-base p-4 sm:p-6">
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
          {US_STATE_SHAPES.map((s) => {
            const active = schoolsByState.has(s.id);
            const isSelected = selected === s.id;
            const count = schoolsByState.get(s.id)?.length ?? 0;
            return (
              <path
                key={s.id}
                ref={(el) => {
                  pathRefs.current[s.id] = el;
                }}
                d={s.path}
                vectorEffect="non-scaling-stroke"
                className={[
                  "stroke-white outline-none transition-colors",
                  active
                    ? isSelected
                      ? "cursor-pointer fill-court"
                      : "cursor-pointer fill-court/55 hover:fill-court/80"
                    : "fill-ink/10",
                ].join(" ")}
                style={{ strokeWidth: 0.8 }}
                onClick={active ? () => selectState(s.id) : undefined}
                onKeyDown={
                  active
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectState(s.id);
                        }
                      }
                    : undefined
                }
                tabIndex={active ? 0 : undefined}
                role={active ? "button" : undefined}
                aria-label={
                  active ? `${stateName(s.id)} — ${count}${t.schoolsHere}` : undefined
                }
              >
                <title>
                  {active
                    ? `${stateName(s.id)} · ${count}${t.schoolsHere}`
                    : stateName(s.id)}
                </title>
              </path>
            );
          })}
        </svg>

        {/* 범례 + 전체보기 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-sm bg-court" />
              {t.pickState}
            </span>
          </div>
          {selected ? (
            <button
              type="button"
              onClick={reset}
              className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-court hover:text-court"
            >
              {t.viewAll}
            </button>
          ) : null}
        </div>
      </div>

      {/* 상세 패널 */}
      <div ref={panelRef} className="scroll-mt-24">
        {selected ? (
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {stateName(selected)}
              </h3>
              <span className="text-sm font-semibold text-court">
                {selectedSchools.length}
                {t.schoolsHere}
              </span>
            </div>
            <ul className="mt-6 space-y-6">
              {selectedSchools.map((s) => (
                <li
                  key={s.slug}
                  className="overflow-hidden rounded-2xl border border-line bg-base"
                >
                  {s.photo ? (
                    <div className="relative aspect-[16/9] w-full bg-ink/5">
                      <Image
                        src={s.photo}
                        alt={`${s.name} 캠퍼스`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-lg font-bold text-ink">{s.name}</h4>
                      {s.gcmAlumni ? (
                        <span className="inline-flex items-center rounded-full bg-court/10 px-2.5 py-0.5 text-xs font-semibold text-court-bright">
                          {t.alumni} · {s.gcmAlumni}
                        </span>
                      ) : null}
                      {s.usNewsRank ? (
                        <span className="inline-flex items-center rounded-full border border-line px-2 py-0.5 text-xs font-semibold text-muted">
                          US News #{s.usNewsRank}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-muted">
                      {s.city}
                      {s.note ? ` · ${s.note}` : ""}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/85">{s.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                      <a
                        href={s.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-court transition-colors hover:text-court-deep"
                      >
                        {t.homepage}
                        <span aria-hidden>↗</span>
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
                      <p className="mt-3 text-[11px] leading-snug text-muted/70">
                        {s.photoCredit}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <p className="text-base leading-relaxed text-ink/85">{t.intro}</p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-court-bright">
              {t.pickState}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeStates.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectState(s.id)}
                  className="rounded-full border border-line bg-base px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-court hover:text-court"
                >
                  {stateName(s.id)}
                  <span className="ml-1.5 text-xs text-muted">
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
