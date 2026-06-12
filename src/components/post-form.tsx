"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { ActionState } from "@/app/posts/actions";
import type { Post } from "@/lib/types";
import { KNOWN_CATEGORIES } from "@/lib/categories";

type Props = {
  /** 서버 액션 (createPost 또는 id가 바인딩된 updatePost) */
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  /** 수정 시 기존 값 */
  post?: Post;
  submitLabel: string;
};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
    >
      {pending ? "저장 중…" : label}
    </button>
  );
}

export function PostForm({ action, post, submitLabel }: Props) {
  const [state, formAction] = useActionState<ActionState, FormData>(
    action,
    null,
  );

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {state?.error && (
        <p className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
          {state.error}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium">
          제목
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={post?.title}
          placeholder="글 제목을 입력하세요"
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-base outline-none focus:border-foreground dark:border-white/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="text-sm font-medium">
          분야 <span className="text-black/40 dark:text-white/40">(선택)</span>
        </label>
        <input
          id="category"
          name="category"
          type="text"
          list="category-options"
          defaultValue={post?.category ?? ""}
          placeholder="예: AI, 경제, 과학 … 목록에서 고르거나 직접 입력"
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-base outline-none focus:border-foreground dark:border-white/20"
        />
        <datalist id="category-options">
          {KNOWN_CATEGORIES.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="excerpt" className="text-sm font-medium">
          요약 <span className="text-black/40 dark:text-white/40">(선택)</span>
        </label>
        <input
          id="excerpt"
          name="excerpt"
          type="text"
          defaultValue={post?.excerpt ?? ""}
          placeholder="목록에 표시될 한 줄 요약"
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-base outline-none focus:border-foreground dark:border-white/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="text-sm font-medium">
          내용 <span className="text-black/40 dark:text-white/40">(Markdown)</span>
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={16}
          defaultValue={post?.content}
          placeholder="# 제목&#10;&#10;마크다운으로 자유롭게 작성하세요."
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 font-mono text-sm leading-relaxed outline-none focus:border-foreground dark:border-white/20"
        />
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton label={submitLabel} />
        <Link
          href={post ? `/posts/${post.slug}` : "/"}
          className="rounded-md px-4 py-2.5 text-sm text-black/60 transition-colors hover:text-foreground dark:text-white/60"
        >
          취소
        </Link>
      </div>
    </form>
  );
}
