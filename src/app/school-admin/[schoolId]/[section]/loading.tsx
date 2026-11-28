export default function SchoolAdminLoading() {
  return (
    <main aria-label="Loading school workspace" className="min-h-screen animate-pulse p-4 sm:p-7">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 h-12 w-64 rounded-lg bg-slate-200" />
        <div className="mb-5 h-20 rounded-xl bg-slate-200" />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => <div key={index} className="h-28 rounded-xl bg-slate-200" />)}
        </div>
      </div>
    </main>
  );
}
