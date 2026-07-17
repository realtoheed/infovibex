import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { approvePost, rejectPost, unpublishPost } from "./actions";
import { Post, POST_TYPE_LABEL } from "@/lib/types";

export const metadata = { title: "Admin — Review Queue" };

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") redirect("/");

  const { data: pending } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  const { data: approved } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "approved")
    .order("published_at", { ascending: false })
    .limit(20);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold text-neutral-900">Admin — Review Queue</h1>

      <h2 className="mt-8 text-xl font-semibold text-neutral-900">
        Pending ({pending?.length ?? 0})
      </h2>
      <div className="mt-4 space-y-4">
        {(!pending || pending.length === 0) && (
          <p className="rounded-lg border border-dashed border-neutral-300 p-6 text-center text-neutral-500">
            Nothing waiting for review.
          </p>
        )}
        {(pending as Post[] | null)?.map((post) => (
          <div key={post.id} className="rounded-lg border border-neutral-200 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  {POST_TYPE_LABEL[post.type]}
                </span>
                <h3 className="font-semibold text-neutral-900">{post.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{post.excerpt}</p>
                {post.company_name && (
                  <p className="mt-1 text-xs text-neutral-500">Company: {post.company_name}</p>
                )}
              </div>
              {post.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.image_url} alt={post.image_alt || ""} className="h-16 w-24 rounded object-cover" />
              )}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <form action={approvePost}>
                <input type="hidden" name="id" value={post.id} />
                <button className="rounded-full bg-green-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-green-700">
                  Approve
                </button>
              </form>
              <form action={rejectPost} className="flex items-center gap-2">
                <input type="hidden" name="id" value={post.id} />
                <input
                  name="reason"
                  placeholder="Rejection reason"
                  className="rounded-md border border-neutral-300 px-2 py-1.5 text-sm"
                />
                <button className="rounded-full bg-red-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-red-700">
                  Reject
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-semibold text-neutral-900">Recently Approved</h2>
      <div className="mt-4 space-y-2">
        {(approved as Post[] | null)?.map((post) => (
          <div key={post.id} className="flex items-center justify-between rounded-lg border border-neutral-200 p-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                {POST_TYPE_LABEL[post.type]}
              </span>
              <p className="font-medium text-neutral-900">{post.title}</p>
            </div>
            <form action={unpublishPost}>
              <input type="hidden" name="id" value={post.id} />
              <button className="text-sm text-neutral-500 hover:text-red-600">Unpublish</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
