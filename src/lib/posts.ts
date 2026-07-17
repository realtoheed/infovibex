import { createClient } from "@/lib/supabase/server";
import { Post, PostType } from "@/lib/types";

export async function getApprovedPosts(type?: PostType, limit = 24): Promise<Post[]> {
  const supabase = await createClient();
  let query = supabase
    .from("posts")
    .select("*")
    .eq("status", "approved")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (type) query = query.eq("type", type);

  const { data, error } = await query;
  if (error) {
    console.error(error);
    return [];
  }
  return data as Post[];
}

export async function getPostBySlug(type: PostType, slug: string): Promise<Post | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("type", type)
    .eq("slug", slug)
    .eq("status", "approved")
    .single();

  if (error) return null;
  return data as Post;
}
