"use client";

import Reveal from "./Reveal";

const services = [
  {
    title: "Diseño Electrico",
    desc: "Diseños electricos, mantenimientos y malla de puesta a tierra.",
    img: "/images/servicio1.jpg",
  },
  {
    title: "Construcción",
    desc: "Construcción de subestaciones electricas y redes de media tensión.",
    img: "/images/servicio2.jpg",
  },
  {
    title: "Mantenimiento",
    desc: "Mantenimiento proyectos y diseños en media tensión.",
    img: "/images/servicio3.jpg",
  },
  {
    title: "Instalaciones Industriales",
    desc: "Acometidas, tableros y montajes eléctricos para industria.",
    img: "/images/servicio4.png",
  },
  {
    title: "Diseño Especializado",
    desc: "Cálculos de carga, apantallamiento y diseño de redes.",
    img: "/images/servicio5.png",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="services-section">
      <div className="container">
        <Reveal animation="reveal-up">
          <div className="section-header">
            <div className="header-line"></div>
            <h2 className="section-title">Nuestros Servicios</h2>
            <div className="header-line"></div>
          </div>
        </Reveal>

        <div className="services-grid">
          {services.map((service, index) => (
            <Reveal key={index} animation="reveal-up" delay={index + 1}>
              <div className="service-card">
                <div 
                  className="service-img" 
                  style={{ backgroundImage: `url('${service.img}')` }}
                ></div>
                <div className="service-info">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <div className="card-deco"></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
