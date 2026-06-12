import Link from "next/link";
import { getPosts, getCategories } from "@/lib/posts";
import { isSupabaseConfigured } from "@/lib/utils";
import { ConfigNotice } from "@/components/config-notice";
import { CategoryNav } from "@/components/category-nav";
import { PostList } from "@/components/post-list";

// 항상 최신 글 목록을 보여주기 위해 매 요청마다 렌더링합니다.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  if (!isSupabaseConfigured()) {
    return <ConfigNotice />;
  }

  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold tracking-tight">글 목록</h1>
      <CategoryNav categories={categories} />

      {posts.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-black/60 dark:text-white/60">아직 글이 없습니다.</p>
          <Link
            href="/posts/new"
            className="mt-4 inline-block rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:opacity-90"
          >
            첫 글 작성하기
          </Link>
        </div>
      ) : (
        <PostList posts={posts} />
      )}
    </div>
  );
}
