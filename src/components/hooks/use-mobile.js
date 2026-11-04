import { useSyncExternalStore } from "react";

/* One breakpoint for the whole app. Below 768px the sidebar becomes a sheet.
   Import MOBILE_QUERY wherever JavaScript needs the same breakpoint,
   instead of writing "(max-width: 767px)" by hand. */
export const MOBILE_BREAKPOINT = 768;
export const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

/* React calls this once and re-reads the value whenever the query changes. */
function subscribe(onChange) {
  const mediaQuery = window.matchMedia(MOBILE_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

/* Only used if the app is ever rendered on a server, where there is no window. */
function getServerSnapshot() {
  return false;
}

/* true below 768px window width. Correct from the very first render,
   so nothing flashes in its desktop layout on a phone.
   For the window only: component layouts use container queries in CSS. */
export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
