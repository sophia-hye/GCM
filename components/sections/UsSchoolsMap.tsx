"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { pick } from "@/lib/i18n-pick";
import { US_MAP_VIEWBOX, US_STATE_SHAPES } from "@/lib/us-map";
import { US_STATE_NAMES, type LocalizedUSSchool } from "@/lib/us-schools";
import { projectAlbersUsa } from "@/lib/us-geo";
import {
  FIRST_WAVE_STATES,
  US_STATE_PROFILES,
  localizeStateProfile,
  type LandmarkKind,
  type LocalizedStateProfile,
} from "@/lib/us-state-profiles";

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
  if (w / h > FULL_RATIO) h = w / FULL_RATIO;
  else w = h * FULL_RATIO;
  const cx = bbox.x + bbox.width / 2;
  const cy = bbox.y + bbox.height / 2;
  return [cx - w / 2, cy - h / 2, w, h];
}

const pad2 = (n: number) => String(n).padStart(2, "0");

/** 명소 종류별 핀 색상 */
const KIND_COLOR: Record<LandmarkKind, string> = {
  nature: "#4b8b5b",
  beach: "#2f9bb0",
  culture: "#b4794a",
  city: "#8a7bb0",
  sports: "#c2663c",
  landmark: "#9a8c5c",
};

/** 지도 주 색상 — 전체는 연한 회색, 선택된 주만 진한 회색 (대학 핀의 주황이 유일한 포인트가 되도록) */
const MAP_STATE = "#cdcabf";
const MAP_STATE_SELECTED = "#5a554c";

/** 줌 한계 — 전체 대비 최소 폭(최대 확대) */
const MIN_VB_W = FULL_VB[2] * 0.12;

