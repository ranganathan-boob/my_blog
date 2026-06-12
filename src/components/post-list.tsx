import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { CategoryBadge } from "@/components/category-nav";
import type { Post } from "@/lib/types";

/** 글 목록(리스트). 분야 배지 + 제목 + 요약 + 날짜를 보여줍니다. */
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="flex flex-col divide-y divide-black/10 dark:divide-white/10">
      {posts.map((post) => (
        <li key={post.id} className="py-5">
          <Link href={`/posts/${post.slug}`} className="group block">
            {post.category && (
              <div className="mb-2">
                <CategoryBadge category={post.category} />
              </div>
            )}
            <h2 className="text-lg font-semibold group-hover:underline">
              {post.title}
            </h2>
            {post.excerpt && (
              <p className="mt-1 line-clamp-2 text-sm text-black/60 dark:text-white/60">
                {post.excerpt}
              </p>
            )}
            <p className="mt-2 text-xs text-black/40 dark:text-white/40">
              {formatDate(post.created_at)}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
