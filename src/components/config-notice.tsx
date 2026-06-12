/**
 * Supabase 환경변수가 아직 placeholder일 때 보여주는 안내 배너.
 */
export function ConfigNotice() {
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
      <p className="font-medium">Supabase 연결이 아직 설정되지 않았어요.</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5">
        <li>
          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            supabase.com/dashboard
          </a>{" "}
          에서 프로젝트를 만드세요.
        </li>
        <li>
          <code className="rounded bg-black/5 px-1 dark:bg-white/10">
            supabase/schema.sql
          </code>{" "}
          의 SQL을 SQL Editor에 붙여넣어 실행하세요.
        </li>
        <li>
          Project Settings &gt; API의 URL과 anon key를{" "}
          <code className="rounded bg-black/5 px-1 dark:bg-white/10">
            .env.local
          </code>{" "}
          에 넣고 개발 서버를 재시작하세요.
        </li>
      </ol>
    </div>
  );
}
