import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  NAVER_CLIENT_ID,
  NAVER_CLIENT_SECRET,
  isNaverConfigured,
  isAdminConfigured,
} from "@/lib/supabase/env";

/**
 * 네이버 OAuth 콜백.
 * code → 토큰 → 프로필(email) 확인 후, service_role 로 Supabase 사용자 생성/조회하고
 * 매직링크 OTP 로 세션을 발급(쿠키 설정)한다.
 */
export async function GET(request: NextRequest) {
  const { origin, searchParams } = request.nextUrl;

  // 모바일(앱) 플로우 여부 — start 라우트가 심은 쿠키(검증된 앱 스킴 딥링크).
  const mobileRedirect = request.cookies.get("naver_oauth_mobile")?.value;

  const fail = (code: string) => {
    // 모바일이면 에러도 앱 딥링크로 돌려줘, 앱이 브라우저에 갇히지 않게 한다.
    if (mobileRedirect) {
      const deepLink = new URL(mobileRedirect);
      deepLink.searchParams.set("error", code);
      const res = new NextResponse(null, {
        status: 302,
        headers: { Location: deepLink.toString() },
      });
      res.cookies.delete("naver_oauth_state");
      res.cookies.delete("naver_oauth_mobile");
      return res;
    }
    return NextResponse.redirect(`${origin}/login?error=${code}`);
  };

  if (!isNaverConfigured() || !isAdminConfigured()) {
    return fail("naver_not_configured");
  }

  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const cookieState = request.cookies.get("naver_oauth_state")?.value;
  if (!code || !state || !cookieState || state !== cookieState) {
    return fail("naver_state");
  }

  // 1) 토큰 교환
  const tokenUrl = new URL("https://nid.naver.com/oauth2.0/token");
  tokenUrl.searchParams.set("grant_type", "authorization_code");
  tokenUrl.searchParams.set("client_id", NAVER_CLIENT_ID);
  tokenUrl.searchParams.set("client_secret", NAVER_CLIENT_SECRET);
  tokenUrl.searchParams.set("code", code);
  tokenUrl.searchParams.set("state", state);

  const tokenRes = await fetch(tokenUrl.toString());
  const tokenJson = await tokenRes.json();
  const accessToken = tokenJson?.access_token as string | undefined;
  if (!accessToken) return fail("naver_token");

  // 2) 프로필 조회
  const meRes = await fetch("https://openapi.naver.com/v1/nid/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const meJson = await meRes.json();
  const profile = meJson?.response;
  const email: string | undefined = profile?.email;
  const name: string = profile?.name ?? profile?.nickname ?? "";
  if (!email) return fail("naver_no_email");

  // 3) Supabase 사용자 보장(없으면 생성)
  const admin = createAdminClient();
  const created = await admin.auth.admin.createUser({
    email,
    email_confirm: true,
    user_metadata: { name, email, role: "student", source: "gcm", provider: "naver" },
  });
  // 이미 존재하는 사용자면 createUser 가 에러를 반환하지만 이후 단계에서 정상 처리된다.
  if (created.error && !/already/i.test(created.error.message)) {
    return fail("naver_user");
  }

  // 4) 매직링크 OTP 발급
  const { data: linkData, error: linkErr } = await admin.auth.admin.generateLink({
    type: "magiclink",
    email,
  });
  const otp = linkData?.properties?.email_otp;
  if (linkErr || !otp) return fail("naver_session");

  // 4-m) 모바일(앱) 플로우: 웹 쿠키 세션 대신 앱 딥링크로 email+otp 를 돌려준다.
  //      앱이 스스로 verifyOtp 로 자기 세션(SecureStore)을 만든다.
  //      (비밀키/service_role 은 서버에만 머물고, otp 는 1회용·단기 유효.)
  if (mobileRedirect) {
    const deepLink = new URL(mobileRedirect);
    deepLink.searchParams.set("email", email);
    deepLink.searchParams.set("otp", otp);
    // 커스텀 스킴은 NextResponse.redirect 의 URL 검증을 피하려 수동 302 로 보낸다.
    const res = new NextResponse(null, {
      status: 302,
      headers: { Location: deepLink.toString() },
    });
    res.cookies.delete("naver_oauth_state");
    res.cookies.delete("naver_oauth_mobile");
    return res;
  }

  // 5) 웹 플로우: 서버에서 OTP 검증해 쿠키 세션 발급
  const supabase = await createClient();
  const { error: verifyErr } = await supabase.auth.verifyOtp({
    email,
    token: otp,
    type: "email",
  });
  if (verifyErr) return fail("naver_session");

  // 소셜 가입자는 전화번호/구분 정보가 없으므로 온보딩으로 유도
  const {
    data: { user: sessionUser },
  } = await supabase.auth.getUser();
  let dest = `${origin}/`;
  if (sessionUser) {
    const { data: profile } = await supabase
      .from("gcm_profiles")
      .select("phone")
      .eq("id", sessionUser.id)
      .maybeSingle();
    if (!profile?.phone) dest = `${origin}/onboarding`;
  }

  const res = NextResponse.redirect(dest);
  res.cookies.delete("naver_oauth_state");
  return res;
}
