import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

/**
 * 서버(서버 컴포넌트 / 서버 액션 / 라우트 핸들러)에서 사용하는
 * Supabase 클라이언트. 쿠키를 통해 세션을 읽고 씁니다.
 * (세션은 로그인 기능을 추가하는 2단계에서 실제로 활용됩니다.)
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // 서버 컴포넌트에서 호출되면 set 이 무시될 수 있습니다.
            // 미들웨어에서 세션을 갱신하면 되므로 안전하게 무시합니다.
          }
        },
      },
    },
  );
}
