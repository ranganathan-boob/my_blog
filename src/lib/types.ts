/** 게시글 데이터 모델 (DB의 public.posts 테이블과 1:1 대응) */
export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  category: string | null;
  created_at: string;
  updated_at: string;
};

/** 작성/수정 폼에서 다루는 입력 값 */
export type PostInput = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
};
