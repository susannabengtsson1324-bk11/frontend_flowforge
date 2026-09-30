import { Link, useLocation } from "react-router-dom";

export default function PageNotFound() {
  const { pathname } = useLocation();

  let pageName;
  try {
    pageName = decodeURIComponent(pathname.replace(/^\/+/, "")) || "unknown";
  } catch {
    pageName = pathname.replace(/^\/+/, "") || "unknown";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="w-full max-w-md space-y-6 text-center">
        <div className="space-y-2">
          <h1 className="text-7xl font-light text-slate-300">404</h1>
          <div className="mx-auto h-0.5 w-16 bg-slate-200" />
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-medium text-slate-800">
            Page not found
          </h2>
          <p className="leading-relaxed text-slate-600">
            The page{" "}
            <span className="font-medium text-slate-700">“{pageName}”</span>{" "}
            could not be found.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
        >
          Go home
        </Link>
      </section>
    </main>
  );
}