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
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-neutral-900">
          InfoVibe<span className="text-blue-600">X</span>
        </Link>
        <nav className="hidden gap-6 text-sm font-medium text-neutral-700 sm:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-blue-600">
              {item.label}
            </Link>
          ))}
          {isAdmin && (
            <Link href="/admin" className="hover:text-blue-600">
              Admin
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-3 text-sm font-medium">
          {user ? (
            <>
              <Link href="/submit" className="rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                Submit
              </Link>
              <Link href="/account" className="text-neutral-700 hover:text-blue-600">
                Account
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="text-neutral-700 hover:text-blue-600">
                Log in
              </Link>
              <Link href="/signup" className="rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 sm:hidden">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-blue-600">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
