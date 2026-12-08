import { NextResponse, type NextRequest } from "next/server";
import { NAVER_CLIENT_ID, isNaverConfigured } from "@/lib/supabase/env";

/** 네이버 로그인 시작 — 네이버 인가 페이지로 리다이렉트(state 쿠키로 CSRF 방지)
 *
 * 모바일(앱)에서 호출 시 `?mobile=1&redirect=<app-scheme>` 을 붙이면,
 * 콜백이 웹 쿠키 세션 대신 앱 딥링크로 로그인 OTP 를 돌려준다.
 * (redirect 는 반드시 커스텀 앱 스킴이어야 하며, http/https 오픈 리다이렉트는 거부한다.)
 */
export async function GET(request: NextRequest) {
  const { origin } = request.nextUrl;

  if (!isNaverConfigured()) {
    return NextResponse.redirect(`${origin}/login?error=naver_not_configured`);
  }

  const state = crypto.randomUUID();
  const redirectUri = `${origin}/auth/naver/callback`;

  const authUrl = new URL("https://nid.naver.com/oauth2.0/authorize");
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("client_id", NAVER_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("state", state);

  const res = NextResponse.redirect(authUrl.toString());
  res.cookies.set("naver_oauth_state", state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });

  // 모바일 앱 플로우: 앱이 넘긴 딥링크 목적지를 쿠키에 저장(콜백에서 사용).
  const mobileRedirect = isAppSchemeRedirect(request.nextUrl.searchParams);
  if (mobileRedirect) {
    res.cookies.set("naver_oauth_mobile", mobileRedirect, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 600,
      path: "/",
    });
  }

  return res;
}

/**
 * mobile=1 이고 redirect 가 "우리 앱 스킴"일 때만 그 값을 돌려준다.
 * OTP 유출/오픈 리다이렉트를 막으려 스킴을 명시 허용목록으로 제한한다.
 *   - gcmmobile: 정식/ dev build 앱 스킴
 *   - exp:       Expo Go 개발용 스킴
 */
const ALLOWED_APP_SCHEMES = new Set(["gcmmobile:", "exp:"]);

function isAppSchemeRedirect(params: URLSearchParams): string | null {
  if (params.get("mobile") !== "1") return null;
  const redirect = params.get("redirect");
  if (!redirect) return null;
  try {
    const scheme = new URL(redirect).protocol; // 예: "gcmmobile:"
    return ALLOWED_APP_SCHEMES.has(scheme) ? redirect : null;
  } catch {
    return null;
  }
}
