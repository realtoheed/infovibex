import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getPostBySlug } from "@/lib/posts";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug("job", slug);
  if (!post) return {};

  return {
    title: `${post.title}${post.company_name ? ` at ${post.company_name}` : ""}`,
    description: post.excerpt,
    alternates: { canonical: `/jobs/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: post.image_url ? [{ url: post.image_url, alt: post.image_alt || post.title }] : undefined,
    },
  };
}

export default async function JobDetail({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug("job", slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: post.title,
    description: post.content,
    datePosted: post.published_at,
    hiringOrganization: {
      "@type": "Organization",
      name: post.company_name || SITE.name,
      logo: post.company_logo_url || undefined,
    },
    jobLocationType: post.job_location?.toLowerCase().includes("remote") ? "TELECOMMUTE" : undefined,
    jobLocation: post.job_location
      ? { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: post.job_location } }
      : undefined,
    employmentType: post.job_type || undefined,
    baseSalary: post.salary_range
      ? { "@type": "MonetaryAmount", currency: "USD", value: { "@type": "QuantitativeValue", value: post.salary_range } }
      : undefined,
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex items-start gap-4">
        {post.company_logo_url && (
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <Image
              src={post.company_logo_url}
              alt={post.company_logo_alt || `${post.company_name} logo`}
              fill
              className="object-contain p-1"
            />
          </div>
        )}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-accent-600">Job Opening</span>
          <h1 className="mt-1 font-serif text-2xl font-semibold leading-tight text-brand-950 sm:text-3xl">{post.title}</h1>
          <div className="mt-2 flex flex-wrap gap-3 text-sm text-neutral-600">
            {post.company_name && <span className="font-medium text-neutral-800">{post.company_name}</span>}
            {post.job_location && <span>· {post.job_location}</span>}
            {post.job_type && <span>· {post.job_type}</span>}
            {post.salary_range && <span>· {post.salary_range}</span>}
          </div>
        </div>
      </div>

      {post.image_url && (
        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl bg-neutral-100">
          <Image src={post.image_url} alt={post.image_alt || post.title} fill className="object-cover" priority />
        </div>
      )}
      <div className="prose-content mt-8 text-neutral-800" dangerouslySetInnerHTML={{ __html: post.content }} />

      {post.apply_url && (
        <a
          href={post.apply_url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-8 inline-block rounded-md bg-brand-800 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-900"
        >
          Apply Now
        </a>
      )}
    </article>
  );
}
