"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

export type ActionState = { error: string } | null;

type ParsedForm =
  | { ok: false; error: string }
  | {
      ok: true;
      data: {
        title: string;
        excerpt: string;
        content: string;
        category: string;
      };
    };

/** 폼 데이터에서 게시글 입력 값을 뽑아내고 검증합니다. */
function parsePostForm(formData: FormData): ParsedForm {
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();

  if (!title) return { ok: false, error: "제목을 입력해 주세요." };
  if (!content) return { ok: false, error: "내용을 입력해 주세요." };

  return { ok: true, data: { title, excerpt, content, category } };
}

/** 새 게시글 작성 */
export async function createPost(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parsePostForm(formData);
  if (!parsed.ok) return { error: parsed.error };

  const { title, excerpt, content, category } = parsed.data;
  const supabase = await createClient();

  // 슬러그 중복 시 짧은 접미사를 붙여 재시도합니다.
  let slug = slugify(title);
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data, error } = await supabase
      .from("posts")
      .insert({
        title,
        excerpt: excerpt || null,
        content,
        category: category || null,
        slug,
      })
      .select("slug")
      .single();

    if (!error && data) {
      revalidatePath("/");
      redirect(`/posts/${data.slug}`);
    }

    // 23505 = unique_violation (슬러그 중복)
    if (error?.code === "23505") {
      slug = `${slugify(title)}-${Math.random().toString(36).slice(2, 7)}`;
      continue;
    }

    return { error: error?.message ?? "글을 저장하지 못했습니다." };
  }

  return { error: "슬러그가 계속 중복됩니다. 제목을 바꿔 다시 시도해 주세요." };
}

/** 기존 게시글 수정 */
export async function updatePost(
  id: string,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parsePostForm(formData);
  if (!parsed.ok) return { error: parsed.error };

  const { title, excerpt, content, category } = parsed.data;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("posts")
    .update({
      title,
      excerpt: excerpt || null,
      content,
      category: category || null,
    })
    .eq("id", id)
    .select("slug")
    .single();

  if (error || !data) {
    return { error: error?.message ?? "글을 수정하지 못했습니다." };
  }

  revalidatePath("/");
  revalidatePath(`/posts/${data.slug}`);
  redirect(`/posts/${data.slug}`);
}

/** 게시글 삭제 */
export async function deletePost(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("posts").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
  redirect("/");
}
