"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import slugify from "slugify";
import { PostType } from "@/lib/types";

export async function submitPost(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const isAdmin = profile?.role === "admin";
  const type = String(formData.get("type")) as PostType;

  if (type === "news" && !isAdmin) {
    redirect("/submit?error=Only admins can publish news directly");
  }

  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = String(formData.get("category") || "").trim() || null;
  const image_url = String(formData.get("image_url") || "").trim() || null;
  const image_alt = String(formData.get("image_alt") || "").trim() || null;

  if (!title || !excerpt || !content) {
    redirect("/submit?error=Title, excerpt, and content are required");
  }
  if (image_url && !image_alt) {
    redirect("/submit?error=Image alt text is required when an image is uploaded");
  }

  const baseSlug = slugify(title, { lower: true, strict: true });
  const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 7)}`;

  const payload: Record<string, unknown> = {
    type,
    title,
    slug,
    excerpt,
    content,
    category,
    image_url,
    image_alt,
    author_id: user.id,
    status: isAdmin ? "approved" : "pending",
    published_at: isAdmin ? new Date().toISOString() : null,
  };

  if (type === "job") {
    const company_name = String(formData.get("company_name") || "").trim() || null;
    const company_logo_url = String(formData.get("company_logo_url") || "").trim() || null;
    const company_logo_alt = String(formData.get("company_logo_alt") || "").trim() || null;
    const job_location = String(formData.get("job_location") || "").trim() || null;
    const job_type = String(formData.get("job_type") || "").trim() || null;
    const salary_range = String(formData.get("salary_range") || "").trim() || null;
    const apply_url = String(formData.get("apply_url") || "").trim() || null;

    if (company_logo_url && !company_logo_alt) {
      redirect("/submit?error=Company logo alt text is required when a logo is uploaded");
    }

    Object.assign(payload, {
      company_name,
      company_logo_url,
      company_logo_alt,
      job_location,
      job_type,
      salary_range,
      apply_url,
    });
  }

  if (type === "press_release") {
    const company_name = String(formData.get("company_name") || "").trim() || null;
    Object.assign(payload, { company_name });
  }

  const { error } = await supabase.from("posts").insert(payload);
  if (error) {
    redirect(`/submit?error=${encodeURIComponent(error.message)}`);
  }

  redirect(isAdmin ? "/account?message=Published successfully" : "/account?message=Submitted for review");
}
