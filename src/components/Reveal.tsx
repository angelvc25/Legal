"use client";

import { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  animation?: "reveal-up" | "reveal-down" | "reveal-left" | "reveal-right";
  delay?: number;
  className?: string;
}

export default function Reveal({ children, animation = "reveal-up", delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const combinedClassName = `reveal ${animation} ${delay ? `reveal-delay-${delay}` : ""} ${className}`;

  return (
    <div ref={ref} className={combinedClassName}>
      {children}
    </div>
  );
}
