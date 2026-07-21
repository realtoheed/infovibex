import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../login/actions";
import { Post, POST_TYPE_LABEL, POST_TYPE_PATH } from "@/lib/types";

export const metadata = { title: "My Account" };

const STATUS_STYLE: Record<string, string> = {
  approved: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  rejected: "bg-red-100 text-red-700",
  draft: "bg-neutral-100 text-neutral-600",
};

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("author_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl font-semibold text-brand-950">My Account</h1>
        <form action={logout}>
          <button className="text-sm font-medium text-neutral-600 hover:text-red-600">Log out</button>
        </form>
      </div>
      <p className="mt-1 text-neutral-600">{user.email}</p>

      {message && <p className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">{message}</p>}

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-neutral-900">My Submissions</h2>
        <Link href="/submit" className="rounded-md bg-brand-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-900">
          New submission
        </Link>
      </div>

      <div className="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200">
        {(!posts || posts.length === 0) && (
          <p className="p-6 text-center text-neutral-500">You haven&apos;t submitted anything yet.</p>
        )}
        {(posts as Post[] | null)?.map((post) => (
          <div key={post.id} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-medium text-neutral-900">{post.title}</p>
              <p className="text-xs text-neutral-500">
                {POST_TYPE_LABEL[post.type]} · {new Date(post.created_at).toLocaleDateString()}
              </p>
              {post.status === "rejected" && post.rejection_reason && (
                <p className="mt-1 text-xs text-red-600">Reason: {post.rejection_reason}</p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLE[post.status]}`}>
                {post.status}
              </span>
              {post.status === "approved" && (
                <Link
                  href={`/${POST_TYPE_PATH[post.type]}/${post.slug}`}
                  className="text-sm text-brand-600 hover:underline"
                >
                  View
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
