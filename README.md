# myblog

Next.js(App Router) + Supabase 기반 개인 블로그. 글 작성·조회·수정·삭제(CRUD) 기능을 제공합니다.

> 로그인/인증은 두지 않습니다. 누구나 글을 작성·수정·삭제할 수 있는 공개 블로그입니다.

## 기술 스택

- **Next.js 16** (App Router, Server Actions)
- **React 19** / **TypeScript**
- **Tailwind CSS 4**
- **Supabase** (Postgres)

## 시작하기

### 1. Supabase 프로젝트 만들기

1. [supabase.com/dashboard](https://supabase.com/dashboard) 에서 새 프로젝트를 생성합니다.
2. **SQL Editor** 에서 [`supabase/schema.sql`](./supabase/schema.sql) 의 내용을 붙여넣고 실행합니다.
   (posts 테이블, 인덱스, updated_at 트리거, RLS 정책, 샘플 글이 만들어집니다.)

### 2. 환경변수 설정

`.env.local` 파일을 열고 Supabase **Project Settings → API** 의 값으로 채웁니다.

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```

### 3. 실행

```bash
npm install      # 최초 1회
npm run dev      # 개발 서버 → http://localhost:3000
```

환경변수가 placeholder인 동안에는 화면에 설정 안내 배너가 표시됩니다.
실제 키를 입력하고 서버를 재시작하면 글 목록이 보입니다.

## 주요 경로

| 경로 | 설명 |
| --- | --- |
| `/` | 글 목록 |
| `/posts/new` | 새 글 작성 |
| `/posts/[slug]` | 글 보기 (수정/삭제 버튼 포함) |
| `/posts/[slug]/edit` | 글 수정 |

## 프로젝트 구조

```
src/
  app/
    page.tsx                 # 글 목록
    posts/
      actions.ts             # 서버 액션: createPost / updatePost / deletePost
      new/page.tsx           # 작성 페이지
      [slug]/page.tsx        # 보기 페이지
      [slug]/edit/page.tsx   # 수정 페이지
  components/
    post-form.tsx            # 작성/수정 공용 폼
    delete-button.tsx        # 삭제(확인 후 실행)
    config-notice.tsx        # Supabase 미설정 안내
  lib/
    supabase/client.ts       # 브라우저 클라이언트
    supabase/server.ts       # 서버 클라이언트
    types.ts                 # Post 타입
    utils.ts                 # slugify / 날짜 포맷 등
supabase/
  schema.sql                 # DB 스키마 + RLS
```

## 참고

- 로그인/인증은 두지 않습니다. `schema.sql` 의 공개 CRUD RLS 정책은 의도된 설정입니다.
  단, 공개 배포 시 **누구나 글을 수정·삭제할 수 있다는 점**에 유의하세요.
- 글 내용은 **Markdown**으로 작성하며, 보기 페이지에서 `react-markdown` + `remark-gfm`
  (표·체크박스 등 GitHub 문법)로 렌더링됩니다. 스타일은 Tailwind Typography(`prose`)를 사용합니다.
