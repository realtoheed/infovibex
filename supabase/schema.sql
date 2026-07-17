-- InfoVibeX schema: run this in Supabase SQL editor
create extension if not exists "pgcrypto";

create type post_type as enum ('news', 'press_release', 'job');
create type post_status as enum ('draft', 'pending', 'approved', 'rejected');
create type user_role as enum ('user', 'admin');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  company_name text,
  role user_role not null default 'user',
  created_at timestamptz not null default now()
);

create table posts (
  id uuid primary key default gen_random_uuid(),
  type post_type not null,
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  category text,
  image_url text,
  image_alt text,
  -- job-specific fields
  company_name text,
  company_logo_url text,
  company_logo_alt text,
  job_location text,
  job_type text,
  salary_range text,
  apply_url text,
  -- workflow
  status post_status not null default 'pending',
  rejection_reason text,
  author_id uuid references profiles(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index posts_type_status_idx on posts (type, status, published_at desc);
create index posts_slug_idx on posts (slug);

-- Auto-create a profile row when a new auth user signs up
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- updated_at bump
create function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger posts_set_updated_at
  before update on posts
  for each row execute procedure public.set_updated_at();

alter table profiles enable row level security;
alter table posts enable row level security;

create policy "profiles are self-readable" on profiles
  for select using (auth.uid() = id);

create policy "profiles are self-updatable" on profiles
  for update using (auth.uid() = id);

-- Anyone can read approved posts
create policy "public can read approved posts" on posts
  for select using (status = 'approved');

-- Authors can read/manage their own posts regardless of status
create policy "authors can read own posts" on posts
  for select using (auth.uid() = author_id);

create policy "authors can insert posts" on posts
  for insert with check (auth.uid() = author_id);

create policy "authors can update own pending/rejected posts" on posts
  for update using (auth.uid() = author_id and status in ('pending', 'rejected', 'draft'));

-- Admins can do everything (checked via profiles.role)
create policy "admins can read all posts" on posts
  for select using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));

create policy "admins can update all posts" on posts
  for update using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));

create policy "admins can delete posts" on posts
  for delete using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));

-- Storage buckets: run in Supabase dashboard or via SQL below
insert into storage.buckets (id, name, public) values ('post-images', 'post-images', true)
  on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('company-logos', 'company-logos', true)
  on conflict (id) do nothing;

create policy "public read post-images" on storage.objects
  for select using (bucket_id = 'post-images');
create policy "public read company-logos" on storage.objects
  for select using (bucket_id = 'company-logos');
create policy "authenticated upload post-images" on storage.objects
  for insert with check (bucket_id = 'post-images' and auth.role() = 'authenticated');
create policy "authenticated upload company-logos" on storage.objects
  for insert with check (bucket_id = 'company-logos' and auth.role() = 'authenticated');

-- To make yourself admin after signing up, run:
-- update profiles set role = 'admin' where email = 'you@example.com';
