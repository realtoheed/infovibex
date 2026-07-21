import type { Metadata } from "next";
import { getApprovedPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Press Releases",
  description: "Browse the latest press releases published and submitted on InfoVibeX.",
  alternates: { canonical: "/press-releases" },
};

export default async function PressReleasesPage() {
  const posts = await getApprovedPosts("press_release", 60);

  return (
    <div>
      <section className="border-b border-brand-900 bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">InfoVibeX</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold">Press Releases</h1>
          <p className="mt-3 max-w-2xl text-brand-200">
            Official press releases from companies and organizations. Want to publish yours?{" "}
            <a href="/submit" className="text-white underline hover:text-brand-100">Submit it here</a>.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {posts.length === 0 ? (
          <p className="rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
            No press releases published yet.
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
