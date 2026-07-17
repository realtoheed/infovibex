"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ImageUpload({
  bucket,
  label,
  urlFieldName,
  altFieldName,
  altPlaceholder,
}: {
  bucket: "post-images" | "company-logos";
  label: string;
  urlFieldName: string;
  altFieldName: string;
  altPlaceholder: string;
}) {
  const [url, setUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    const supabase = createClient();
    const ext = file.name.split(".").pop();
    const path = `${crypto.randomUUID()}.${ext}`;

    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file);
    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    setUrl(data.publicUrl);
    setUploading(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-neutral-700">{label}</label>
      <input type="file" accept="image/*" onChange={handleFile} className="text-sm" />
      {uploading && <p className="text-xs text-neutral-500">Uploading…</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="Preview" className="h-32 w-auto rounded-md border border-neutral-200 object-contain" />
      )}
      <input type="hidden" name={urlFieldName} value={url} />
      <label className="mt-1 flex flex-col gap-1 text-sm font-medium text-neutral-700">
        Alt text (required for SEO/accessibility)
        <input
          name={altFieldName}
          type="text"
          required={!!url}
          placeholder={altPlaceholder}
          className="rounded-md border border-neutral-300 px-3 py-2 font-normal"
        />
      </label>
    </div>
  );
}
