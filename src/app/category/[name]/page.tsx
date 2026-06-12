import Link from "next/link";
import { getPosts, getCategories } from "@/lib/posts";
import { isSupabaseConfigured } from "@/lib/utils";
import { ConfigNotice } from "@/components/config-notice";
import { CategoryNav } from "@/components/category-nav";
import { PostList } from "@/components/post-list";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  if (!isSupabaseConfigured()) {
    return <ConfigNotice />;
  }

  const { name } = await params;
  const category = decodeURIComponent(name);

  const [posts, categories] = await Promise.all([
    getPosts(category),
    getCategories(),
  ]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold tracking-tight">
        <span className="text-black/40 dark:text-white/40">분야 · </span>
        {category}
      </h1>
      <CategoryNav categories={categories} active={category} />

      {posts.length === 0 ? (
        <div className="py-16 text-center text-black/60 dark:text-white/60">
          <p>이 분야에는 아직 글이 없습니다.</p>
          <Link
            href="/"
            className="mt-4 inline-block text-sm underline hover:text-foreground"
          >
            전체 글 보기
          </Link>
        </div>
      ) : (
        <PostList posts={posts} />
      )}
    </div>
  );
}
