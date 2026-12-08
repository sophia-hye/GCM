/**
 * 미국 대학 지도 데이터.
 * 미국 주별 인터랙티브 지도(/us-colleges)에서 주를 누르면 확대 + 캠퍼스 사진 + 학교 목록을 렌더링한다.
 * summary는 ko/en만 두고, 나머지 로케일은 en -> ko 순으로 폴백한다. (lib/alumni.ts와 동일한 폴백 방침)
 */

import { toLocale, type Locale } from "@/lib/i18n-pick";
import { EXTRA_SCHOOLS } from "@/lib/us-schools-extra";
import { SCHOOL_COORDS } from "@/lib/us-state-profiles";

export type USSchool = {
  slug: string;
  /** 영문 공식 명칭 */
  name: string;
  /** 한글 명칭 (없으면 name 폴백) */
  nameKo?: string;
  city: string;
  /** 2-letter USPS 주 코드 (대문자). lib/us-map.ts의 id와 매칭 */
  state: string;
  /** 공식 홈페이지 (.edu). 새 창으로 열림 */
  homepage: string;
  /** 위키백과 문서 URL */
  wiki: string;
  /** 간략 소개 (한글). 없으면 영문 폴백 */
  summaryKo?: string;
  /** 간략 소개 (영문, 위키백과 기반) */
  summaryEn: string;
  /** US News 전국대학 순위 (있으면 배지 노출) */
  usNewsRank?: number;
  /** 캠퍼스 사진 (public 기준 경로). 없으면 null */
  photo: string | null;
  /** 사진 출처/저작자/라이선스 표기 */
  photoCredit?: string;
  /** NCAA 디비전 등 테니스 관련 메모 (선택) */
  note?: string;
  /** 이 대학에 진학한 GCM 동문 이름 (있으면 배지 노출) */
  gcmAlumni?: string;
};

export type LocalizedUSSchool = Omit<USSchool, "summaryKo" | "summaryEn" | "nameKo"> & {
  name: string;
  summary: string;
  /** 대표 대학 좌표(lib/us-state-profiles.ts SCHOOL_COORDS). 없으면 undefined */
  lat?: number;
  lng?: number;
};

/** 로케일에 맞춰 USSchool 필드를 평탄화. ko -> 한글, 그 외 -> en 폴백(ko 최종 폴백). */
export function localizeSchool(s: USSchool, loc: boolean | Locale): LocalizedUSSchool {
  const locale = toLocale(loc);
  const name = locale === "ko" ? s.nameKo ?? s.name : s.name;
  const summary =
    locale === "ko" ? s.summaryKo || s.summaryEn : s.summaryEn || s.summaryKo || "";
  const coord = SCHOOL_COORDS[s.slug];
  return {
    slug: s.slug,
    name,
    city: s.city,
    state: s.state,
    homepage: s.homepage,
    wiki: s.wiki,
    summary,
    photo: s.photo,
    photoCredit: s.photoCredit,
    note: s.note,
    gcmAlumni: s.gcmAlumni,
    usNewsRank: s.usNewsRank,
    lat: coord?.lat,
    lng: coord?.lng,
  };
}

