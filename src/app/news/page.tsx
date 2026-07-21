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
    <div>
      <section className="border-b border-brand-900 bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">InfoVibeX</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold">Latest News</h1>
          <p className="mt-3 max-w-2xl text-brand-200">
            Stay up to date with the latest news stories from InfoVibeX and our contributors.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {posts.length === 0 ? (
          <p className="rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
            No news articles published yet.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
