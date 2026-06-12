"use client";

import { useState, useTransition } from "react";
import { deletePost } from "@/app/posts/actions";

export function DeleteButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <span className="flex items-center gap-2 text-sm">
        <span className="text-black/60 dark:text-white/60">삭제할까요?</span>
        <button
          onClick={() => startTransition(() => deletePost(id))}
          disabled={isPending}
          className="rounded-md bg-red-600 px-3 py-1.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? "삭제 중…" : "삭제"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          disabled={isPending}
          className="rounded-md px-3 py-1.5 text-black/60 hover:text-foreground dark:text-white/60"
        >
          취소
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="rounded-md border border-red-300 px-4 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/40"
    >
      삭제
    </button>
  );
}
