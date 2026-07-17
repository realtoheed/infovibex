import Link from "next/link";
import { getApprovedPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const revalidate = 60;

export default async function Home() {
  const [news, pressReleases, jobs] = await Promise.all([
    getApprovedPosts("news", 6),
    getApprovedPosts("press_release", 6),
    getApprovedPosts("job", 6),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <section className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 px-6 py-14 text-center text-white sm:px-12">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Press Releases, News &amp; Jobs — Published Fast, Read Easily
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          InfoVibeX is a clean, distraction-free platform for publishing and discovering
          press releases, industry news, and job listings.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/submit" className="rounded-full bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50">
            Submit a Press Release or Job
          </Link>
          <Link href="/news" className="rounded-full border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10">
            Browse Latest News
          </Link>
        </div>
      </section>

      <PostSection title="Latest News" href="/news" posts={news} />
      <PostSection title="Press Releases" href="/press-releases" posts={pressReleases} />
      <PostSection title="Job Openings" href="/jobs" posts={jobs} />
    </div>
  );
}

function PostSection({
  title,
  href,
  posts,
}: {
  title: string;
  href: string;
  posts: Awaited<ReturnType<typeof getApprovedPosts>>;
}) {
  return (
    <section className="mt-14">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-neutral-900">{title}</h2>
        <Link href={href} className="text-sm font-semibold text-blue-600 hover:underline">
          View all →
        </Link>
      </div>
      {posts.length === 0 ? (
        <p className="rounded-lg border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
          No {title.toLowerCase()} published yet. Check back soon.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
