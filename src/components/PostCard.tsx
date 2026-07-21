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
      className="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100 font-serif text-lg text-brand-300">
            InfoVibeX
          </div>
        )}
        <span className="absolute left-3 top-3 rounded bg-brand-950/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
          {POST_TYPE_LABEL[post.type]}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        {post.category && (
          <span className="text-xs font-semibold uppercase tracking-wide text-accent-600">
            {post.category}
          </span>
        )}
        <h3 className="font-serif text-lg font-semibold leading-snug text-brand-950 group-hover:text-brand-700">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-neutral-600">{post.excerpt}</p>
        {post.type === "job" && (
          <div className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-xs text-neutral-500">
            {post.company_name && <span className="font-medium text-neutral-700">{post.company_name}</span>}
            {post.job_location && <span>· {post.job_location}</span>}
            {post.job_type && <span>· {post.job_type}</span>}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between pt-3 text-xs text-neutral-400">
          <span>
            {post.published_at &&
              formatDistanceToNow(new Date(post.published_at), { addSuffix: true })}
          </span>
          <span className="font-medium text-brand-600 opacity-0 transition group-hover:opacity-100">
            Read more →
          </span>
        </div>
      </div>
    </Link>
  );
}
