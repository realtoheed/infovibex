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
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-neutral-900">Job Listings</h1>
      <p className="mt-2 max-w-2xl text-neutral-600">
        Discover open roles from companies hiring right now.{" "}
        <a href="/submit" className="text-blue-600 underline">Post a job</a>.
      </p>
      {posts.length === 0 ? (
        <p className="mt-10 rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
          No jobs posted yet.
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
