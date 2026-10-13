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
    <main className="nf">
      <section className="nf__card">
        <p className="nf__code" aria-hidden="true">
          404
        </p>
        <h1 className="nf__title">{copy.title}</h1>
        <p className="nf__text">
          {copy.before} <span className="nf__path">“{pageName}”</span>{" "}
          {copy.after}
        </p>

        <div className="nf__actions">
          {/* Going to another page is a link, not a button. */}
          <Link to="/" className="nf__button nf__button--primary">
            {copy.home}
          </Link>
          {canGoBack && (
            <button
              type="button"
              className="nf__button"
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
