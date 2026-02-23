import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";

/**
 * OAuth 콜백 핸들러
 * Google OAuth 인증 후 리다이렉트되는 엔드포인트
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/protected";

  if (code) {
    const supabase = await createClient();

    // OAuth code를 세션으로 교환
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // 인증 성공 시 지정된 경로로 리다이렉트
      redirect(next);
    } else {
      // 인증 실패 시 에러 페이지로 리다이렉트
      redirect(`/auth/error?error=${error.message}`);
    }
  }

  // code 파라미터가 없는 경우 에러 페이지로 리다이렉트
  redirect("/auth/error?error=No authorization code provided");
}
