import Link from "next/link";
import Image from "next/image";
import { Post, POST_TYPE_PATH, POST_TYPE_LABEL } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

export default function PostCard({ post }: { post: Post }) {
  const href = `/${POST_TYPE_PATH[post.type]}/${post.slug}`;
  const imageSrc = post.image_url || post.company_logo_url;
  const imageAlt = post.image_alt || post.company_logo_alt || post.title;

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 transition hover:border-blue-300 hover:shadow-md"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-300">
            {SITE_PLACEHOLDER}
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm">
          {POST_TYPE_LABEL[post.type]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {post.category && (
          <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
            {post.category}
          </span>
        )}
        <h3 className="text-lg font-semibold leading-snug text-neutral-900 group-hover:text-blue-700">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm text-neutral-600">{post.excerpt}</p>
        {post.type === "job" && (
          <div className="mt-1 flex flex-wrap gap-2 text-xs text-neutral-500">
            {post.company_name && <span className="font-medium text-neutral-700">{post.company_name}</span>}
            {post.job_location && <span>· {post.job_location}</span>}
            {post.job_type && <span>· {post.job_type}</span>}
          </div>
        )}
        <div className="mt-auto pt-2 text-xs text-neutral-400">
          {post.published_at &&
            formatDistanceToNow(new Date(post.published_at), { addSuffix: true })}
        </div>
      </div>
    </Link>
  );
}

const SITE_PLACEHOLDER = "InfoVibeX";
