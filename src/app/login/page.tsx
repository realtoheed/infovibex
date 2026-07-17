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
      <h1 className="text-2xl font-bold text-neutral-900">Log in</h1>
      {message && <p className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">{message}</p>}
      {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form action={login} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Email
          <input name="email" type="email" required className="rounded-md border border-neutral-300 px-3 py-2" />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Password
          <input name="password" type="password" required className="rounded-md border border-neutral-300 px-3 py-2" />
        </label>
        <button type="submit" className="mt-2 rounded-full bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
          Log in
        </button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">
        No account? <Link href="/signup" className="text-blue-600 underline">Sign up</Link>
      </p>
    </div>
  );
}
