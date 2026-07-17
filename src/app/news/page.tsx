import type { Metadata } from "next";
import { getApprovedPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Latest News",
  description: "Read the latest news articles published on InfoVibeX.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const posts = await getApprovedPosts("news", 60);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-neutral-900">Latest News</h1>
      <p className="mt-2 max-w-2xl text-neutral-600">
        Stay up to date with the latest news stories from InfoVibeX and our contributors.
      </p>
      {posts.length === 0 ? (
        <p className="mt-10 rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
          No news articles published yet.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
