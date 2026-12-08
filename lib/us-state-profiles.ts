/**
 * 1차 오픈 주(California/Florida/Texas/New York/Georgia)의 "그곳에서의 삶" 프로파일.
 * /us-colleges 상세 패널의 "주 특징" 탭 + 지도 위 명소/도시 핀에 사용한다.
 *
 * - 콘텐츠는 ko/en 우선(I18nText). 나머지 로케일은 pick()이 en -> ko 로 폴백.
 * - 좌표(lat/lng)는 lib/us-geo.ts projectAlbersUsa 로 SVG 위에 투영된다 (lower-48).
 * - SCHOOL_COORDS: 대표 대학 slug -> 좌표. us-schools.ts localizeSchool 에서 합쳐진다.
 */

import { pick, type I18nText, type Locale, toLocale } from "@/lib/i18n-pick";

/** 1차 풀빌드(핀 + 특징) 대상 주 */
export const FIRST_WAVE_STATES = new Set(["CA", "FL", "TX", "NY", "GA"]);

export type GeoPoint = { lat: number; lng: number };
export type LandmarkKind = "nature" | "city" | "culture" | "beach" | "sports" | "landmark";

export type StateCity = GeoPoint & { name: I18nText; blurb: I18nText; image?: string };
export type StateLandmark = GeoPoint & { name: I18nText; kind: LandmarkKind };

export type StateProfile = {
  state: string;
  vibe: I18nText;
  culture: I18nText;
  fitFor: I18nText;
  climate: I18nText;
  tags: I18nText[];
  cities: StateCity[];
  landmarks: StateLandmark[];
  /** 주 분위기 배너 이미지 (public 경로) */
  image?: string;
  imageAlt?: I18nText;
};

