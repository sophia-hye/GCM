import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  experimental: {
    // 이미지 업로드(팝업·갤러리)는 Server Action 으로 전송된다. 기본 1MB 제한을 상향.
    // (Vercel 서버리스 함수 본문 한도 ~4.5MB 이내로 설정)
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  async redirects() {
    return [
      // 후기 게시판: /voices → /testimonial 로 영구 이동
      { source: "/voices", destination: "/testimonial", permanent: true },
      { source: "/voices/:path*", destination: "/testimonial/:path*", permanent: true },
      // 축제: 과거 Seoulite / 한남 GCM Festival URL → GCM Festival at Hannam 로 영구 이동
      { source: "/events/seoulite", destination: "/events/gcm-festival-at-hannam", permanent: true },
      { source: "/events/seoulite/:slug", destination: "/events/gcm-festival-at-hannam/:slug", permanent: true },
      { source: "/events/hannam-festival", destination: "/events/gcm-festival-at-hannam", permanent: true },
      {
        source: "/events/hannam-festival/:slug",
        destination: "/events/gcm-festival-at-hannam/:slug",
        permanent: true,
      },
      // 동계 윈터 캠프 → 윈터 트레이닝 URL 변경(이미 배포된 구 URL 보존)
      {
        source: "/elite-program/winter-camp",
        destination: "/elite-program/winter-training",
        permanent: true,
      },
      // Recreational → Amateur로 URL 변경(메뉴명 일치, 구 URL SEO 보존)
      { source: "/recreational", destination: "/amateur", permanent: true },
      // 아마추어 페이지 폐지 → Amateur(키즈·성인 취미 허브)로 통합(구 URL 보존)
      { source: "/amateurs", destination: "/amateur", permanent: true },
      // Why Tennis 페이지 폐지 → 콘텐츠가 Amateur 하단으로 이동(구 URL 보존)
      { source: "/why-tennis", destination: "/amateur", permanent: true },
      // Kids Curriculum 페이지 폐지 → Kids 페이지로 통합(구 URL 보존, 커리큘럼 섹션 앵커로)
      { source: "/kids-curriculum", destination: "/kids#curriculum", permanent: true },
      // 트레이닝 시스템 페이지 폐지 → 엘리트 프로그램으로 통합(커리큘럼·Total Care·진로 트랙 이전)
      { source: "/training", destination: "/elite-program", permanent: true },
    ];
  },
};

export default nextConfig;
