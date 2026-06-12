import { createClient } from "@/lib/supabase/server";
import { sortCategories } from "@/lib/categories";
import type { Post } from "@/lib/types";

/** 글 목록을 최신순으로 가져옵니다. category가 주어지면 해당 분야만. */
export async function getPosts(category?: string): Promise<Post[]> {
  const supabase = await createClient();
  let query = supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (category) query = query.eq("category", category);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as Post[];
}

/** 슬러그로 글 1개를 가져옵니다. 없으면 null. */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data as Post;
}

/** 글이 존재하는 분야 목록을 정렬해서 반환합니다. */
export async function getCategories(): Promise<string[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("category")
    .not("category", "is", null);

  if (error) throw new Error(error.message);

  const unique = new Set<string>();
  for (const row of data ?? []) {
    const c = (row as { category: string | null }).category;
    if (c) unique.add(c);
  }
  return sortCategories([...unique]);
}
