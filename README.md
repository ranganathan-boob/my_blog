# myblog

**Next.js + Supabase로 만든 개인 블로그.** 마크다운으로 글을 쓰고, 분야(카테고리)별로 분류해 볼 수 있는 가벼운 블로그입니다.

- 📝 글 **작성 · 조회 · 수정 · 삭제 (CRUD)**
- 🏷️ **분야(카테고리)** 분류 및 분야별 필터링
- ✍️ **마크다운** 작성 + 렌더링 (표·체크박스 등 GitHub 문법 지원)
- ⚡ **서버 컴포넌트 + 서버 액션** 기반의 빠른 렌더링

> ⚠️ **이 블로그에는 로그인/인증이 없습니다.** 누구나 글을 작성·수정·삭제할 수 있는 공개 블로그입니다. 외부에 배포할 때는 [보안 주의사항](#보안-주의사항)을 꼭 확인하세요.

---

## 목차

- [기술 스택](#기술-스택)
- [빠른 시작](#빠른-시작)
- [사용 방법](#사용-방법)
- [페이지 / 경로](#페이지--경로)
- [프로젝트 구조](#프로젝트-구조)
- [데이터베이스](#데이터베이스)
- [시드 스크립트](#시드-스크립트로-글-한꺼번에-넣기)
- [npm 스크립트](#npm-스크립트)
- [배포](#배포)
- [보안 주의사항](#보안-주의사항)
- [자주 묻는 문제](#자주-묻는-문제-troubleshooting)

---

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| 프레임워크 | **Next.js 16** (App Router, Server Actions) |
| 언어 | **TypeScript 5** |
| UI | **React 19**, **Tailwind CSS 4**, **@tailwindcss/typography** |
| 데이터베이스 | **Supabase** (PostgreSQL) |
| Supabase 연동 | `@supabase/supabase-js`, `@supabase/ssr` |
| 마크다운 | `react-markdown`, `remark-gfm` |

---

## 빠른 시작

### 사전 준비

- **Node.js 18 이상** (권장: LTS) — [nodejs.org](https://nodejs.org)
- **Supabase 계정** (무료) — [supabase.com](https://supabase.com)

### 1. 저장소 클론 & 의존성 설치

```bash
git clone https://github.com/ranganathan-boob/my_blog.git
cd my_blog
npm install
```

### 2. Supabase 프로젝트 만들기

1. [supabase.com/dashboard](https://supabase.com/dashboard) → **New project** 로 프로젝트를 생성합니다. (Region은 `Northeast Asia (Seoul)` 권장)
2. 프로비저닝이 끝나면 왼쪽 메뉴 **SQL Editor → New query** 를 엽니다.
3. [`supabase/schema.sql`](./supabase/schema.sql) 의 내용을 **전체 복사**해 붙여넣고 **Run** 합니다.
   → `posts` 테이블, 인덱스, `updated_at` 자동 갱신 트리거, RLS 정책, 샘플 글이 만들어집니다.

### 3. 환경변수 설정

`.env.example` 을 복사해 `.env.local` 을 만듭니다.

```bash
cp .env.example .env.local   # Windows PowerShell: Copy-Item .env.example .env.local
```

Supabase 대시보드 **Project Settings → API** 의 값을 채웁니다.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

> `anon` / `publishable` 키는 브라우저에 노출되는 **공개 키**라 그대로 사용해도 됩니다.
> **`service_role` 키는 절대 사용하지 마세요.** (`.env.local` 은 git에 커밋되지 않습니다.)

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 **http://localhost:3000** 접속.

> 환경변수가 아직 placeholder이면 화면에 **설정 안내 배너**가 표시됩니다. 실제 키를 입력하고 서버를 재시작하면 글 목록이 나타납니다.

---

## 사용 방법

### 글 작성

1. 우측 상단 **글쓰기** 버튼 → `/posts/new`
2. 입력 항목:
   - **제목** (필수) — 제목으로부터 URL 슬러그가 자동 생성됩니다 (한글 지원, 중복 시 자동으로 접미사 부여)
   - **분야** (선택) — 입력칸을 클릭하면 기존 분야 목록이 추천됩니다. 새 분야를 직접 입력해도 됩니다.
   - **요약** (선택) — 글 목록에 보이는 한 줄 설명
   - **내용** (필수) — **마크다운**으로 작성
3. **게시하기** → 작성한 글 페이지로 이동

### 글 수정 / 삭제

- 글 보기 페이지 하단의 **수정** / **삭제** 버튼 사용
- 삭제는 한 번 더 확인을 거칩니다.

### 분야(카테고리)별로 보기

- 글 목록 상단의 **분야 필터 칩**(전체 · AI · 경제 · 과학 …)을 클릭하면 해당 분야 글만 보입니다.
- 각 글의 **분야 배지**를 클릭하면 같은 분야 글 목록(`/category/[분야]`)으로 이동합니다.
- 분야 목록은 글에 실제로 쓰인 분야를 바탕으로 **자동으로** 만들어집니다.

### 마크다운 문법

본문은 마크다운으로 작성하며, 보기 페이지에서 HTML로 렌더링됩니다. 지원 예시:

```markdown
# 제목,  ## 소제목
**굵게**, *기울임*, ~~취소선~~
- 목록 / 1. 번호 목록
> 인용문
[링크](https://example.com)
| 표 | 헤더 |
| --- | --- |
| 셀 | 셀 |
- [x] 체크박스
```

---

## 페이지 / 경로

| 경로 | 설명 |
| --- | --- |
| `/` | 전체 글 목록 + 분야 필터 |
| `/category/[name]` | 특정 분야의 글 목록 |
| `/posts/new` | 새 글 작성 |
| `/posts/[slug]` | 글 보기 (수정/삭제 버튼 포함) |
| `/posts/[slug]/edit` | 글 수정 |

---

## 프로젝트 구조

```
myblog/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                 # 공통 레이아웃 (헤더/푸터)
│  │  ├─ page.tsx                   # 홈: 전체 글 목록 + 분야 필터
│  │  ├─ globals.css                # Tailwind + typography 플러그인
│  │  ├─ category/[name]/page.tsx   # 분야별 글 목록
│  │  └─ posts/
│  │     ├─ actions.ts              # 서버 액션: createPost / updatePost / deletePost
│  │     ├─ new/page.tsx            # 작성 페이지
│  │     ├─ [slug]/page.tsx         # 보기 페이지 (마크다운 렌더링)
│  │     └─ [slug]/edit/page.tsx    # 수정 페이지
│  ├─ components/
│  │  ├─ post-form.tsx              # 작성/수정 공용 폼 (분야 입력 포함)
│  │  ├─ post-list.tsx              # 글 목록 리스트 (분야 배지 포함)
│  │  ├─ category-nav.tsx           # 분야 필터 칩 + 분야 배지
│  │  ├─ markdown.tsx               # 마크다운 → HTML 렌더링
│  │  ├─ delete-button.tsx          # 삭제(확인 후 실행)
│  │  └─ config-notice.tsx          # Supabase 미설정 안내 배너
│  └─ lib/
│     ├─ supabase/client.ts         # 브라우저용 Supabase 클라이언트
│     ├─ supabase/server.ts         # 서버용 Supabase 클라이언트
│     ├─ posts.ts                   # 글 조회 헬퍼 (목록/단건/분야)
│     ├─ categories.ts              # 분야 목록·정렬 정의
│     ├─ types.ts                   # Post 타입 정의
│     └─ utils.ts                   # slugify / 날짜 포맷 / 설정 확인
├─ supabase/
│  └─ schema.sql                    # DB 스키마 + RLS 정책 + 샘플 글
├─ scripts/
│  └─ seed.mjs                      # 글 일괄 삽입 시드 스크립트
├─ .env.example                     # 환경변수 템플릿
└─ .env.local                       # 실제 키 (git 제외)
```

---

## 데이터베이스

`posts` 테이블 한 개로 동작합니다.

| 컬럼 | 타입 | 설명 |
| --- | --- | --- |
| `id` | `uuid` | 기본키 (자동 생성) |
| `slug` | `text` | URL 식별자 (고유) |
| `title` | `text` | 제목 |
| `excerpt` | `text` | 요약 (선택) |
| `content` | `text` | 본문 (마크다운) |
| `category` | `text` | 분야 (선택) |
| `created_at` | `timestamptz` | 작성 시각 |
| `updated_at` | `timestamptz` | 수정 시각 (트리거로 자동 갱신) |

- **RLS(Row Level Security)** 가 켜져 있으며, 로그인이 없으므로 **누구나 읽기/쓰기/수정/삭제가 가능한 공개 정책**이 적용됩니다. (자세한 내용은 [`supabase/schema.sql`](./supabase/schema.sql))
- 스키마를 바꾼 뒤에는 Supabase **SQL Editor** 에서 다시 실행하면 됩니다. (대부분 `if not exists` / `drop ... if exists` 로 작성되어 반복 실행에 안전합니다.)

---

## 시드 스크립트로 글 한꺼번에 넣기

[`scripts/seed.mjs`](./scripts/seed.mjs) 는 여러 글을 한 번에 DB에 넣는 스크립트입니다. (현재 최신 뉴스 기반 샘플 글 10개가 들어 있습니다.)

```bash
node --env-file=.env.local scripts/seed.mjs
```

- `slug` 기준 **upsert** 이므로 여러 번 실행해도 중복이 생기지 않고 내용만 갱신됩니다.
- 글을 추가/수정하려면 `scripts/seed.mjs` 의 `posts` 배열을 편집한 뒤 다시 실행하세요.

> `--env-file` 은 Node.js 20.6+ 에서 지원됩니다.

---

## npm 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 (http://localhost:3000) |
| `npm run build` | 프로덕션 빌드 + 타입 체크 |
| `npm run start` | 빌드 결과물 실행 |
| `npm run lint` | ESLint 검사 |

---

## 배포

[Vercel](https://vercel.com) 배포를 권장합니다.

1. 이 저장소를 Vercel에 import 합니다.
2. **Environment Variables** 에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` 를 등록합니다.
3. 배포하면 끝. (Supabase는 이미 클라우드에 있으므로 추가 설정이 필요 없습니다.)

---

## 보안 주의사항

이 프로젝트는 **인증이 없는 공개 블로그**입니다.

- 인터넷에 배포하면 **방문자 누구나 글을 작성·수정·삭제**할 수 있습니다.
- 개인 PC에서 혼자 쓰거나, 신뢰할 수 있는 환경에서만 사용하는 것을 전제로 합니다.
- 글을 보호하고 싶다면 다음을 고려하세요:
  - Supabase **Auth** 도입 + `posts` 에 `author_id` 추가, RLS를 `auth.uid()` 기반으로 교체
  - 또는 글쓰기/수정/삭제만 **단일 비밀번호**로 잠그는 가벼운 방식

---

## 자주 묻는 문제 (Troubleshooting)

**Q. 화면에 "Supabase 연결이 아직 설정되지 않았어요" 배너가 떠요.**
→ `.env.local` 의 값이 아직 placeholder입니다. 실제 키를 넣고 `npm run dev` 를 **재시작**하세요.

**Q. 글 목록이 안 보이거나 에러가 나요.**
→ Supabase에서 [`supabase/schema.sql`](./supabase/schema.sql) 을 실행했는지 확인하세요. `posts` 테이블이 있어야 합니다.

**Q. `npm` 명령을 못 찾는다고 나와요. (Windows)**
→ Node.js 설치 직후라면, 열려 있던 터미널을 **새로 열어야** PATH가 적용됩니다.

**Q. 분야 필터에 특정 분야가 안 보여요.**
→ 분야 목록은 **글에 실제로 쓰인 분야**만 표시됩니다. 그 분야의 글이 하나도 없으면 칩도 나타나지 않습니다.
