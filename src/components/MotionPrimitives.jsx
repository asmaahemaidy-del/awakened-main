import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

/**
 * Lightweight IntersectionObserver hook replacing framer-motion's useInView
 * so initial page loads avoid shipping the runtime animation library.
 */
export function useInViewOnce(ref, rootMargin = "-60px") {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, inView]);

  return inView;
}

export function AmbientOrb({ className = "", style, duration = 14, delay = 0 }) {
  return (
    <div
      data-aw-anim=""
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        ...style,
        animation: `aw-float-orb ${duration}s ease-in-out ${delay}s infinite`,
        willChange: "transform",
      }}
    />
  );
}

export function SageLine({ className }) {
  const ref = useRef(null);
  const inView = useInViewOnce(ref, "-80px");
  const { lang } = useLanguage();

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <div
        data-aw-anim=""
        style={{
          height: 1,
          background: "var(--brand-sage-mid)",
          transformOrigin: lang === "ar" ? "right" : "left",
          transform: inView ? "scaleX(1)" : "scaleX(0)",
          transition: "transform 1.2s ease-out",
        }}
      />
    </div>
  );
}

export function Reveal({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInViewOnce(ref, "-60px");

  return (
    <div
      ref={ref}
      data-aw-anim=""
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 24px, 0)",
        transition: `opacity 0.7s ease-out ${delay}s, transform 0.7s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
