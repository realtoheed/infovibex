import Link from "next/link";
import { signup } from "../login/actions";

export const metadata = { title: "Sign up" };

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-2xl font-bold text-neutral-900">Create an account</h1>
      {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form action={signup} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Full name
          <input name="full_name" type="text" required className="rounded-md border border-neutral-300 px-3 py-2" />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Email
          <input name="email" type="email" required className="rounded-md border border-neutral-300 px-3 py-2" />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Password
          <input name="password" type="password" required minLength={6} className="rounded-md border border-neutral-300 px-3 py-2" />
        </label>
        <button type="submit" className="mt-2 rounded-full bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
          Sign up
        </button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">
        Already have an account? <Link href="/login" className="text-blue-600 underline">Log in</Link>
      </p>
    </div>
  );
}
