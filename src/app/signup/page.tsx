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
      <h1 className="font-serif text-2xl font-semibold text-brand-950">Create an account</h1>
      {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <form action={signup} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Full name
          <input name="full_name" type="text" required className="field-input" />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Email
          <input name="email" type="email" required className="field-input" />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
          Password
          <input name="password" type="password" required minLength={6} className="field-input" />
        </label>
        <button type="submit" className="mt-2 rounded-md bg-brand-800 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-brand-900">
          Sign up
        </button>
      </form>
      <p className="mt-4 text-sm text-neutral-600">
        Already have an account? <Link href="/login" className="text-brand-600 underline hover:text-brand-800">Log in</Link>
      </p>
    </div>
  );
}
