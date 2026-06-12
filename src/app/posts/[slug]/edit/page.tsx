import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updatePost } from "@/app/posts/actions";
import { PostForm } from "@/components/post-form";
import { isSupabaseConfigured } from "@/lib/utils";
import { ConfigNotice } from "@/components/config-notice";
import type { Post } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!isSupabaseConfigured()) {
    return <ConfigNotice />;
  }

  const { slug } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) {
    notFound();
  }

  const post = data as Post;
  // 서버 액션에 게시글 id를 바인딩합니다.
  const action = updatePost.bind(null, post.id);

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold tracking-tight">글 수정</h1>
      <PostForm action={action} post={post} submitLabel="수정 완료" />
    </div>
  );
}
