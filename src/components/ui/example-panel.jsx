import { useRef } from "react";
import { useSize } from "../hooks/use-size.jsx";

export function ExamplePanel() {
  const panelRef = useRef(null);
  const size = useSize(panelRef);

  return (
    <section ref={panelRef}>
      {size && (
        <p>
          Panel size: {Math.round(size.width)} × {Math.round(size.height)} px
        </p>
      )}
    </section>
  );
}
