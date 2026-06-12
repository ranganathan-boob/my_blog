import Link from "next/link";
import { notFound } from "next/navigation";
import { isSupabaseConfigured, formatDate } from "@/lib/utils";
import { getPostBySlug } from "@/lib/posts";
import { ConfigNotice } from "@/components/config-notice";
import { DeleteButton } from "@/components/delete-button";
import { Markdown } from "@/components/markdown";
import { CategoryBadge } from "@/components/category-nav";

export const dynamic = "force-dynamic";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!isSupabaseConfigured()) {
    return <ConfigNotice />;
  }

  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <Link
        href="/"
        className="text-sm text-black/50 hover:text-foreground dark:text-white/50"
      >
        ← 목록으로
      </Link>

      <header className="mt-6 mb-8 border-b border-black/10 pb-6 dark:border-white/10">
        {post.category && (
          <div className="mb-3">
            <CategoryBadge category={post.category} asLink />
          </div>
        )}
        <h1 className="text-3xl font-bold tracking-tight">{post.title}</h1>
        <p className="mt-3 text-sm text-black/40 dark:text-white/40">
          {formatDate(post.created_at)}
          {post.updated_at !== post.created_at &&
            ` · 수정됨 ${formatDate(post.updated_at)}`}
        </p>
      </header>

      <Markdown>{post.content}</Markdown>

      <div className="mt-12 flex items-center gap-3 border-t border-black/10 pt-6 dark:border-white/10">
        <Link
          href={`/posts/${post.slug}/edit`}
          className="rounded-md border border-black/15 px-4 py-2 text-sm transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
        >
          수정
        </Link>
        <DeleteButton id={post.id} />
      </div>
    </article>
  );
}
