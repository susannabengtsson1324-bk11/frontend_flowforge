import { Skeleton } from "./UI/skeleton.jsx";

export default function SectionFallback({ label, height = "16rem" }) {
  return (
    <div role="status" aria-busy="true" className="section-fallback">
      <span className="sr-only">{label}</span>
      <Skeleton className="section-fallback__title" />
      <Skeleton className="section-fallback__block" style={{ height }} />
    </div>
  );
}
