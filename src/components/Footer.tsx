import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-5xl px-4 py-10 text-sm text-neutral-600">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="text-lg font-bold text-neutral-900">
              InfoVibe<span className="text-blue-600">X</span>
            </div>
            <p className="mt-2 max-w-xs">{SITE.description}</p>
          </div>
          <div>
            <div className="font-semibold text-neutral-900">Explore</div>
            <ul className="mt-2 space-y-1">
              <li><Link href="/news" className="hover:text-blue-600">News</Link></li>
              <li><Link href="/press-releases" className="hover:text-blue-600">Press Releases</Link></li>
              <li><Link href="/jobs" className="hover:text-blue-600">Jobs</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-neutral-900">Get involved</div>
            <ul className="mt-2 space-y-1">
              <li><Link href="/submit" className="hover:text-blue-600">Submit a listing</Link></li>
              <li><Link href="/signup" className="hover:text-blue-600">Create an account</Link></li>
              <li><Link href="/login" className="hover:text-blue-600">Log in</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-neutral-200 pt-4 text-xs text-neutral-500">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
