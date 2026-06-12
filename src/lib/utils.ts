/**
 * 제목으로부터 URL 슬러그를 생성합니다.
 * 영문/숫자/한글을 유지하고 공백·특수문자는 하이픈으로 바꿉니다.
 * 한글만으로 된 제목도 그대로 슬러그가 됩니다(URL 인코딩되어 동작).
 */
export function slugify(title: string): string {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-") // 공백/언더스코어 → 하이픈
    .replace(/[^a-z0-9가-힣-]/g, "") // 허용 문자 외 제거
    .replace(/-+/g, "-") // 연속 하이픈 정리
    .replace(/^-|-$/g, ""); // 양끝 하이픈 제거

  return base || "post";
}

/** 환경변수가 placeholder가 아닌 실제 값으로 채워졌는지 확인 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      key &&
      !url.includes("YOUR-PROJECT") &&
      !key.includes("YOUR-ANON-KEY"),
  );
}

/** 날짜 문자열을 'YYYY년 M월 D일' 형태로 표시 */
export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
