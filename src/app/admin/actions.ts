"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") redirect("/");

  return supabase;
}

export async function approvePost(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id"));

  await supabase
    .from("posts")
    .update({ status: "approved", published_at: new Date().toISOString(), rejection_reason: null })
    .eq("id", id);

  revalidatePath("/admin");
}

export async function rejectPost(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id"));
  const reason = String(formData.get("reason") || "Does not meet our editorial guidelines");

  await supabase.from("posts").update({ status: "rejected", rejection_reason: reason }).eq("id", id);

  revalidatePath("/admin");
}

export async function unpublishPost(formData: FormData) {
  const supabase = await requireAdmin();
  const id = String(formData.get("id"));

  await supabase.from("posts").update({ status: "pending", published_at: null }).eq("id", id);

  revalidatePath("/admin");
}
