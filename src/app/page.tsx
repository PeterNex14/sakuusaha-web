export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <section className="max-w-xl w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          SakuUsaha Owner Dashboard
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
          Workspace Ready
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          The independent Next.js owner dashboard is initialized and ready for
          Slice 1 (authentication, multi-business switcher, and owner staff
          management).
        </p>
      </section>
    </main>
  );
}