export const US_STATE_PROFILES: Record<string, StateProfile> = {
  CA: {
    state: "CA",
    image: "/img/states/ca.webp",
    imageAlt: {
      ko: "석양빛 태평양 연안의 캘리포니아 해안 절벽과 야자수",
      en: "California's Pacific coast cliffs and palm trees at golden hour",
    },
    vibe: {
      ko: "혁신과 자유가 흐르는 태평양 연안, 도전을 가장 반기는 땅",
      en: "Innovation and freedom along the Pacific — a land that welcomes ambition.",
    },
    culture: {
      ko: "실리콘밸리의 스타트업 정신과 할리우드의 창의성이 공존합니다. 다양한 인종과 문화가 섞여 새로운 시도에 관대하고, 야외 활동과 웰니스가 일상인 곳입니다.",
      en: "Silicon Valley's startup energy meets Hollywood's creativity. A diverse, open culture that rewards experimentation, with an outdoor, wellness-first way of life.",
    },
    fitFor: {
      ko: "도전적이고 개방적인 기질, 스스로 길을 개척하려는 선수에게 맞습니다. 경쟁이 치열한 만큼 기회도 큽니다.",
      en: "Suits ambitious, open-minded players who want to carve their own path — fierce competition, but matching opportunity.",
    },
    climate: {
      ko: "연중 온화하고 맑습니다. 해안은 쾌적하고 내륙은 건조하며 덥습니다.",
      en: "Mild and sunny year-round; pleasant on the coast, hot and dry inland.",
    },
    tags: [
      { ko: "태평양 연안", en: "Pacific coast" },
      { ko: "혁신·스타트업", en: "Innovation" },
      { ko: "다문화", en: "Diverse" },
      { ko: "야외 라이프", en: "Outdoor life" },
    ],
    cities: [
      {
        lat: 34.0522,
        lng: -118.2437,
        name: { ko: "로스앤젤레스", en: "Los Angeles" },
        blurb: {
          ko: "엔터테인먼트의 수도. 해변과 산, 다양한 문화가 한 도시에 공존합니다.",
          en: "Entertainment capital where beaches, mountains and many cultures meet.",
        },
        image: "/img/cities/la.webp",
      },
      {
        lat: 37.7749,
        lng: -122.4194,
        name: { ko: "샌프란시스코 베이", en: "San Francisco Bay" },
        blurb: {
          ko: "실리콘밸리를 품은 혁신의 중심. 서늘하고 지적인 분위기.",
          en: "Home of Silicon Valley — cool, cerebral and innovation-driven.",
        },
        image: "/img/cities/sf-bay.webp",
      },
    ],
    landmarks: [
      { lat: 37.8199, lng: -122.4783, name: { ko: "금문교", en: "Golden Gate Bridge" }, kind: "landmark" },
      { lat: 37.8651, lng: -119.5383, name: { ko: "요세미티 국립공원", en: "Yosemite" }, kind: "nature" },
      { lat: 34.0928, lng: -118.3287, name: { ko: "할리우드", en: "Hollywood" }, kind: "culture" },
      { lat: 39.0968, lng: -120.0324, name: { ko: "레이크 타호", en: "Lake Tahoe" }, kind: "nature" },
      { lat: 34.0083, lng: -118.4987, name: { ko: "산타모니카 해변", en: "Santa Monica Beach" }, kind: "beach" },
    ],
  },

  FL: {
    state: "FL",
    image: "/img/states/fl.webp",
    imageAlt: {
      ko: "야자수와 에메랄드빛 바다가 펼쳐진 플로리다의 열대 해변",
      en: "A tropical Florida beach with palm trees and turquoise water",
    },
    vibe: {
      ko: "일 년 내내 여름, 코트 위의 낙원",
      en: "Summer all year — a paradise built for the court.",
    },
    culture: {
      ko: "라틴·카리브 문화가 짙게 밴 개방적이고 활기찬 분위기입니다. 테니스·골프 등 야외 스포츠의 중심지이며, 은퇴자부터 유학생까지 다양한 사람이 모입니다.",
      en: "A vibrant, open culture steeped in Latin and Caribbean influence. A hub for tennis, golf and outdoor sport that draws everyone from retirees to international students.",
    },
    fitFor: {
      ko: "따뜻한 기후에서 쉼 없이 훈련하고 싶은 선수, 외향적이고 사교적인 성향에 잘 맞습니다.",
      en: "Ideal for players who want to train nonstop in warm weather — a great fit for outgoing, social temperaments.",
    },
    climate: {
      ko: "아열대성. 겨울에도 온화해 연중 야외 테니스가 가능합니다.",
      en: "Subtropical and mild even in winter — outdoor tennis all year.",
    },
    tags: [
      { ko: "아열대", en: "Subtropical" },
      { ko: "비치", en: "Beaches" },
      { ko: "라틴 문화", en: "Latin culture" },
      { ko: "연중 야외훈련", en: "Year-round training" },
    ],
    cities: [
      {
        lat: 25.7617,
        lng: -80.1918,
        name: { ko: "마이애미", en: "Miami" },
        blurb: {
          ko: "라틴 아메리카의 관문. 해변과 나이트라이프, 국제적인 에너지가 넘칩니다.",
          en: "Gateway to Latin America — beaches, nightlife and international energy.",
        },
        image: "/img/cities/miami.webp",
      },
      {
        lat: 28.5383,
        lng: -81.3792,
        name: { ko: "올랜도", en: "Orlando" },
        blurb: {
          ko: "테마파크의 도시이자 가족 친화적인 생활권. 합리적인 생활비.",
          en: "Theme-park city with family-friendly living and reasonable costs.",
        },
        image: "/img/cities/orlando.webp",
      },
    ],
    landmarks: [
      { lat: 25.7907, lng: -80.13, name: { ko: "사우스 비치", en: "South Beach" }, kind: "beach" },
      { lat: 28.3852, lng: -81.5639, name: { ko: "월트 디즈니 월드", en: "Walt Disney World" }, kind: "culture" },
      { lat: 25.6, lng: -80.8, name: { ko: "에버글레이즈", en: "Everglades" }, kind: "nature" },
      { lat: 28.5729, lng: -80.649, name: { ko: "케네디 우주센터", en: "Kennedy Space Center" }, kind: "landmark" },
      { lat: 24.5551, lng: -81.78, name: { ko: "키웨스트", en: "Key West" }, kind: "beach" },
    ],
  },

  TX: {
    state: "TX",
    image: "/img/states/tx.webp",
    imageAlt: {
      ko: "석양빛 드넓은 하늘 아래 끝없이 펼쳐진 텍사스의 평원",
      en: "Vast Texas plains stretching under a huge sky at golden hour",
    },
    vibe: {
      ko: "크고 자부심 강한 땅, 실용과 환대가 공존하는 곳",
      en: "A big, proud state where practicality meets hospitality.",
    },
    culture: {
      ko: "독립심과 공동체 의식이 강하고 바비큐·라이브 뮤직·미식축구 같은 지역 문화가 뚜렷합니다. 생활비가 합리적이고 경제가 빠르게 성장 중입니다.",
      en: "Strong independence and community spirit, with a distinct culture of barbecue, live music and football. Affordable living and a fast-growing economy.",
    },
    fitFor: {
      ko: "자립심이 강하고 실용적인 선수, 큰 무대에서 부딪히며 성장하고 싶은 기질에 맞습니다.",
      en: "Fits self-reliant, practical players who grow by competing on a big stage.",
    },
    climate: {
      ko: "대체로 덥고 길며, 남부는 겨울이 온화합니다.",
      en: "Hot and long summers; mild winters in the south.",
    },
    tags: [
      { ko: "대형 주", en: "Big state" },
      { ko: "라이브 뮤직", en: "Live music" },
      { ko: "합리적 생활비", en: "Affordable" },
      { ko: "성장 경제", en: "Growing economy" },
    ],
    cities: [
      {
        lat: 30.2672,
        lng: -97.7431,
        name: { ko: "오스틴", en: "Austin" },
        blurb: {
          ko: "라이브 뮤직의 수도이자 테크 허브. 젊고 창의적인 분위기.",
          en: "Live-music capital and tech hub with a young, creative feel.",
        },
        image: "/img/cities/austin.webp",
      },
      {
        lat: 29.7604,
        lng: -95.3698,
        name: { ko: "휴스턴", en: "Houston" },
        blurb: {
          ko: "에너지·의료·우주 산업의 중심. 다양하고 국제적인 대도시.",
          en: "Center of energy, medicine and space — a diverse, international metro.",
        },
        image: "/img/cities/houston.webp",
      },
    ],
    landmarks: [
      { lat: 29.4259, lng: -98.4861, name: { ko: "알라모", en: "The Alamo" }, kind: "culture" },
      { lat: 29.5519, lng: -95.0979, name: { ko: "휴스턴 우주센터", en: "Space Center Houston" }, kind: "landmark" },
      { lat: 29.25, lng: -103.25, name: { ko: "빅벤드 국립공원", en: "Big Bend" }, kind: "nature" },
      { lat: 32.7767, lng: -96.797, name: { ko: "댈러스 다운타운", en: "Downtown Dallas" }, kind: "city" },
    ],
  },

  NY: {
    state: "NY",
    image: "/img/states/ny.webp",
    imageAlt: {
      ko: "해질 녘 강 건너로 보이는 뉴욕의 고층 빌딩 스카이라인",
      en: "New York's high-rise skyline across the water at dusk",
    },
    vibe: {
      ko: "세계가 모이는 무대, 속도와 야망의 도시",
      en: "A stage for the whole world — a city of speed and ambition.",
    },
    culture: {
      ko: "뉴욕시는 금융·예술·패션의 세계 중심입니다. 한편 주 북부에는 아이비리그 캠퍼스와 호수·숲이 어우러진 조용한 대학 도시가 많아, 다양성과 기회가 압도적입니다.",
      en: "New York City is the world's hub of finance, art and fashion — while upstate holds Ivy League campuses and quiet college towns among lakes and forests. Unmatched diversity and opportunity.",
    },
    fitFor: {
      ko: "자극과 기회를 추구하고 빠른 템포를 즐기는 선수에게 맞습니다. 반대로 집중을 원하면 북부 대학 도시라는 선택지도 있습니다.",
      en: "For players who thrive on stimulation and pace — and for those who want focus, the quieter upstate towns are an option.",
    },
    climate: {
      ko: "사계절이 뚜렷합니다. 겨울은 춥고 눈이 많습니다.",
      en: "Four distinct seasons; cold, snowy winters.",
    },
    tags: [
      { ko: "글로벌 도시", en: "Global city" },
      { ko: "아이비리그", en: "Ivy League" },
      { ko: "사계절", en: "Four seasons" },
      { ko: "예술·금융", en: "Art & finance" },
    ],
    cities: [
      {
        lat: 40.7128,
        lng: -74.006,
        name: { ko: "뉴욕시", en: "New York City" },
        blurb: {
          ko: "세계의 수도. 모든 산업·문화·사람이 모이는 압도적인 에너지.",
          en: "Capital of the world — every industry, culture and person, at full intensity.",
        },
        image: "/img/cities/nyc.webp",
      },
      {
        lat: 42.444,
        lng: -76.5019,
        name: { ko: "이타카", en: "Ithaca" },
        blurb: {
          ko: "코넬대가 있는 호반의 대학 도시. 조용하고 학구적인 분위기.",
          en: "Lakeside college town home to Cornell — quiet and studious.",
        },
        image: "/img/cities/ithaca.webp",
      },
    ],
    landmarks: [
      { lat: 40.6892, lng: -74.0445, name: { ko: "자유의 여신상", en: "Statue of Liberty" }, kind: "landmark" },
      { lat: 40.7829, lng: -73.9654, name: { ko: "센트럴 파크", en: "Central Park" }, kind: "nature" },
      { lat: 43.0962, lng: -79.0377, name: { ko: "나이아가라 폭포", en: "Niagara Falls" }, kind: "nature" },
      { lat: 40.758, lng: -73.9855, name: { ko: "타임스 스퀘어", en: "Times Square" }, kind: "city" },
      { lat: 44.1, lng: -74.3, name: { ko: "애디론댁 산맥", en: "Adirondacks" }, kind: "nature" },
    ],
  },

  GA: {
    state: "GA",
    image: "/img/states/ga.webp",
    imageAlt: {
      ko: "나무가 늘어선 남부의 거리와 멀리 보이는 도시 스카이라인",
      en: "Tree-lined Southern streets with a city skyline in the distance",
    },
    vibe: {
      ko: "남부의 따뜻한 환대와 빠르게 크는 도시의 활력",
      en: "Warm Southern hospitality meets fast-rising city energy.",
    },
    culture: {
      ko: "애틀랜타는 남동부의 비즈니스·문화·항공 허브로 빠르게 성장하고 있습니다. 전통적인 남부의 환대와 음악·음식 문화가 살아 있고, 생활비도 합리적입니다.",
      en: "Atlanta is the Southeast's fast-growing hub for business, culture and air travel. Southern hospitality, rich music and food culture, and affordable living.",
    },
    fitFor: {
      ko: "따뜻하고 인간적인 분위기에서 안정적으로 성장하고 싶은 선수, 대도시의 기회와 여유를 함께 원하는 기질에 맞습니다.",
      en: "Fits players who want to grow steadily in a warm, human atmosphere, with big-city opportunity and breathing room.",
    },
    climate: {
      ko: "온난 습윤합니다. 봄·가을이 길고 따뜻합니다.",
      en: "Warm and humid, with long, mild springs and autumns.",
    },
    tags: [
      { ko: "남부 환대", en: "Southern charm" },
      { ko: "애틀랜타 허브", en: "Atlanta hub" },
      { ko: "합리적 생활비", en: "Affordable" },
      { ko: "온난", en: "Warm" },
    ],
    cities: [
      {
        lat: 33.749,
        lng: -84.388,
        name: { ko: "애틀랜타", en: "Atlanta" },
        blurb: {
          ko: "남동부 최대 도시이자 문화·산업 허브. 젊고 역동적입니다.",
          en: "The Southeast's largest city and cultural-industrial hub — young and dynamic.",
        },
        image: "/img/cities/atlanta.webp",
      },
      {
        lat: 32.0809,
        lng: -81.0912,
        name: { ko: "서배너", en: "Savannah" },
        blurb: {
          ko: "역사적인 해안 도시. 느긋하고 예술적인 분위기.",
          en: "Historic coastal city with a slow, artistic mood.",
        },
        image: "/img/cities/savannah.webp",
      },
    ],
    landmarks: [
      { lat: 33.8053, lng: -84.1452, name: { ko: "스톤 마운틴", en: "Stone Mountain" }, kind: "nature" },
      { lat: 32.076, lng: -81.0913, name: { ko: "서배너 역사지구", en: "Savannah Historic District" }, kind: "culture" },
      { lat: 33.7634, lng: -84.3951, name: { ko: "조지아 아쿠아리움", en: "Georgia Aquarium" }, kind: "landmark" },
      { lat: 34.86, lng: -84.32, name: { ko: "블루리지 산맥", en: "Blue Ridge Mountains" }, kind: "nature" },
    ],
  },
};