type ActivePin =
  | { type: "school"; school: LocalizedUSSchool }
  | { type: "landmark"; name: string; kind: LandmarkKind }
  | { type: "city"; name: string; blurb: string };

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
  const [view, setView] = useState<"profile" | "colleges">("profile");
  const [pin, setPin] = useState<{ x: number; y: number; data: ActivePin } | null>(null);
  const [pinPx, setPinPx] = useState<{ left: number; top: number } | null>(null);

  const vbRef = useRef<VB>(FULL_VB);
  const rafRef = useRef<number | null>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const panelRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const profile: LocalizedStateProfile | null = useMemo(() => {
    if (!selected || !US_STATE_PROFILES[selected]) return null;
    return localizeStateProfile(US_STATE_PROFILES[selected], locale);
  }, [selected, locale]);

  const isFirstWave = !!selected && FIRST_WAVE_STATES.has(selected);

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
      setPin(null);
      setView(FIRST_WAVE_STATES.has(id) ? "profile" : "colleges");
      const el = pathRefs.current[id];
      if (el) animateTo(zoomTarget(el.getBBox()));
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
    setPin(null);
    animateTo(FULL_VB);
  }, [animateTo]);

  // 수동 확대/축소 — 현재 보기 중심을 기준으로 viewBox를 스케일
  const zoomBy = useCallback(
    (factor: number) => {
      setPin(null);
      const [x, y, w, h] = vbRef.current;
      const cx = x + w / 2;
      const cy = y + h / 2;
      let nw = w * factor;
      // 완전히 축소하면 전체 지도로 복귀
      if (nw >= FULL_VB[2]) {
        animateTo(FULL_VB);
        return;
      }
      nw = Math.max(MIN_VB_W, nw);
      const nh = nw / FULL_RATIO;
      animateTo([cx - nw / 2, cy - nh / 2, nw, nh]);
    },
    [animateTo],
  );

  // 핀 화면 좌표 계산 (SVG user 좌표 -> 컨테이너 px)
  useLayoutEffect(() => {
    if (!pin || !svgRef.current || !wrapRef.current) {
      setPinPx(null);
      return;
    }
    const ctm = svgRef.current.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(pin.x, pin.y).matrixTransform(ctm);
    const wr = wrapRef.current.getBoundingClientRect();
    setPinPx({ left: p.x - wr.left, top: p.y - wr.top });
  }, [pin, viewBox]);

  // ESC 로 온맵 카드 닫기
  useEffect(() => {
    if (!pin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPin(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pin]);

  const stateName = (id: string) =>
    US_STATE_NAMES[id] ? pick(locale, { ko: US_STATE_NAMES[id].ko, en: US_STATE_NAMES[id].en }) : id;

  const selectedSchools = selected ? schoolsByState.get(selected) ?? [] : [];
  const pinnedSchools = selectedSchools.filter((s) => s.lat != null && s.lng != null);

  const curVBW = Number(viewBox.split(/\s+/)[2]) || FULL_VB[2];
  const labelScale = curVBW / FULL_VB[2];

  const regions = [
    { id: "us", name: pick(locale, { ko: "미국", en: "United States" }), open: true },
    { id: "uk", name: pick(locale, { ko: "영국", en: "United Kingdom" }), open: false },
    { id: "au", name: pick(locale, { ko: "호주", en: "Australia" }), open: false },
    { id: "eu", name: pick(locale, { ko: "유럽", en: "Europe" }), open: false },
  ];

  const t = {
    nowOpen: pick(locale, {
      ko: "오픈",
      en: "Open now",
      zh: "现已开放",
      ja: "オープン",
      it: "Aperto",
      fr: "Ouvert",
      es: "Abierto",
    }),
    comingSoon: pick(locale, {
      ko: "오픈 예정",
      en: "Coming soon",
      zh: "即将开放",
      ja: "準備中",
      it: "In arrivo",
      fr: "Bientôt",
      es: "Próximamente",
    }),
    regionsLead: pick(locale, {
      ko: "전 세계 캠퍼스로 가는 길 — 미국부터 먼저 엽니다.",
      en: "Your path to campuses worldwide — starting with the United States.",
      zh: "通往全球校园之路 —— 从美国开始。",
      ja: "世界のキャンパスへの道 — まずはアメリカから。",
      it: "Il tuo percorso verso i campus del mondo — a partire dagli Stati Uniti.",
      fr: "Votre chemin vers les campus du monde — en commençant par les États-Unis.",
      es: "Tu camino hacia los campus del mundo — empezando por Estados Unidos.",
    }),
    intro: pick(locale, {
      ko: "주를 누르면 지도가 확대되고, 그 주의 분위기와 삶, 캠퍼스와 명소가 지도 위에 펼쳐집니다.",
      en: "Tap a state and the map zooms in, unfolding its vibe, its way of life, its campuses and landmarks right on the map.",
      zh: "点击一个州，地图随即放大，将该州的氛围、生活、校园与名胜在地图上一一展开。",
      ja: "州をタップすると地図が拡大し、その州の雰囲気や暮らし、キャンパスと名所が地図上に広がります。",
      it: "Tocca uno stato e la mappa si ingrandisce, svelando atmosfera, stile di vita, campus e luoghi simbolo sulla mappa.",
      fr: "Touchez un État : la carte zoome et déploie son ambiance, son mode de vie, ses campus et ses lieux emblématiques sur la carte.",
      es: "Toca un estado y el mapa se amplía, desplegando su ambiente, su estilo de vida, sus campus y sus lugares emblemáticos en el mapa.",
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
    pinHint: pick(locale, {
      ko: "지도의 핀을 눌러 자세히 보기",
      en: "Tap a pin on the map to explore",
      zh: "点击地图上的标记查看详情",
      ja: "地図のピンをタップして詳しく",
      it: "Tocca un segnaposto per esplorare",
      fr: "Touchez un repère pour explorer",
      es: "Toca un marcador para explorar",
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
    tabProfile: pick(locale, {
      ko: "주 특징",
      en: "The place",
      zh: "地区特色",
      ja: "州の特徴",
      it: "Il luogo",
      fr: "Le lieu",
      es: "El lugar",
    }),
    tabColleges: pick(locale, {
      ko: "대학 정보",
      en: "Universities",
      zh: "大学信息",
      ja: "大学情報",
      it: "Università",
      fr: "Universités",
      es: "Universidades",
    }),
    profileSoon: pick(locale, {
      ko: "이 주의 특징 정보는 준비 중입니다. 대학 정보 탭에서 학교들을 먼저 살펴보세요.",
      en: "A profile for this state is coming soon. Explore its universities in the Universities tab for now.",
      zh: "该州的特色信息正在准备中。请先在大学信息标签中查看院校。",
      ja: "この州の特徴情報は準備中です。まずは大学情報タブで学校をご覧ください。",
      it: "Il profilo di questo stato è in arrivo. Per ora esplora le università nella scheda Università.",
      fr: "Le profil de cet État arrive bientôt. Découvrez d'abord ses universités dans l'onglet Universités.",
      es: "El perfil de este estado llegará pronto. Por ahora explora sus universidades en la pestaña Universidades.",
    }),
    fitFor: pick(locale, {
      ko: "이런 선수에게",
      en: "Best suited for",
      zh: "适合这样的你",
      ja: "こんな選手に",
      it: "Ideale per",
      fr: "Idéal pour",
      es: "Ideal para",
    }),
    climate: pick(locale, {
      ko: "기후",
      en: "Climate",
      zh: "气候",
      ja: "気候",
      it: "Clima",
      fr: "Climat",
      es: "Clima",
    }),
    citiesLabel: pick(locale, {
      ko: "주요 도시",
      en: "Key cities",
      zh: "主要城市",
      ja: "主要都市",
      it: "Città principali",
      fr: "Villes clés",
      es: "Ciudades clave",
    }),
    landmarksLabel: pick(locale, {
      ko: "주요 명소",
      en: "Landmarks",
      zh: "主要名胜",
      ja: "主な名所",
      it: "Luoghi simbolo",
      fr: "Lieux emblématiques",
      es: "Lugares emblemáticos",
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
    <div>
      {/* 글로벌 리전 레일 — 미국 먼저 오픈 */}
      <div className="mb-8">
        <p className="text-sm italic text-muted">{t.regionsLead}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {regions.map((r) => (
            <span
              key={r.id}
              className={[
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold",
                r.open
                  ? "border-court/40 bg-court/10 text-court-bright"
                  : "border-line bg-base/50 text-muted/70",
              ].join(" ")}
            >
              {r.name}
              <span
                className={[
                  "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                  r.open ? "bg-court text-white" : "bg-line/70 text-muted",
                ].join(" ")}
              >
                {r.open ? t.nowOpen : t.comingSoon}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        {/* 지도 — 갤러리 플레이트 */}
        <div className="lg:sticky lg:top-24">
          <div
            ref={wrapRef}
            className="relative overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-base to-card p-4 shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_24px_60px_-40px_rgba(39,34,25,0.5)] sm:p-7"
          >
            <span className="pointer-events-none absolute right-6 top-4 font-accent text-xs italic tracking-wide text-ink/30">
              {selected ? stateName(selected) : "United States"}
            </span>
            <svg
              ref={svgRef}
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
                <filter id="gcmStateGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow
                    dx="0"
                    dy="0.6"
                    stdDeviation="1.6"
                    floodColor="#2b2823"
                    floodOpacity="0.45"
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
                    fill={isSelected ? MAP_STATE_SELECTED : MAP_STATE}
                    filter={isSelected ? "url(#gcmStateGlow)" : undefined}
                    className={[
                      "cursor-pointer outline-none transition-[opacity,fill] duration-500 ease-out [stroke:var(--color-base)]",
                      isSelected
                        ? "opacity-100"
                        : dimmed
                          ? "opacity-45 hover:opacity-80"
                          : "opacity-100 hover:brightness-95",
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

              {/* 주 약자 라벨 — 핀 모드(1차 주 확대)에서는 숨김 */}
              {US_STATE_SHAPES.map((s) => {
                const c = centroids[s.id];
                if (!c) return null;
                const isSelected = selected === s.id;
                if (isSelected && isFirstWave) return null;
                const dimmed = !!selected && !isSelected;
                const fs = Math.max(8, Math.min(16, c.r * 0.5)) * labelScale;
                return (
                  <text
                    key={`lbl-${s.id}`}
                    x={c.cx}
                    y={c.cy}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="pointer-events-none select-none font-semibold"
                    style={{
                      fontSize: fs,
                      fill: isSelected ? "#fff" : "var(--color-ink)",
                      paintOrder: "stroke",
                      stroke: isSelected ? "var(--color-ink)" : "var(--color-base)",
                      strokeWidth: fs * 0.08,
                      opacity: dimmed ? 0.35 : 0.9,
                      transition: "opacity 500ms ease-out",
                    }}
                  >
                    {s.id}
                  </text>
                );
              })}

              {/* 지도 위 핀 — 1차 주 확대 시 명소 + 도시 + 대학 */}
              {isFirstWave && profile ? (
                <g>
                  {/* 명소 */}
                  {profile.landmarks.map((lm, i) => {
                    const [x, y] = projectAlbersUsa(lm.lat, lm.lng);
                    const r = 7 * labelScale;
                    const col = KIND_COLOR[lm.kind];
                    return (
                      <g
                        key={`lm-${i}`}
                        className="cursor-pointer"
                        onClick={() =>
                          setPin({ x, y, data: { type: "landmark", name: lm.name, kind: lm.kind } })
                        }
                      >
                        <rect
                          x={x - r}
                          y={y - r}
                          width={r * 2}
                          height={r * 2}
                          transform={`rotate(45 ${x} ${y})`}
                          fill={col}
                          stroke="var(--color-base)"
                          strokeWidth={2 * labelScale}
                        />
                        <text
                          x={x}
                          y={y + r + 14 * labelScale}
                          textAnchor="middle"
                          className="pointer-events-none select-none font-medium"
                          style={{
                            fontSize: 15 * labelScale,
                            fill: col,
                            paintOrder: "stroke",
                            stroke: "var(--color-base)",
                            strokeWidth: 3.5 * labelScale,
                          }}
                        >
                          {lm.name}
                        </text>
                      </g>
                    );
                  })}

                  {/* 도시 */}
                  {profile.cities.map((ct, i) => {
                    const [x, y] = projectAlbersUsa(ct.lat, ct.lng);
                    const r = 9 * labelScale;
                    return (
                      <g
                        key={`ct-${i}`}
                        className="cursor-pointer"
                        onClick={() =>
                          setPin({ x, y, data: { type: "city", name: ct.name, blurb: ct.blurb } })
                        }
                      >
                        <circle
                          cx={x}
                          cy={y}
                          r={r}
                          fill="none"
                          stroke="var(--color-ink)"
                          strokeWidth={3 * labelScale}
                        />
                        <circle cx={x} cy={y} r={r * 0.32} fill="var(--color-ink)" />
                        <text
                          x={x}
                          y={y - r - 6 * labelScale}
                          textAnchor="middle"
                          className="pointer-events-none select-none font-semibold"
                          style={{
                            fontSize: 18 * labelScale,
                            fill: "var(--color-ink)",
                            paintOrder: "stroke",
                            stroke: "var(--color-base)",
                            strokeWidth: 4.5 * labelScale,
                          }}
                        >
                          {ct.name}
                        </text>
                      </g>
                    );
                  })}

                  {/* 대학 */}
                  {pinnedSchools.map((s) => {
                    const [x, y] = projectAlbersUsa(s.lat as number, s.lng as number);
                    const r = 8 * labelScale;
                    return (
                      <g
                        key={`sc-${s.slug}`}
                        className="cursor-pointer"
                        onClick={() => setPin({ x, y, data: { type: "school", school: s } })}
                      >
                        <circle
                          cx={x}
                          cy={y}
                          r={r}
                          fill="var(--color-court)"
                          stroke="#fff"
                          strokeWidth={2.4 * labelScale}
                        />
                      </g>
                    );
                  })}
                </g>
              ) : null}
            </svg>

            {/* 확대/축소 컨트롤 */}
            <div className="absolute bottom-16 left-4 z-10 flex flex-col overflow-hidden rounded-xl border border-line bg-base/85 shadow-md backdrop-blur sm:bottom-20 sm:left-7">
              <button
                type="button"
                onClick={() => zoomBy(0.65)}
                aria-label={pick(locale, { ko: "확대", en: "Zoom in" })}
                className="flex h-9 w-9 items-center justify-center text-lg font-semibold text-ink transition-colors hover:bg-court hover:text-white"
              >
                +
              </button>
              <span className="h-px w-full bg-line" />
              <button
                type="button"
                onClick={() => zoomBy(1 / 0.65)}
                aria-label={pick(locale, { ko: "축소", en: "Zoom out" })}
                className="flex h-9 w-9 items-center justify-center text-lg font-semibold text-ink transition-colors hover:bg-court hover:text-white"
              >
                −
              </button>
            </div>

            {/* 온맵 카드 */}
            {pin && pinPx ? (
              <div
                className="absolute z-20 w-60 -translate-x-1/2 rounded-xl border border-line bg-base/95 p-3.5 shadow-xl backdrop-blur"
                style={{ left: pinPx.left, top: pinPx.top - 14, transform: "translate(-50%, -100%)" }}
                role="dialog"
              >
                <button
                  type="button"
                  onClick={() => setPin(null)}
                  aria-label="close"
                  className="absolute right-2 top-2 text-muted transition-colors hover:text-ink"
                >
                  ×
                </button>
                {pin.data.type === "school" ? (
                  <div>
                    <p className="pr-4 font-accent text-lg font-medium leading-tight text-ink">
                      {pin.data.school.name}
                    </p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted">
                      {pin.data.school.city}
                      {pin.data.school.usNewsRank ? ` · US News #${pin.data.school.usNewsRank}` : ""}
                    </p>
                    {pin.data.school.gcmAlumni ? (
                      <span className="mt-2 inline-flex rounded-full bg-court px-2 py-0.5 text-[10px] font-semibold text-white">
                        {t.alumni} · {pin.data.school.gcmAlumni}
                      </span>
                    ) : null}
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink/80">
                      {pin.data.school.summary}
                    </p>
                    <div className="mt-2.5 flex gap-3 text-xs font-semibold">
                      <a
                        href={pin.data.school.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-court hover:text-court-deep"
                      >
                        {t.homepage} ↗
                      </a>
                      <a
                        href={pin.data.school.wiki}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-ink"
                      >
                        {t.wiki} ↗
                      </a>
                    </div>
                  </div>
                ) : pin.data.type === "city" ? (
                  <div>
                    <p className="pr-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-court-bright">
                      {t.citiesLabel}
                    </p>
                    <p className="mt-1 font-accent text-lg font-medium leading-tight text-ink">
                      {pin.data.name}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink/80">{pin.data.blurb}</p>
                  </div>
                ) : (
                  <div>
                    <p className="pr-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-court-bright">
                      {t.landmarksLabel}
                    </p>
                    <p className="mt-1 font-accent text-lg font-medium leading-tight text-ink">
                      {pin.data.name}
                    </p>
                  </div>
                )}
              </div>
            ) : null}

            {/* 안내 + 전체보기 */}
            <div className="mt-4 flex min-h-8 flex-wrap items-center justify-between gap-3 px-1">
              <span className="text-xs tracking-wide text-muted">
                {selected ? (isFirstWave ? t.pinHint : stateName(selected)) : t.tapHint}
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

        {/* 상세 패널 */}
        <div ref={panelRef} className="scroll-mt-24">
          {selected ? (
            <div>
              <div className="border-b border-line pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-court-bright">
                  {profile ? profile.tags.slice(0, 3).join(" · ") : t.tabColleges}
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

              {/* 탭 */}
              <div className="mt-5 flex gap-1 rounded-full border border-line bg-base/60 p-1">
                {(["profile", "colleges"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setView(v)}
                    className={[
                      "flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                      view === v ? "bg-court text-white shadow-sm" : "text-muted hover:text-ink",
                    ].join(" ")}
                  >
                    {v === "profile" ? t.tabProfile : t.tabColleges}
                  </button>
                ))}
              </div>

              {view === "profile" ? (
                profile ? (
                  <div className="mt-7">
                    {profile.image ? (
                      <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line">
                        <Image
                          src={profile.image}
                          alt={profile.imageAlt ?? stateName(profile.state)}
                          fill
                          sizes="(max-width: 1024px) 100vw, 520px"
                          className="object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
                      </div>
                    ) : null}
                    <p className="font-accent text-xl italic leading-relaxed text-ink sm:text-2xl">
                      {profile.vibe}
                    </p>
                    <p className="mt-4 break-keep text-base leading-loose text-ink/85">
                      {profile.culture}
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-line bg-card/40 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-court-bright">
                          {t.fitFor}
                        </p>
                        <p className="mt-1.5 break-keep text-sm leading-relaxed text-ink/85">
                          {profile.fitFor}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-line bg-card/40 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-court-bright">
                          {t.climate}
                        </p>
                        <p className="mt-1.5 break-keep text-sm leading-relaxed text-ink/85">
                          {profile.climate}
                        </p>
                      </div>
                    </div>

                    <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-court-bright">
                      {t.citiesLabel}
                    </p>
                    <ul className="mt-3 space-y-3">
                      {profile.cities.map((c) => (
                        <li
                          key={c.name}
                          className="flex items-stretch gap-4 overflow-hidden rounded-2xl border border-line bg-base p-4"
                        >
                          {c.image ? (
                            <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl border border-line sm:w-24">
                              <Image
                                src={c.image}
                                alt={c.name}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                            </div>
                          ) : null}
                          <div className="min-w-0 self-center">
                            <p className="font-accent text-lg font-medium text-ink">{c.name}</p>
                            <p className="mt-1 break-keep text-sm leading-relaxed text-ink/80">
                              {c.blurb}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-court-bright">
                      {t.landmarksLabel}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {profile.landmarks.map((lm) => (
                        <span
                          key={lm.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-base px-3 py-1.5 text-sm text-ink"
                        >
                          <span
                            className="h-2 w-2 rotate-45"
                            style={{ backgroundColor: KIND_COLOR[lm.kind] }}
                          />
                          {lm.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-7 rounded-2xl border border-dashed border-line bg-base/50 p-6">
                    <p className="break-keep text-sm leading-relaxed text-muted">{t.profileSoon}</p>
                  </div>
                )
              ) : (
                <ul className="mt-7 space-y-10">
                  {selectedSchools.map((s, i) => (
                    <Reveal key={s.slug} delay={Math.min(i, 8) * 70}>
                      <li className="group">
                        <div className="mb-3 flex items-center gap-3">
                          <span className="font-accent text-sm tabular-nums text-court/70">
                            {pad2(i + 1)}
                          </span>
                          <span className="h-px flex-1 bg-line" />
                        </div>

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
              )}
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
                    className={[
                      "group inline-flex items-center gap-1.5 rounded-full border bg-base px-3.5 py-1.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-court hover:text-court hover:shadow-sm",
                      FIRST_WAVE_STATES.has(s.id) ? "border-court/40" : "border-line",
                    ].join(" ")}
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
    </div>
  );
}
