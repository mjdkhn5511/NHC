import React, { useEffect, useRef, useState } from "react";

interface DeferredSectionProps {
  children: React.ReactNode;
  minHeightClass?: string;
  rootMargin?: string;
}

/**
 * Defers mounting (and therefore dynamic import() requests) for below-the-fold
 * React.lazy sections until the user scrolls close to them.
 * Keeps a reserved min-height placeholder to prevent layout shifts (CLS = 0).
 */
export const DeferredSection: React.FC<DeferredSectionProps> = ({
  children,
  minHeightClass = "min-h-[420px]",
  rootMargin = "350px 0px",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount, rootMargin]);

  if (shouldMount) {
    return <>{children}</>;
  }

  return <div ref={ref} className={`w-full ${minHeightClass}`} aria-hidden="true" />;
};