/** 대표 대학 slug -> 좌표. us-schools.ts localizeSchool 에서 lat/lng 로 병합된다. */
export const SCHOOL_COORDS: Record<string, GeoPoint> = {
  // California
  stanford: { lat: 37.4275, lng: -122.1697 },
  ucla: { lat: 34.0689, lng: -118.4452 },
  usc: { lat: 34.0224, lng: -118.2851 },
  "uc-berkeley": { lat: 37.8719, lng: -122.2585 },
  "uc-san-diego": { lat: 32.8801, lng: -117.234 },
  pepperdine: { lat: 34.04, lng: -118.7101 },
  caltech: { lat: 34.1377, lng: -118.1253 },
  "uc-davis": { lat: 38.5382, lng: -121.7617 },
  "uc-irvine": { lat: 33.6405, lng: -117.8443 },
  "uc-santa-barbara": { lat: 34.414, lng: -119.8489 },
  // Florida
  florida: { lat: 29.6436, lng: -82.3549 },
  "florida-state-university": { lat: 30.4419, lng: -84.2985 },
  "university-of-miami": { lat: 25.7215, lng: -80.2793 },
  "university-of-central-florida": { lat: 28.6024, lng: -81.2001 },
  "university-of-south-florida": { lat: 28.0587, lng: -82.4139 },
  "rollins-college": { lat: 28.5929, lng: -81.3501 },
  "florida-international-university": { lat: 25.7572, lng: -80.3737 },
  "embry-riddle-aeronautical-university": { lat: 29.1896, lng: -81.0484 },
  // Texas
  texas: { lat: 30.2849, lng: -97.7341 },
  "texas-am": { lat: 30.6188, lng: -96.3365 },
  "rice-university": { lat: 29.7174, lng: -95.4018 },
  baylor: { lat: 31.5488, lng: -97.1131 },
  "southern-methodist-university": { lat: 32.8412, lng: -96.7845 },
  "texas-christian-university": { lat: 32.7092, lng: -97.3628 },
  "university-of-houston": { lat: 29.7199, lng: -95.3422 },
  "university-of-texas-san-antonio": { lat: 29.583, lng: -98.6194 },
  // New York
  columbia: { lat: 40.8075, lng: -73.9626 },
  "cornell-university": { lat: 42.4534, lng: -76.4735 },
  "new-york-university": { lat: 40.7295, lng: -73.9965 },
  "university-of-rochester": { lat: 43.1283, lng: -77.6287 },
  "syracuse-university": { lat: 43.0392, lng: -76.1351 },
  "fordham-university": { lat: 40.861, lng: -73.8857 },
  "university-at-buffalo": { lat: 43.0008, lng: -78.789 },
  "united-states-military-academy": { lat: 41.3914, lng: -73.9566 },
  "stony-brook-university": { lat: 40.9126, lng: -73.1234 },
  // Georgia
  georgia: { lat: 33.948, lng: -83.3773 },
  "emory-university": { lat: 33.7925, lng: -84.324 },
  "georgia-institute-of-technology": { lat: 33.7756, lng: -84.3963 },
  "georgia-state-university": { lat: 33.753, lng: -84.3853 },
  "spelman-college": { lat: 33.7462, lng: -84.4106 },
  "morehouse-college": { lat: 33.7466, lng: -84.415 },
  "mercer-university": { lat: 32.829, lng: -83.649 },
  "savannah-college-of-art-and-design": { lat: 32.0776, lng: -81.092 },
  "augusta-university": { lat: 33.471, lng: -81.989 },
};

