import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAdminConfigured } from "@/lib/supabase/env";
import { findWorkbook, WORKBOOK_BUCKET } from "@/lib/workbook";

/**
 * 승인된 회원만 워크북을 내려받는 게이트.
 * 로그인 + 해당 워크북 'approved' 요청 보유를 서버에서 확인한 뒤,
 * 비공개 버킷의 단기(60초) 서명 URL 로 리다이렉트한다.
 */
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug") ?? "";
  const wb = findWorkbook(slug);
  if (!wb) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.redirect(new URL("/login?next=/dashboard", req.url));
  }

  const { data: reqRow } = await supabase
    .from("gcm_workbook_requests")
    .select("status")
    .eq("user_id", user.id)
    .eq("workbook_slug", slug)
    .maybeSingle();

  if (reqRow?.status !== "approved") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  const admin = createAdminClient();
  const { data, error } = await admin.storage
    .from(WORKBOOK_BUCKET)
    .createSignedUrl(wb.file, 60, { download: true });

  if (error || !data?.signedUrl) {
    return NextResponse.json({ error: "unavailable" }, { status: 500 });
  }
  return NextResponse.redirect(data.signedUrl);
}
