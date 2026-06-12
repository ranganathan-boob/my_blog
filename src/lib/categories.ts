/**
 * 블로그 분야(카테고리) 정의.
 * 폼의 추천 목록과 필터 바의 정렬 순서로 쓰입니다.
 * DB에는 자유 문자열로 저장되므로, 여기 없는 분야도 동작합니다
 * (그 경우 목록 맨 뒤에 가나다순으로 붙습니다).
 */
export const KNOWN_CATEGORIES = [
  "AI",
  "경제",
  "국제",
  "사회",
  "과학",
  "의학",
  "환경",
  "스포츠",
  "일상",
] as const;

/** 정의된 순서 우선, 그 외에는 가나다순으로 정렬 */
export function sortCategories(cats: string[]): string[] {
  const order = (c: string) => {
    const i = (KNOWN_CATEGORIES as readonly string[]).indexOf(c);
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };
  return [...cats].sort(
    (a, b) => order(a) - order(b) || a.localeCompare(b, "ko"),
  );
}
