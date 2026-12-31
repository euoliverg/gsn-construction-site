import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

/** Renders children only when the placeholder gets near the viewport (keeps heavy chunks off the critical path). */
export default function Deferred({ children, margin = "800px" }: { children: ReactNode; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setShow(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return <div ref={ref}>{show && <Suspense fallback={null}>{children}</Suspense>}</div>;
}
