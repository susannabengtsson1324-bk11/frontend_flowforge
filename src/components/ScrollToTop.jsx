import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const RETRY_MS = 50;
const MAX_WAIT_MS = 500;

function getHashId(hash) {
  const rawId = hash.slice(1);

  try {
    return decodeURIComponent(rawId);
  } catch {
    return rawId;
  }
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // Preserve browser scroll restoration when navigating back or forward.
    if (navigationType === "POP") return;

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const id = getHashId(hash);
    let timer;
    let waited = 0;

    // The target may render a moment after navigation, so retry briefly.
    const scrollToTarget = () => {
      const target = document.getElementById(id);

      if (!target) {
        waited += RETRY_MS;
        if (waited <= MAX_WAIT_MS) {
          timer = window.setTimeout(scrollToTarget, RETRY_MS);
        }
        return;
      }

      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });

      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    };

    timer = window.setTimeout(scrollToTarget, RETRY_MS);

    return () => window.clearTimeout(timer);
  }, [pathname, hash, navigationType]);

  return null;
}
