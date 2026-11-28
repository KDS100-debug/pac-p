"use client";

export default function SchoolAdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-[50vh] place-items-center p-6">
      <section role="alert" className="max-w-lg rounded-xl border border-red-200 bg-white p-6 text-center">
        <h1 className="font-bold text-slate-900">School workspace failed to load</h1>
        <p className="mt-2 text-sm text-slate-600">The page encountered an error. Please try again.</p>
        <button onClick={reset} className="mt-4 h-10 rounded-lg bg-[#166534] px-4 text-sm font-bold text-white hover:bg-[#14532d]">Try again</button>
      </section>
    </main>
  );
}
