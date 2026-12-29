import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./styles.module.css";

/**
 * Topographic contours pinned to the bottom-right of the viewport, as in
 * gc-home. Content scrolls over them; an Earth glow follows the pointer.
 */
export default function HomeContours(): JSX.Element | null {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hide = () => el.classList.remove(styles.illuminated);
    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return hide();
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      el.classList.toggle(styles.illuminated, inside);
      if (!inside) return;
      // The contours are flipped vertically, so flip the glow position too.
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${rect.height - y}px`);
    };

    window.addEventListener("pointermove", follow);
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [mounted]);

  if (!mounted) return null;
  return createPortal(
    <div ref={ref} aria-hidden="true" className={styles.contours} />,
    document.body,
  );
}
