/**
 * 위경도(lat/lng) -> US 지도 SVG 좌표 투영.
 *
 * lib/us-map.ts 의 US_STATE_SHAPES 는 Albers 등면적 원뿔 투영(lower-48, 표준위도 29.5/45.5,
 * 중앙자오선 96W)으로 그려진 @svg-maps/usa 기반이다. 여기서는 그 원뿔 투영을 원시 단위로 계산한 뒤,
 * 주 중심 통제점 28개로 최소자승 피팅한 아핀 변환(sx/sy)으로 해당 SVG 좌표계(viewBox "192 9 1028 746")에 맞춘다.
 *
 * 평균 잔차 ~7.5px / 최대 ~23px (통제점 bbox 중심 기준). 실제 도시 좌표 핀은 브라우저에서 확인/미세조정.
 * 주의: lower-48 전용이다. 알래스카(AK)/하와이(HI)는 이 투영 대상이 아니다(1차 오픈 주에 없음).
 */

const RAD = Math.PI / 180;

// 원뿔 투영 상수 (표준위도 29.5/45.5, 중앙자오선 -96, 기준위도 37.5)
const N = 0.6028370046288244;
const C = 1.351221325417899;
const RHO0 = 1.3032624269880215;
const LON0 = -96;

// 아핀 보정 (albersRaw -> SVG). sx = a*ax + b*ay + c, sy = d*ax + e*ay + f
const A = 1284.482455553153;
const B = 17.883750392941028;
const Cc = 763.9060060687251;
const D = -0.2505606565988522;
const E = -1297.3440052152796;
const F = 327.0929275063926;

function rho(latDeg: number): number {
  return Math.sqrt(C - 2 * N * Math.sin(latDeg * RAD)) / N;
}

/** lower-48 Albers 원뿔 투영(원시 단위). */
function albersRaw(lat: number, lng: number): [number, number] {
  const theta = N * ((lng - LON0) * RAD);
  const r = rho(lat);
  return [r * Math.sin(theta), RHO0 - r * Math.cos(theta)];
}

/** 위경도를 US 지도 SVG 좌표 [x, y] 로 투영한다 (lower-48). */
export function projectAlbersUsa(lat: number, lng: number): [number, number] {
  const [ax, ay] = albersRaw(lat, lng);
  return [A * ax + B * ay + Cc, D * ax + E * ay + F];
}
