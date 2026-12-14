import { SITE_URL } from "@/lib/site-url";

/**
 * /llms.txt — 답변 엔진(AEO)용 사이트 요약 + 큐레이션 링크 인덱스.
 * llmstxt.org 관례(H1 제목 → 요약 blockquote → 섹션별 링크)를 따른다.
 * 정적 생성(요청 시 DB/런타임 접근 없음).
 */
export const dynamic = "force-static";

type Link = { title: string; path: string; note: string };

const CORE: Link[] = [
  { title: "홈", path: "/", note: "GCM 테니스 아카데미 개요 — 엘리트 육성·유학·진학" },
  { title: "설립 배경", path: "/about", note: "아카데미 철학과 설립 스토리, 전용 코트장 시설" },
  { title: "대표 메시지", path: "/director-message", note: "오성국 대표(前 주니어 국가대표 코치)의 방향성" },
  { title: "코치진", path: "/coaches", note: "코치 프로필과 지도 철학" },
  { title: "GCM 스토리", path: "/gcm-story", note: "아카데미의 성장 과정" },
];

const PROGRAMS: Link[] = [
  { title: "키즈 클래스", path: "/kids", note: "유소년 테니스 입문·기초" },
  { title: "엘리트 프로그램", path: "/elite-program", note: "기술·피지컬·멘탈 통합 구조화 훈련" },
  { title: "성인 전술반", path: "/amateur", note: "현역 플레잉 코치 고강도 전술 트레이닝" },
  { title: "왜 주니어 테니스인가", path: "/why-junior-tennis", note: "조기 테니스 교육의 근거" },
  { title: "멤버십", path: "/membership", note: "등록·멤버십 안내" },
];

const PATHWAY: Link[] = [
  { title: "진학 컨설팅", path: "/consulting", note: "미국 대학(NCAA) 진학·장학 컨설팅과 FAQ" },
  { title: "미국 대학 지도", path: "/us-colleges", note: "주별 대학 테니스 진학 정보" },
  { title: "장학", path: "/scholarship", note: "장학·학자금 지원 전략" },
  { title: "글로벌 커리어 로드맵", path: "/global-career-track", note: "프로·대학 진로 로드맵" },
  { title: "학업 준비", path: "/academic-prep", note: "진학 학업 관리와 타임라인" },
  { title: "영어 커뮤니케이션", path: "/english-communication", note: "국제 무대 소통 역량" },
];

const PROOF: Link[] = [
  { title: "선수", path: "/players", note: "소속·배출 선수와 성장 기록" },
  { title: "동문", path: "/alumni", note: "진학·프로 진출 동문" },
  { title: "후기", path: "/testimonial", note: "학부모·선수 후기" },
  { title: "인사이트", path: "/insights", note: "테니스 육성·진학 관련 글" },
  { title: "대회·행사", path: "/events", note: "대회 결과와 아카데미 소식" },
  { title: "갤러리", path: "/gallery", note: "훈련·시설 사진" },
];

const CONTACT: Link[] = [
  { title: "문의", path: "/contact", note: "상담 문의와 연락 방법" },
];

function section(title: string, links: Link[]): string {
  const lines = links.map((l) => `- [${l.title}](${SITE_URL}${l.path === "/" ? "" : l.path}): ${l.note}`);
  return `## ${title}\n\n${lines.join("\n")}`;
}

export async function GET(): Promise<Response> {
  const body = [
    "# GCM 테니스 아카데미 (GCM Tennis Academy)",
    "",
    "> 오성국 대표(前 주니어 국가대표 코치)가 이끄는 한국의 엘리트 테니스 아카데미. " +
      "기술·피지컬·멘탈을 통합한 구조화 훈련과 UTR 성장 로드맵, ATP·WTA 프로 진출 및 " +
      "미국 대학(NCAA) 진학·장학 컨설팅을 제공한다. 기본 언어는 한국어이며 영어 등 7개 언어를 지원한다.",
    "",
    "주요 주제: 테니스 선수 육성, 엘리트 주니어 테니스, 테니스 유학, NCAA 대학 테니스 진학, UTR 레이팅 성장.",
    "",
    section("아카데미", CORE),
    "",
    section("프로그램", PROGRAMS),
    "",
    section("유학·진학", PATHWAY),
    "",
    section("실적·콘텐츠", PROOF),
    "",
    section("문의", CONTACT),
    "",
    "## 더 보기",
    "",
    `- [사이트맵](${SITE_URL}/sitemap.xml): 전체 공개 페이지(7개 언어 포함)`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
