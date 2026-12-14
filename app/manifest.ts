import type { MetadataRoute } from "next";

/**
 * 웹 앱 매니페스트(PWA/브라우저 메타). 루트 app/ 에 두면 /manifest.webmanifest 로 제공된다.
 * 색상은 globals.css 의 라이트 테마(크림 배경 + 코트 테라코타)와 맞춘다.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GCM 테니스 아카데미",
    short_name: "GCM",
    description:
      "엘리트 테니스 아카데미 · 테니스 유학 · 미국 대학(NCAA) 진학·장학 컨설팅",
    start_url: "/",
    display: "standalone",
    background_color: "#eae5d8",
    theme_color: "#c2492b",
    lang: "ko",
    dir: "ltr",
    categories: ["education", "sports"],
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
