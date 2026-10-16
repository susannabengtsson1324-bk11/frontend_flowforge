import { Skeleton } from "./ui/skeleton.jsx";

export default function SectionFallback({ label }) {
  return (
    <div role="status" aria-busy="true" className="section-fallback">
      <span className="sr-only">{label}</span>
      <Skeleton className="section-fallback__title" />
      <Skeleton className="section-fallback__block" />
    </div>
  );
}
