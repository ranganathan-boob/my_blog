-- ============================================================
--  myblog — 데이터베이스 스키마
--  Supabase 대시보드 > SQL Editor 에 붙여넣고 실행하세요.
-- ============================================================

-- 게시글 테이블
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  excerpt     text,
  content     text not null default '',
  category    text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 목록 정렬을 위한 인덱스
create index if not exists posts_created_at_idx on public.posts (created_at desc);

-- 분야별 필터링을 위한 인덱스
create index if not exists posts_category_idx on public.posts (category);

-- updated_at 자동 갱신 트리거
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row
  execute function public.set_updated_at();

-- ============================================================
--  Row Level Security (RLS)
-- ============================================================
alter table public.posts enable row level security;

-- (이전 버전에서 만든 published 전용 읽기 정책이 있으면 정리합니다.)
drop policy if exists "공개 글 읽기" on public.posts;

-- 이 블로그는 로그인/인증을 두지 않습니다. 누구나 글을 읽고
-- 작성/수정/삭제할 수 있도록 공개 정책을 둡니다(의도된 설정).
-- ⚠️ 공개 배포 시 누구나 글을 수정·삭제할 수 있다는 점에 유의하세요.
drop policy if exists "공개 전체 읽기" on public.posts;
create policy "공개 전체 읽기"
  on public.posts for select
  using (true);

drop policy if exists "공개 작성 허용" on public.posts;
create policy "공개 작성 허용"
  on public.posts for insert
  with check (true);

drop policy if exists "공개 수정 허용" on public.posts;
create policy "공개 수정 허용"
  on public.posts for update
  using (true)
  with check (true);

drop policy if exists "공개 삭제 허용" on public.posts;
create policy "공개 삭제 허용"
  on public.posts for delete
  using (true);

-- ============================================================
--  샘플 데이터 (선택) — 원치 않으면 지우세요.
-- ============================================================
insert into public.posts (slug, title, excerpt, content, category)
values (
  'hello-world',
  '첫 번째 글: 블로그를 시작하며',
  'Next.js와 Supabase로 만든 개인 블로그의 첫 글입니다.',
  E'# 안녕하세요\n\n이 블로그는 **Next.js**와 **Supabase**로 만들어졌습니다.\n\n글을 자유롭게 작성, 수정, 삭제할 수 있습니다.',
  '일상'
)
on conflict (slug) do nothing;
