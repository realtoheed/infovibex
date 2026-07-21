import type { Metadata } from "next";
import { getApprovedPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Job Listings",
  description: "Find your next opportunity — browse job listings posted on InfoVibeX.",
  alternates: { canonical: "/jobs" },
};

export default async function JobsPage() {
  const posts = await getApprovedPosts("job", 60);

  return (
    <div>
      <section className="border-b border-brand-900 bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">InfoVibeX</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold">Job Listings</h1>
          <p className="mt-3 max-w-2xl text-brand-200">
            Discover open roles from companies hiring right now.{" "}
            <a href="/submit" className="text-white underline hover:text-brand-100">Post a job</a>.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {posts.length === 0 ? (
          <p className="rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
            No jobs posted yet.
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
