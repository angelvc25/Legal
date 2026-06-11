"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Orchestration from script.js
    const readyTimer = setTimeout(() => {
      setReady(true);
    }, 400);

    const visibleTimer = setTimeout(() => {
      setVisible(true);
    }, 1400); // 400ms + 1000ms

    return () => {
      clearTimeout(readyTimer);
      clearTimeout(visibleTimer);
    };
  }, []);

  return (
    <section id="inicio" className={`hero ${ready ? "ready" : ""}`}>
      <div className="container">
        <div className={`hero-content ${visible ? "visible" : ""}`}>
          <h1>Generamos <span className="text-orange-500">Confianza</span>, trabajando<br />con <span className="text-orange-500">Energía</span></h1>
          <span className="sub-heading">Subestaciones 13.2 kV y 34.5 kV</span>
          <p>
            Gestión y ejecución de proyectos de infraestructura eléctrica industrial, construcción y mantenimiento de SUBESTACIONES ELECTRICAS <span className="text-blue-500">13.200V y 34.500V</span>, con agilidad en los procesos regulatorios relacionados con el operador de red de energía de la región caribe
          </p>
          <div className="hero-buttons">
            <a href="#contacto" className="btn-primary">Solicitar Asesoria Técnica</a>
            <a href="#proyectos" className="btn-secondary">Ver Proyectos</a>
          </div>
        </div>
      </div>
    </section>
  );
}
