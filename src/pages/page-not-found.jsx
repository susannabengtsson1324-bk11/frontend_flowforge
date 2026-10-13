import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const COPY = {
  en: {
    title: "Page not found",
    before: "The page",
    after: "could not be found.",
    unknown: "unknown",
    home: "Go home",
    back: "Go back",
  },
  sv: {
    title: "Sidan hittades inte",
    before: "Sidan",
    after: "kunde inte hittas.",
    unknown: "okänd",
    home: "Till startsidan",
    back: "Gå tillbaka",
  },
};

export default function PageNotFound({ language = "en" }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const copy = COPY[language] ?? COPY.en;

  let pageName;
  try {
    pageName = decodeURIComponent(pathname.replace(/^\/+/, ""));
  } catch {
    pageName = pathname.replace(/^\/+/, "");
  }
  pageName = pageName || copy.unknown;

  useEffect(() => {
    const previous = document.title;
    // Same "Name – FlowForge" pattern as the other pages.
    document.title = `${copy.title} – FlowForge`;

    return () => {
      document.title = previous;
    };
  }, [copy.title]);

  // React Router stores the in-app history position in history.state.idx.
  const canGoBack = (window.history.state?.idx ?? 0) > 0;

  return (
    <main className="page-not-found">
      <section className="page-not-found__card">
        <p className="page-not-found__code" aria-hidden="true">
          404
        </p>
        <h1 className="page-not-found__title">{copy.title}</h1>
        <p className="page-not-found__text">
          {copy.before}{" "}
          <span className="page-not-found__path">“{pageName}”</span>{" "}
          {copy.after}
        </p>

        <div className="page-not-found__actions">
          {/* Going to another page is a link, not a button. */}
          <Link
            to="/"
            className="page-not-found__button page-not-found__button--primary"
          >
            {copy.home}
          </Link>
          {canGoBack && (
            <button
              type="button"
              className="page-not-found__button"
              onClick={() => navigate(-1)}
            >
              {copy.back}
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
