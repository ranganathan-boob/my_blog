import { createPost } from "@/app/posts/actions";
import { PostForm } from "@/components/post-form";
import { isSupabaseConfigured } from "@/lib/utils";
import { ConfigNotice } from "@/components/config-notice";

export default function NewPostPage() {
  if (!isSupabaseConfigured()) {
    return <ConfigNotice />;
  }

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold tracking-tight">새 글 작성</h1>
      <PostForm action={createPost} submitLabel="게시하기" />
    </div>
  );
}
