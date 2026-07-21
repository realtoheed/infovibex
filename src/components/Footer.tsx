import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-900 bg-brand-950 text-brand-200">
      <div className="mx-auto max-w-6xl px-4 py-14 text-sm">
        <div className="grid gap-10 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="font-serif text-xl font-semibold text-white">
              InfoVibe<span className="text-accent-500">X</span>
            </div>
            <p className="mt-3 max-w-sm text-brand-300">{SITE.description}</p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-400">Explore</div>
            <ul className="mt-3 space-y-2">
              <li><Link href="/news" className="hover:text-white">News</Link></li>
              <li><Link href="/press-releases" className="hover:text-white">Press Releases</Link></li>
              <li><Link href="/jobs" className="hover:text-white">Jobs</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-400">Get involved</div>
            <ul className="mt-3 space-y-2">
              <li><Link href="/submit" className="hover:text-white">Submit a listing</Link></li>
              <li><Link href="/signup" className="hover:text-white">Create an account</Link></li>
              <li><Link href="/login" className="hover:text-white">Log in</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-brand-800 pt-6 text-xs text-brand-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span>{SITE.domain}</span>
        </div>
      </div>
    </footer>
  );
}
