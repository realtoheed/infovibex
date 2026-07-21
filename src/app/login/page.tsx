import Link from "next/link";
import { login } from "./actions";

export const metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const { error, message } = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="font-serif text-2xl font-semibold text-brand-950">Log in</h1>
      {message && <p className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">{message}</p>}
      {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form action={login} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Email
          <input name="email" type="email" required className="field-input" />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Password
          <input name="password" type="password" required className="field-input" />
        </label>
        <button type="submit" className="mt-2 rounded-md bg-brand-800 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-brand-900">
          Log in
        </button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">
        No account? <Link href="/signup" className="text-brand-600 underline hover:text-brand-800">Sign up</Link>
      </p>
    </div>
  );
}
