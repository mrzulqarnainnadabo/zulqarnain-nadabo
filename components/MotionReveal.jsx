"use client";
import { useEffect, useRef } from "react";
export default function MotionReveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.dataset.ready = "true";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { node.dataset.visible = "true"; return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { node.dataset.visible = "true"; observer.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <article ref={ref} className={`v3-reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` }}>{children}</article>;
}