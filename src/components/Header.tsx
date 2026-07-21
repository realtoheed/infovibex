import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const NAV = [
  { href: "/news", label: "News" },
  { href: "/press-releases", label: "Press Releases" },
  { href: "/jobs", label: "Jobs" },
];

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isAdmin = false;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    isAdmin = profile?.role === "admin";
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="hidden border-b border-neutral-100 bg-brand-950 sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 text-xs font-medium text-brand-200">
          <span>Press Releases &middot; News &middot; Jobs — reviewed before publishing</span>
          <span>
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-serif text-2xl font-semibold tracking-tight text-brand-950">
          InfoVibe<span className="text-accent-600">X</span>
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-neutral-700 sm:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b-2 border-transparent pb-1 transition hover:border-accent-500 hover:text-brand-800"
            >
              {item.label}
            </Link>
          ))}
          {isAdmin && (
            <Link href="/admin" className="border-b-2 border-transparent pb-1 transition hover:border-accent-500 hover:text-brand-800">
              Admin
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3 text-sm font-medium">
          {user ? (
            <>
              <Link
                href="/submit"
                className="rounded-md bg-brand-800 px-4 py-2 text-white shadow-sm transition hover:bg-brand-900"
              >
                Submit
              </Link>
              <Link href="/account" className="hidden text-neutral-700 hover:text-brand-800 sm:inline">
                Account
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="text-neutral-700 hover:text-brand-800">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-md bg-brand-800 px-4 py-2 text-white shadow-sm transition hover:bg-brand-900"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 sm:hidden">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-brand-800">
            {item.label}
          </Link>
        ))}
        {user && (
          <Link href="/account" className="whitespace-nowrap hover:text-brand-800">
            Account
          </Link>
        )}
      </nav>
    </header>
  );
}