/** 주 코드 -> 한글/영문 명칭 (전체 50주 + DC). 지도 호버·라벨용 */
export const US_STATE_NAMES: Record<string, { ko: string; en: string }> = {
  AL: { ko: "앨라배마", en: "Alabama" },
  AK: { ko: "알래스카", en: "Alaska" },
  AZ: { ko: "애리조나", en: "Arizona" },
  AR: { ko: "아칸소", en: "Arkansas" },
  CA: { ko: "캘리포니아", en: "California" },
  CO: { ko: "콜로라도", en: "Colorado" },
  CT: { ko: "코네티컷", en: "Connecticut" },
  DE: { ko: "델라웨어", en: "Delaware" },
  FL: { ko: "플로리다", en: "Florida" },
  GA: { ko: "조지아", en: "Georgia" },
  HI: { ko: "하와이", en: "Hawaii" },
  ID: { ko: "아이다호", en: "Idaho" },
  IL: { ko: "일리노이", en: "Illinois" },
  IN: { ko: "인디애나", en: "Indiana" },
  IA: { ko: "아이오와", en: "Iowa" },
  KS: { ko: "캔자스", en: "Kansas" },
  KY: { ko: "켄터키", en: "Kentucky" },
  LA: { ko: "루이지애나", en: "Louisiana" },
  ME: { ko: "메인", en: "Maine" },
  MD: { ko: "메릴랜드", en: "Maryland" },
  MA: { ko: "매사추세츠", en: "Massachusetts" },
  MI: { ko: "미시간", en: "Michigan" },
  MN: { ko: "미네소타", en: "Minnesota" },
  MS: { ko: "미시시피", en: "Mississippi" },
  MO: { ko: "미주리", en: "Missouri" },
  MT: { ko: "몬태나", en: "Montana" },
  NE: { ko: "네브래스카", en: "Nebraska" },
  NV: { ko: "네바다", en: "Nevada" },
  NH: { ko: "뉴햄프셔", en: "New Hampshire" },
  NJ: { ko: "뉴저지", en: "New Jersey" },
  NM: { ko: "뉴멕시코", en: "New Mexico" },
  NY: { ko: "뉴욕", en: "New York" },
  NC: { ko: "노스캐롤라이나", en: "North Carolina" },
  ND: { ko: "노스다코타", en: "North Dakota" },
  OH: { ko: "오하이오", en: "Ohio" },
  OK: { ko: "오클라호마", en: "Oklahoma" },
  OR: { ko: "오리건", en: "Oregon" },
  PA: { ko: "펜실베이니아", en: "Pennsylvania" },
  RI: { ko: "로드아일랜드", en: "Rhode Island" },
  SC: { ko: "사우스캐롤라이나", en: "South Carolina" },
  SD: { ko: "사우스다코타", en: "South Dakota" },
  TN: { ko: "테네시", en: "Tennessee" },
  TX: { ko: "텍사스", en: "Texas" },
  UT: { ko: "유타", en: "Utah" },
  VT: { ko: "버몬트", en: "Vermont" },
  VA: { ko: "버지니아", en: "Virginia" },
  WA: { ko: "워싱턴", en: "Washington" },
  WV: { ko: "웨스트버지니아", en: "West Virginia" },
  WI: { ko: "위스콘신", en: "Wisconsin" },
  WY: { ko: "와이오밍", en: "Wyoming" },
  DC: { ko: "워싱턴 D.C.", en: "Washington, D.C." },
};

/**
 * 대학 데이터. 홈페이지/위키백과 문서는 검증본, 캠퍼스 사진은 Wikimedia Commons 자유 라이선스본.
 * GCM 동문 진학교(Stanford, UChicago)는 gcmAlumni로 표시.
 * 사진·동문 배지가 있는 '대표' 큐레이션 목록. 나머지 대학은 EXTRA_SCHOOLS에서 합쳐진다.
 */
