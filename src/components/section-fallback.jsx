import { Skeleton } from "./ui/skeleton.jsx";

// Placeholder shown while a lazy-loaded section is loading.
// The height now lives in CSS (.section-fallback__block), so there is no
// inline style. `label` is read out by screen readers.
export default function SectionFallback({ label }) {
  return (
    <div role="status" aria-busy="true" className="section-fallback">
      <span className="sr-only">{label}</span>
      <Skeleton className="section-fallback__title" />
      <Skeleton className="section-fallback__block" />
    </div>
  );
}
