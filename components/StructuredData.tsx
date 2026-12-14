import { SITE_URL } from "@/lib/site-url";
import { site, instagramAccounts } from "@/lib/site-data";
import { LOCALES } from "@/lib/i18n-pick";

/**
 * 검색엔진·답변엔진(AEO)용 구조화 데이터(JSON-LD).
 * @graph 로 Organization(교육+스포츠 시설) 과 WebSite 를 함께 선언하고 @id 로 연결한다.
 * 주소(site.address)는 아직 확정 전이라 스키마에서 제외한다.
 */
export function StructuredData() {
  const telephone = `+82-${site.phone.replace(/^0/, "")}`;
  const foundingDate = site.foundedDate.replace(/\./g, "-");
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;

  const organization = {
    "@type": ["EducationalOrganization", "SportsActivityLocation"],
    "@id": orgId,
    name: "GCM 테니스 아카데미",
    alternateName: ["GCM Tennis Academy", "GCM Academy", "지씨엠 테니스 아카데미"],
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/icon.png`,
    slogan: "엘리트 선수 육성 · 테니스 유학 · NCAA 진학",
    description:
      "오성국 대표(前 주니어 국가대표 코치)가 이끄는 엘리트 테니스 아카데미. 기술·피지컬·멘탈을 통합한 구조화 훈련과 UTR 성장 로드맵, ATP·WTA 프로 진출 및 미국 대학(NCAA) 진학·장학 컨설팅을 함께합니다.",
    email: site.email,
    telephone,
    foundingDate,
    sport: "Tennis",
    knowsLanguage: [...LOCALES],
    knowsAbout: [
      "테니스 선수 육성",
      "엘리트 주니어 테니스",
      "테니스 유학",
      "NCAA 대학 테니스 진학",
      "UTR 레이팅 성장",
      "ATP·WTA 프로 진출",
      "Tennis player development",
      "College tennis recruiting",
      "Tennis study abroad",
    ],
    areaServed: ["KR", "US"],
    founder: {
      "@type": "Person",
      name: "오성국",
      alternateName: "Oh Seong-gook",
      jobTitle: "Executive Director",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.email,
      telephone,
      availableLanguage: ["Korean", "English"],
    },
    sameAs: instagramAccounts.map((ig) => ig.url),
  };

  const website = {
    "@type": "WebSite",
    "@id": siteId,
    url: SITE_URL,
    name: "GCM 테니스 아카데미",
    alternateName: "GCM Tennis Academy",
    description:
      "GCM 테니스 아카데미 공식 사이트 — 엘리트 선수 육성, 테니스 유학, 미국 대학(NCAA) 진학·장학 컨설팅.",
    inLanguage: [...LOCALES],
    publisher: { "@id": orgId },
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
