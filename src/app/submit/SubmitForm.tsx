"use client";

import { useState } from "react";
import { submitPost } from "./actions";
import ImageUpload from "@/components/ImageUpload";

export default function SubmitForm({ isAdmin }: { isAdmin: boolean }) {
  const [type, setType] = useState<"press_release" | "job" | "news">("press_release");

  return (
    <form action={submitPost} className="mt-8 flex flex-col gap-5">
      <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
        Type
        <select
          name="type"
          value={type}
          onChange={(e) => setType(e.target.value as typeof type)}
          className="rounded-md border border-neutral-300 px-3 py-2 font-normal"
        >
          <option value="press_release">Press Release</option>
          <option value="job">Job Listing</option>
          {isAdmin && <option value="news">News (admin only, publishes immediately)</option>}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
        Title
        <input name="title" required className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
        Category (optional)
        <input name="category" placeholder="e.g. Technology, Finance, Healthcare" className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
        Short excerpt / summary (used for SEO description)
        <textarea name="excerpt" required rows={2} maxLength={200} className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
        Full content (HTML allowed)
        <textarea name="content" required rows={10} className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
      </label>

      <ImageUpload
        bucket="post-images"
        label="Cover image"
        urlFieldName="image_url"
        altFieldName="image_alt"
        altPlaceholder="Describe the image for screen readers and SEO"
      />

      {(type === "press_release" || type === "job") && (
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Company name
          <input name="company_name" className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
        </label>
      )}

      {type === "job" && (
        <>
          <ImageUpload
            bucket="company-logos"
            label="Company logo"
            urlFieldName="company_logo_url"
            altFieldName="company_logo_alt"
            altPlaceholder="Company name logo"
          />
          <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
            Location
            <input name="job_location" placeholder="e.g. Remote, New York, NY" className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
            Job type
            <select name="job_type" className="rounded-md border border-neutral-300 px-3 py-2 font-normal">
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
            Salary range (optional)
            <input name="salary_range" placeholder="e.g. $70,000 - $90,000" className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
            Apply URL
            <input name="apply_url" type="url" required className="rounded-md border border-neutral-300 px-3 py-2 font-normal" />
          </label>
        </>
      )}

      <button type="submit" className="mt-2 self-start rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
        {isAdmin && type === "news" ? "Publish" : "Submit for review"}
      </button>
    </form>
  );
}