export type LocalizedStateCity = GeoPoint & { name: string; blurb: string; image?: string };
export type LocalizedStateLandmark = GeoPoint & { name: string; kind: LandmarkKind };
export type LocalizedStateProfile = {
  state: string;
  vibe: string;
  culture: string;
  fitFor: string;
  climate: string;
  tags: string[];
  cities: LocalizedStateCity[];
  landmarks: LocalizedStateLandmark[];
  image?: string;
  imageAlt?: string;
};

/** 로케일에 맞춰 StateProfile 을 평탄화 (ko -> 한글, 그 외 -> en 폴백). */
export function localizeStateProfile(
  p: StateProfile,
  loc: boolean | Locale,
): LocalizedStateProfile {
  const locale = toLocale(loc);
  return {
    state: p.state,
    vibe: pick(locale, p.vibe),
    culture: pick(locale, p.culture),
    fitFor: pick(locale, p.fitFor),
    climate: pick(locale, p.climate),
    tags: p.tags.map((t) => pick(locale, t)),
    cities: p.cities.map((c) => ({
      lat: c.lat,
      lng: c.lng,
      name: pick(locale, c.name),
      blurb: pick(locale, c.blurb),
      image: c.image,
    })),
    landmarks: p.landmarks.map((l) => ({
      lat: l.lat,
      lng: l.lng,
      name: pick(locale, l.name),
      kind: l.kind,
    })),
    image: p.image,
    imageAlt: p.imageAlt ? pick(locale, p.imageAlt) : undefined,
  };
}
