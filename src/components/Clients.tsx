"use client";

import Image from "next/image";
import Reveal from "./Reveal";

const logos = [
  "alfresco.png",
  "banapol-del-caribe.png",
  "banco-general.png",
  "bojanini.png",
  "castellon.png",
  "cryo-gas.png",
  "dream-foods-caribe.png",
  "ecoalloyss.png",
  "fruselva.png",
  "gerfor.png",
  "grupodistri.png",
  "la-cayena.png",
  "logo-fotopromocion.png",
  "logo-storia.png",
  "marriott.png",
  "nativo-foods.png",
  "optima.png",
  "palermo.png",
  "peralta-perfileria.png",
  "sabi.png",
  "sigma-steel.png",
  "waston-colombia.png",
  "zofrancar.png",
];

export default function Clients() {
  return (
    <section id="clientes" className="clients-section">
      <div className="container">
        <Reveal animation="reveal-up">
          <div className="section-header">
            <div className="header-line"></div>
            <h2 className="section-title">Empresas que confían en nosotros</h2>
            <div className="header-line"></div>
          </div>
        </Reveal>

        <div className="clients-grid">
          {logos.map((logo, index) => (
            <Reveal key={index} animation="reveal-up" delay={(index % 5) + 1}>
              <div className="client-card">
                <Image
                  src={`/logos/${logo}`}
                  alt={`Logo empresa ${index + 1}`}
                  width={150}
                  height={80}
                  className="client-logo"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
