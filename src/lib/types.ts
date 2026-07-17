export type PostType = "news" | "press_release" | "job";
export type PostStatus = "draft" | "pending" | "approved" | "rejected";
export type UserRole = "user" | "admin";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  company_name: string | null;
  role: UserRole;
  created_at: string;
}

export interface Post {
  id: string;
  type: PostType;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string | null;
  image_url: string | null;
  image_alt: string | null;
  company_name: string | null;
  company_logo_url: string | null;
  company_logo_alt: string | null;
  job_location: string | null;
  job_type: string | null;
  salary_range: string | null;
  apply_url: string | null;
  status: PostStatus;
  rejection_reason: string | null;
  author_id: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export const POST_TYPE_LABEL: Record<PostType, string> = {
  news: "News",
  press_release: "Press Release",
  job: "Job",
};

export const POST_TYPE_PATH: Record<PostType, string> = {
  news: "news",
  press_release: "press-releases",
  job: "jobs",
};
