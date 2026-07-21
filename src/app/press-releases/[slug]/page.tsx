import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getPostBySlug } from "@/lib/posts";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug("press_release", slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/press-releases/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: post.image_url ? [{ url: post.image_url, alt: post.image_alt || post.title }] : undefined,
      publishedTime: post.published_at ?? undefined,
    },
  };
}

export default async function PressReleaseDetail({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug("press_release", slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image_url ? [post.image_url] : undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: { "@type": "Organization", name: post.company_name || SITE.name },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/press-releases/${post.slug}`,
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <span className="text-xs font-semibold uppercase tracking-wide text-accent-600">
        Press Release{post.category ? ` · ${post.category}` : ""}
      </span>
      <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-950 sm:text-4xl">{post.title}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-500">
        {post.company_name && <span className="font-medium text-neutral-700">{post.company_name}</span>}
        {post.published_at && (
          <span>
            {new Date(post.published_at).toLocaleDateString(undefined, {
              year: "numeric", month: "long", day: "numeric",
            })}
          </span>
        )}
      </div>
      {post.image_url && (
        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl bg-neutral-100">
          <Image src={post.image_url} alt={post.image_alt || post.title} fill className="object-cover" priority />
        </div>
      )}
      <div className="prose-content mt-8 text-neutral-800" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
