import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { SITE } from "@/lib/site";
import { POST_TYPE_PATH } from "@/lib/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("slug, type, updated_at")
    .eq("status", "approved");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE.url, changeFrequency: "daily", priority: 1 },
    { url: `${SITE.url}/news`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE.url}/press-releases`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE.url}/jobs`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE.url}/submit`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const postRoutes: MetadataRoute.Sitemap = (posts || []).map((post) => ({
    url: `${SITE.url}/${POST_TYPE_PATH[post.type as keyof typeof POST_TYPE_PATH]}/${post.slug}`,
    lastModified: post.updated_at,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
