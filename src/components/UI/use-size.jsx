import { useEffect, useState } from "react";

export function useSize(elementRef) {
  const [size, setSize] = useState(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const updateSize = () => {
      const { width, height } = element.getBoundingClientRect();
      setSize({ width, height });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(element);

    return () => observer.disconnect();
  }, [elementRef]);

  return size;
}