const CURATED: USSchool[] = [
  {
    slug: "stanford",
    name: "Stanford University",
    nameKo: "스탠퍼드 대학교",
    city: "Stanford, CA",
    state: "CA",
    homepage: "https://www.stanford.edu/",
    wiki: "https://en.wikipedia.org/wiki/Stanford_University",
    summaryKo:
      "1885년 릴런드·제인 스탠퍼드가 설립해 1891년 개교한 캘리포니아의 사립 연구중심 대학입니다. 세계 최상위 대학으로 꾸준히 꼽히며, 미국 대학 테니스에서도 손꼽히는 명문 전통을 보유하고 있습니다.",
    summaryEn:
      "Stanford University is a private research university in Stanford, California, founded in 1885 by Leland and Jane Stanford and opened in 1891. It is consistently ranked among the world's leading universities and has a storied athletics program, including one of the most successful collegiate tennis traditions in the United States.",
    photo: "/img/schools/stanford.webp",
    photoCredit: "사진: Frank Schulenburg · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 대학 테니스 명문",
    gcmAlumni: "명세인",
  },
  {
    slug: "ucla",
    name: "University of California, Los Angeles (UCLA)",
    nameKo: "캘리포니아 대학교 로스앤젤레스 (UCLA)",
    city: "Los Angeles, CA",
    state: "CA",
    homepage: "https://www.ucla.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_California,_Los_Angeles",
    summaryKo:
      "1919년 캘리포니아 대학교 시스템의 일원으로 세워진 로스앤젤레스의 공립 연구중심 대학입니다. 학문과 스포츠 모두에서 높은 평가를 받으며, 아서 애시·지미 코너스 등 챔피언을 배출한 테니스 명문입니다.",
    summaryEn:
      "The University of California, Los Angeles (UCLA) is a public land-grant research university in Los Angeles, California, established in 1919 as part of the University of California system. It is highly regarded academically and athletically, with a celebrated tennis program that produced champions such as Arthur Ashe and Jimmy Connors.",
    photo: "/img/schools/ucla.webp",
    photoCredit: "사진: Beyond My Ken · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 테니스 전통 강호",
  },
  {
    slug: "usc",
    name: "University of Southern California (USC)",
    nameKo: "서던캘리포니아 대학교 (USC)",
    city: "Los Angeles, CA",
    state: "CA",
    homepage: "https://www.usc.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_Southern_California",
    summaryKo:
      "1880년에 설립된, 로스앤젤레스에서 가장 오래된 사립 연구중심 대학입니다. 체육과 영화 프로그램으로 널리 알려져 있으며, 남자 테니스팀은 NCAA 전국 우승을 여러 차례 차지했습니다.",
    summaryEn:
      "The University of Southern California (USC) is a private research university in Los Angeles, California, founded in 1880 as the city's oldest private research university. It is widely known for its athletics and film programs, and its men's tennis team has won numerous NCAA national championships.",
    photo: "/img/schools/usc.webp",
    photoCredit: "사진: Padsquad19 · CC BY-SA 3.0 (Wikimedia Commons)",
    note: "NCAA D1 · 남자 테니스 다수 우승",
  },
  {
    slug: "pepperdine",
    name: "Pepperdine University",
    nameKo: "페퍼다인 대학교",
    city: "Malibu, CA",
    state: "CA",
    homepage: "https://www.pepperdine.edu/",
    wiki: "https://en.wikipedia.org/wiki/Pepperdine_University",
    summaryKo:
      "1937년에 설립된 사립 연구중심 대학으로, 말리부 태평양이 내려다보이는 캠퍼스로 유명합니다. West Coast Conference 소속(웨이브스)이며, 남녀 테니스 모두 전국적으로 강한 평판을 가지고 있습니다.",
    summaryEn:
      "Pepperdine University is a private research university affiliated with the Churches of Christ, founded in 1937 and known for its campus overlooking the Pacific Ocean in Malibu, California. It competes athletically as the Waves in the West Coast Conference, and its men's and women's tennis programs have a strong national reputation.",
    photo: "/img/schools/pepperdine.webp",
    photoCredit: "사진: Ken Lund · CC BY-SA 2.0 (Wikimedia Commons)",
    note: "NCAA D1 · 테니스 강호",
  },
  {
    slug: "uchicago",
    name: "University of Chicago",
    nameKo: "시카고 대학교",
    city: "Chicago, IL",
    state: "IL",
    homepage: "https://www.uchicago.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_Chicago",
    summaryKo:
      "1890년 존 D. 록펠러의 지원으로 설립된 시카고의 사립 연구중심 대학입니다. 엄격한 학풍과 학문적 영향력으로 유명하며, 경제학과 과학 전반에서 다수의 노벨상 수상자와 연을 맺어 왔습니다.",
    summaryEn:
      "The University of Chicago is a private research university in Chicago, Illinois, founded in 1890 with support from John D. Rockefeller. It is renowned for its rigorous academics and scholarly influence, having been associated with a large number of Nobel laureates across economics and the sciences.",
    photo: "/img/schools/uchicago.webp",
    photoCredit: "사진: Alfredo Perez · CC BY 3.0 (Wikimedia Commons)",
    note: "NCAA D3 · 연구 명문",
    gcmAlumni: "김주안",
  },
  {
    slug: "illinois",
    name: "University of Illinois Urbana-Champaign",
    nameKo: "일리노이 대학교 어배너-섐페인",
    city: "Champaign, IL",
    state: "IL",
    homepage: "https://illinois.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_Illinois_Urbana-Champaign",
    summaryKo:
      "1867년 어배너·섐페인에 설립된 공립 연구중심 대학으로, 일리노이 대학교 시스템의 대표 캠퍼스입니다. 공학·컴퓨터과학으로 유명하며, 남자 테니스팀은 2003년 NCAA 디비전 I 전국 우승을 차지했습니다.",
    summaryEn:
      "The University of Illinois Urbana-Champaign is a public land-grant research university founded in 1867 in the twin cities of Champaign and Urbana, Illinois. It is the flagship campus of the University of Illinois System, noted for its engineering and computer science programs, and its men's tennis team won the NCAA Division I national championship in 2003.",
    photo: "/img/schools/illinois.webp",
    photoCredit: "사진: Dayne Topkin · CC0 (Wikimedia Commons)",
    note: "NCAA D1 · 2003 남자 테니스 우승",
  },
  {
    slug: "florida",
    name: "University of Florida",
    nameKo: "플로리다 대학교",
    city: "Gainesville, FL",
    state: "FL",
    homepage: "https://www.ufl.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_Florida",
    summaryKo:
      "1853년에 기원을 두고 1906년 현재 캠퍼스에 자리 잡은 게인즈빌의 공립 연구중심 대학입니다. 탄탄한 학문과 함께 게이터스 체육 프로그램으로 유명하며, 테니스를 비롯한 여러 종목에서 전국 수준으로 경쟁합니다.",
    summaryEn:
      "The University of Florida is a public land-grant research university in Gainesville, Florida, with roots dating to 1853 and established on its current campus in 1906. It is known for its strong academics and its Gators athletics program, which competes at a national level across many sports including tennis.",
    photo: "/img/schools/florida.webp",
    photoCredit: "사진: University of Florida Archives · CC BY-SA 2.0 (Wikimedia Commons)",
    note: "NCAA D1 · 게이터스",
  },
  {
    slug: "georgia",
    name: "University of Georgia",
    nameKo: "조지아 대학교",
    city: "Athens, GA",
    state: "GA",
    homepage: "https://www.uga.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_Georgia",
    summaryKo:
      "1785년에 인가된, 미국에서 가장 오래된 공립 대학 중 하나인 애선스의 공립 연구중심 대학입니다. 조지아 대학교 시스템의 대표 학교로, 사우스이스턴 콘퍼런스에서 조지아 불독스로 활약합니다.",
    summaryEn:
      "The University of Georgia is a public land-grant research university in Athens, Georgia, chartered in 1785 as one of the oldest public universities in the United States. It is the flagship of the University System of Georgia and competes athletically as the Georgia Bulldogs in the Southeastern Conference.",
    photo: "/img/schools/georgia.webp",
    photoCredit: "사진: Michael Rivera · CC BY-SA 3.0 (Wikimedia Commons)",
    note: "NCAA D1 · 불독스",
  },
  {
    slug: "texas",
    name: "University of Texas at Austin",
    nameKo: "텍사스 대학교 오스틴",
    city: "Austin, TX",
    state: "TX",
    homepage: "https://www.utexas.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_Texas_at_Austin",
    summaryKo:
      "1883년에 설립된 텍사스 대학교 시스템의 대표 공립 연구중심 대학으로, 오스틴에 있습니다. 강력한 학문·연구 프로그램과 롱혼스 체육팀으로 유명하며, 남자 테니스팀은 NCAA 전국 우승을 여러 차례 차지했습니다.",
    summaryEn:
      "The University of Texas at Austin is a public research university founded in 1883 and the flagship institution of the University of Texas System, located in Austin, Texas. It is known for its strong academic and research programs and its Longhorns athletic teams, and its men's tennis program has won multiple NCAA national championships.",
    photo: "/img/schools/texas.webp",
    photoCredit: "사진: AdrienWikipedia · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 남자 테니스 다수 우승",
  },
  {
    slug: "baylor",
    name: "Baylor University",
    nameKo: "베일러 대학교",
    city: "Waco, TX",
    state: "TX",
    homepage: "https://www.baylor.edu/",
    wiki: "https://en.wikipedia.org/wiki/Baylor_University",
    summaryKo:
      "1845년에 인가된, 텍사스에서 가장 오래 연속 운영된 사립 침례교 연구중심 대학으로 웨이코에 있습니다. 연구와 Big 12 체육으로 유명하며, 남자 테니스팀은 2004년 NCAA 디비전 I 전국 우승을 차지했습니다.",
    summaryEn:
      "Baylor University is a private Baptist research university chartered in 1845 and located in Waco, Texas, making it the oldest continuously operating university in Texas. It is known for its research and Big 12 athletic programs, and its men's tennis team won the NCAA Division I national championship in 2004.",
    photo: "/img/schools/baylor.webp",
    photoCredit: "사진: Michael Barera · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 2004 남자 테니스 우승",
  },
  {
    slug: "texas-am",
    name: "Texas A&M University",
    nameKo: "텍사스 A&M 대학교",
    city: "College Station, TX",
    state: "TX",
    homepage: "https://www.tamu.edu/",
    wiki: "https://en.wikipedia.org/wiki/Texas_A%26M_University",
    summaryKo:
      "1876년 텍사스 최초의 공립 고등교육기관으로 설립된 칼리지스테이션의 공립 연구중심 대학입니다. 텍사스 A&M 시스템의 대표 학교로, 공학·농학과 사우스이스턴 콘퍼런스의 애기스 체육팀으로 유명합니다.",
    summaryEn:
      "Texas A&M University is a public land-grant research university in College Station, Texas, founded in 1876 as the first public institution of higher education in Texas. It is the flagship of the Texas A&M University System, noted for its engineering and agricultural programs and its Aggies athletic teams in the Southeastern Conference.",
    photo: "/img/schools/texas-am.webp",
    photoCredit: "사진: Kailynn.Nelson · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 애기스",
  },
  {
    slug: "unc",
    name: "University of North Carolina at Chapel Hill",
    nameKo: "노스캐롤라이나 대학교 채플힐",
    city: "Chapel Hill, NC",
    state: "NC",
    homepage: "https://www.unc.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_North_Carolina_at_Chapel_Hill",
    summaryKo:
      "1789년에 인가된, 미국에서 가장 오래된 공립 대학 중 하나인 채플힐의 공립 연구중심 대학입니다. 노스캐롤라이나 대학교 시스템의 대표 학교로, 타힐스 체육 특히 남자 농구로 잘 알려져 있습니다.",
    summaryEn:
      "The University of North Carolina at Chapel Hill is a public research university in Chapel Hill, North Carolina, chartered in 1789 and among the oldest public universities in the United States. It is the flagship of the University of North Carolina system and is well known for its Tar Heels athletic programs, particularly men's basketball.",
    photo: "/img/schools/unc.webp",
    photoCredit: "사진: yeungb · CC BY 3.0 (Wikimedia Commons)",
    note: "NCAA D1 · 타힐스",
  },
  {
    slug: "duke",
    name: "Duke University",
    nameKo: "듀크 대학교",
    city: "Durham, NC",
    state: "NC",
    homepage: "https://www.duke.edu/",
    wiki: "https://en.wikipedia.org/wiki/Duke_University",
    summaryKo:
      "1924년 듀크 가문의 기부로 현재의 형태를 갖춘 더럼의 사립 연구중심 대학입니다. 미국 최상위권 대학으로 꾸준히 꼽히며, 블루 데블스 체육 특히 남자 농구로 유명합니다.",
    summaryEn:
      "Duke University is a private research university in Durham, North Carolina, established in its present form in 1924 through an endowment from the Duke family. It is consistently ranked among the leading universities in the United States and is known for its Blue Devils athletics, especially its men's basketball program.",
    photo: "/img/schools/duke.webp",
    photoCredit: "사진: Sdkb · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 블루 데블스",
  },
  {
    slug: "wake-forest",
    name: "Wake Forest University",
    nameKo: "웨이크 포레스트 대학교",
    city: "Winston-Salem, NC",
    state: "NC",
    homepage: "https://www.wfu.edu/",
    wiki: "https://en.wikipedia.org/wiki/Wake_Forest_University",
    summaryKo:
      "1834년에 설립된, 윈스턴세일럼에 위치한 사립 연구중심 대학입니다. 학부·전문 과정의 높은 평판으로 유명하며, 남자 테니스팀은 2018년 NCAA 디비전 I 전국 우승을 차지했습니다.",
    summaryEn:
      "Wake Forest University is a private research university founded in 1834 and located in Winston-Salem, North Carolina. It is known for its highly regarded undergraduate and professional programs, and its men's tennis team won the NCAA Division I national championship in 2018.",
    photo: "/img/schools/wake-forest.webp",
    photoCredit: "사진: Boltlm17 · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 2018 남자 테니스 우승",
  },
  {
    slug: "ohio-state",
    name: "Ohio State University",
    nameKo: "오하이오 주립대학교",
    city: "Columbus, OH",
    state: "OH",
    homepage: "https://www.osu.edu/",
    wiki: "https://en.wikipedia.org/wiki/Ohio_State_University",
    summaryKo:
      "1870년 콜럼버스에 설립된 공립 연구중심 대학으로, 오하이오 공립대 시스템의 대표 학교입니다. 뛰어난 연구 성과와 Big Ten 체육, 특히 미식축구로 널리 알려져 있습니다.",
    summaryEn:
      "The Ohio State University is a public land-grant research university founded in 1870 in Columbus, Ohio. It is the flagship of Ohio's public university system and is widely recognized for its research output and its Big Ten athletic programs, particularly its football team.",
    photo: "/img/schools/ohio-state.webp",
    photoCredit: "사진: Nheyob · CC BY-SA 3.0 (Wikimedia Commons)",
    note: "NCAA D1 · 버카이즈",
  },
  {
    slug: "michigan",
    name: "University of Michigan",
    nameKo: "미시간 대학교",
    city: "Ann Arbor, MI",
    state: "MI",
    homepage: "https://www.umich.edu/",
    wiki: "https://en.wikipedia.org/wiki/University_of_Michigan",
    summaryKo:
      "1817년에 설립된 앤아버의 공립 연구중심 대학입니다. 미국을 대표하는 연구기관이자 미국대학협회(AAU) 창립 멤버이며, Big Ten 콘퍼런스의 울버린스 체육팀으로도 유명합니다.",
    summaryEn:
      "The University of Michigan is a public research university founded in 1817 and located in Ann Arbor, Michigan. One of the country's leading research institutions and a founding member of the Association of American Universities, it is also known for its Wolverines athletic teams competing in the Big Ten Conference.",
    photo: "/img/schools/michigan.webp",
    photoCredit: "사진: Jha4ceb (Wikivoyage) · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "NCAA D1 · 울버린스",
  },
  {
    slug: "harvard",
    name: "Harvard University",
    nameKo: "하버드 대학교",
    city: "Cambridge, MA",
    state: "MA",
    homepage: "https://www.harvard.edu/",
    wiki: "https://en.wikipedia.org/wiki/Harvard_University",
    summaryKo:
      "1636년에 설립된, 미국에서 가장 오래된 고등교육기관인 케임브리지의 사립 아이비리그 연구중심 대학입니다. 세계에서 가장 권위 있는 대학으로 꾸준히 꼽히며, 아이비리그에서 크림슨으로 활약합니다.",
    summaryEn:
      "Harvard University is a private Ivy League research university in Cambridge, Massachusetts, founded in 1636, making it the oldest institution of higher learning in the United States. It is consistently ranked among the most prestigious universities in the world and competes athletically as the Crimson in the Ivy League.",
    photo: "/img/schools/harvard.webp",
    photoCredit: "사진: Francesca.hyanna19 · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "아이비리그",
  },
  {
    slug: "princeton",
    name: "Princeton University",
    nameKo: "프린스턴 대학교",
    city: "Princeton, NJ",
    state: "NJ",
    homepage: "https://www.princeton.edu/",
    wiki: "https://en.wikipedia.org/wiki/Princeton_University",
    summaryKo:
      "1746년 뉴저지 칼리지로 설립된 프린스턴의 사립 아이비리그 연구중심 대학입니다. 미국 최상위권 대학으로 꾸준히 꼽히며, 아이비리그에서 타이거스로 활약합니다.",
    summaryEn:
      "Princeton University is a private Ivy League research university in Princeton, New Jersey, founded in 1746 as the College of New Jersey. It is consistently ranked among the top universities in the United States and competes athletically as the Tigers in the Ivy League.",
    photo: "/img/schools/princeton.webp",
    photoCredit: "사진: Smallbones · CC0 (Wikimedia Commons)",
    note: "아이비리그",
  },
  {
    slug: "columbia",
    name: "Columbia University",
    nameKo: "컬럼비아 대학교",
    city: "New York, NY",
    state: "NY",
    homepage: "https://www.columbia.edu/",
    wiki: "https://en.wikipedia.org/wiki/Columbia_University",
    summaryKo:
      "1754년 킹스 칼리지로 세워진, 뉴욕주에서 가장 오래된 고등교육기관인 뉴욕시의 사립 아이비리그 연구중심 대학입니다. 선도적인 연구 대학으로, 아이비리그에서 라이온스로 활약합니다.",
    summaryEn:
      "Columbia University is a private Ivy League research university in New York City, established in 1754 as King's College, making it the oldest institution of higher education in New York. It is a leading research university and competes athletically as the Lions in the Ivy League.",
    photo: "/img/schools/columbia.webp",
    photoCredit: "사진: King of Hearts · CC BY-SA 4.0 (Wikimedia Commons)",
    note: "아이비리그",
  },
];

const normName = (n: string) =>
  n
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]/g, "")
    .trim();

/**
 * 전체 대학 목록 = 큐레이션(사진·동문) + 추가(Top100·주별). 슬러그 또는 정규화된 이름이
 * 겹치면 큐레이션본을 우선한다(사진·한글·동문 정보 보존).
 */
export const US_SCHOOLS: USSchool[] = (() => {
  const seenSlug = new Set(CURATED.map((s) => s.slug));
  const seenName = new Set(CURATED.map((s) => normName(s.name)));
  const merged = [...CURATED];
  for (const s of EXTRA_SCHOOLS) {
    if (seenSlug.has(s.slug) || seenName.has(normName(s.name))) continue;
    seenSlug.add(s.slug);
    seenName.add(normName(s.name));
    merged.push(s);
  }
  return merged;
})();

/** 학교가 하나 이상 있는 주 코드 집합 (지도에서 활성 표시) */
export function statesWithSchools(): Set<string> {
  return new Set(US_SCHOOLS.map((s) => s.state));
}

/** 특정 주의 학교 목록 */
export function schoolsInState(state: string): USSchool[] {
  return US_SCHOOLS.filter((s) => s.state === state);
}
