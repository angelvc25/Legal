"use client";

import { useEffect, useState, useRef } from "react";
import Reveal from "./Reveal";

interface CounterProps {
  target: number;
}

function Counter({ target }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 20);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [hasStarted, target]);

  return <span ref={ref}>{count}</span>;
}

export default function Metrics() {
  const metrics = [
    { target: 40, label: "Diseños\nAprobados" },
    { target: 30, label: "MVA\nPotencia Instalada" },
    { target: 50, label: "Transformadores\nInstalados" },
    { target: 20, label: "Instalaciones\nIndustriales" },
  ];

  return (
    <div className="container">
      <Reveal animation="reveal-up">
        <div className="metrics-bar">
          {metrics.map((metric, index) => (
            <div key={index} style={{ display: 'contents' }}>
              <div className="metric-item">
                <div className="m-value">+<Counter target={metric.target} /></div>
                <span className="m-label" style={{ whiteSpace: 'pre-line' }}>{metric.label}</span>
              </div>
              {index < metrics.length - 1 && <div className="m-divider"></div>}
            </div>
          ))}
        </div>
      </Reveal>
      
      <Reveal animation="reveal-up">
        <section className="cta-banner" style={{ marginTop: '60px', borderRadius: '12px' }}>
          <div className="container text-center">
            <h2>¿Necesita desarrollar una subestación eléctrica?</h2>
            <a href="#contacto" className="btn-dark">Contactar Ingeniero &gt;</a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
