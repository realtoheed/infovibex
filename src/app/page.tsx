import Link from "next/link";
import Image from "next/image";
import { getApprovedPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import { POST_TYPE_LABEL, POST_TYPE_PATH } from "@/lib/types";

export const revalidate = 60;

export default async function Home() {
  const [news, pressReleases, jobs] = await Promise.all([
    getApprovedPosts("news", 7),
    getApprovedPosts("press_release", 6),
    getApprovedPosts("job", 6),
  ]);

  const featured = news[0];
  const secondaryNews = featured ? news.slice(1, 4) : [];

  return (
    <div>
      <section className="border-b border-brand-900 bg-brand-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
            Press Releases &middot; News &middot; Jobs
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Reporting and listings the internet can actually read.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-200">
            InfoVibeX is a clean, distraction-free home for press releases, industry news, and job
            postings — reviewed by our editorial team before they go live.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/submit" className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-brand-950 shadow-sm transition hover:bg-brand-50">
              Submit a Press Release or Job
            </Link>
            <Link href="/news" className="rounded-md border border-brand-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-900">
              Browse Latest News
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {featured && (
          <section className="grid gap-8 border-b border-neutral-200 pb-14 lg:grid-cols-5">
            <Link
              href={`/${POST_TYPE_PATH[featured.type]}/${featured.slug}`}
              className="group lg:col-span-3"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-neutral-100">
                {featured.image_url ? (
                  <Image
                    src={featured.image_url}
                    alt={featured.image_alt || featured.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100 font-serif text-2xl text-brand-300">
                    InfoVibeX
                  </div>
                )}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-600">
                {POST_TYPE_LABEL[featured.type]}
                {featured.category ? ` · ${featured.category}` : ""}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug text-brand-950 group-hover:text-brand-700 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-neutral-600">{featured.excerpt}</p>
            </Link>

            <div className="flex flex-col divide-y divide-neutral-200 lg:col-span-2">
              <p className="pb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                More Headlines
              </p>
              {secondaryNews.map((post) => (
                <Link
                  key={post.id}
                  href={`/${POST_TYPE_PATH[post.type]}/${post.slug}`}
                  className="group py-4 first:pt-0"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">
                    {post.category || POST_TYPE_LABEL[post.type]}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-brand-950 group-hover:text-brand-700">
                    {post.title}
                  </h3>
                </Link>
              ))}
              {secondaryNews.length === 0 && (
                <p className="py-4 text-sm text-neutral-500">More stories will appear here soon.</p>
              )}
            </div>
          </section>
        )}

        <PostSection title="Latest News" href="/news" posts={news} />
        <PostSection title="Press Releases" href="/press-releases" posts={pressReleases} />
        <PostSection title="Job Openings" href="/jobs" posts={jobs} />
      </div>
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
    <section className="mt-14 first:mt-0">
      <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-3">
        <h2 className="font-serif text-2xl font-semibold text-brand-950">{title}</h2>
        <Link href={href} className="text-sm font-semibold text-brand-600 hover:text-brand-800">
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
