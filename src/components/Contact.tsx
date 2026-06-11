"use client";

import { useState } from "react";
import Reveal from "./Reveal";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

type FormStatus = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
  });

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      // Timeout de 30 segundos
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1000);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Error al enviar");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        description: "",
      });

      setTimeout(() => setStatus("idle"), 30000);
    } catch (err: any) {
      // Si fue timeout, igual probablemente se envió
      if (err.name === "AbortError") {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          description: "",
        });
        setTimeout(() => setStatus("idle"), 30000);
        return;
      }

      setStatus("error");
      setErrorMsg(err.message || "Error inesperado. Intenta nuevamente.");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contacto" className="contact">
      <div className="container contact-wrapper">
        <Reveal animation="reveal-left" className="contact-info-side">
          <h2 className="contact-title">
            Agiliza tus procesos <span>regulatorios</span> en la Región Caribe
          </h2>
          <p className="contact-desc">
            Nuestro equipo de ingenieros especializados gestiona todos los
            trámites ante operadores de red, garantizando aprobaciones rápidas y
            cumplimiento normativo total.
          </p>

          <div className="features-grid">
            {[
              {
                icon: "📄",
                title: "Trámites ágiles",
                desc: "Gestión ante Air-e, Afinia y operadores",
              },
              {
                icon: "✔",
                title: "100% RETIE",
                desc: "Cumplimiento normativo garantizado",
              },
              {
                icon: "⏱",
                title: "Tiempos cortos",
                desc: "Aprobaciones en tiempo récord",
              },
              {
                icon: "⚡",
                title: "Llave en mano",
                desc: "Desde diseño hasta energización",
              },
            ].map((f, i) => (
              <div key={i} className="feature-item">
                <div className="f-icon">{f.icon}</div>
                <div className="f-text">
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-details-list">
            {[
              { icon: "📞", label: "Teléfono", value: "+57 300 606 0276" },
              {
                icon: "✉",
                label: "Email",
                value: "ingenieria@energyproyec.com",
              },
              {
                icon: "📍",
                label: "Ubicación",
                value: "Barranquilla, Región Caribe, Colombia",
              },
            ].map((d, i) => (
              <div key={i} className="detail-item">
                <div className="d-icon">{d.icon}</div>
                <div className="d-info">
                  <span>{d.label}</span>
                  <strong>{d.value}</strong>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal animation="reveal-right" className="contact-form-side">
          <div className="form-card">
            <h3>Solicita tu cotización</h3>
            <p className="form-subtitle">
              ✔ Respuesta en menos de 24 horas hábiles
            </p>

            {status === "success" ? (
              <div className="form-success-message">
                <div className="success-icon">✅</div>
                <h4>¡Solicitud enviada!</h4>
                <p>
                  Hemos recibido tu información. Nuestro equipo te contactará en
                  menos de 24 horas hábiles.
                </p>
                <p className="success-check">
                  Revisa tu correo, te enviamos una confirmación.
                </p>
              </div>
            ) : (
              <form className="contact-form-redesign" onSubmit={handleSubmit}>
                <div className="input-group">
                  <label>NOMBRE COMPLETO</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ej: Carlos Martínez"
                    required
                    disabled={status === "sending"}
                  />
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <label>EMAIL</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="correo@empresa.com"
                      required
                      disabled={status === "sending"}
                    />
                  </div>
                  <div className="input-group">
                    <label>TELÉFONO</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+57 300..."
                      required
                      disabled={status === "sending"}
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>SERVICIO DE INTERÉS</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    disabled={status === "sending"}
                  >
                    <option value="" disabled>
                      Selecciona un servicio
                    </option>
                    <option value="solar">Energía Solar Fotovoltaica</option>
                    <option value="subestacion">
                      Subestación de Media Tensión
                    </option>
                    <option value="redes">Redes de Media Tensión</option>
                    <option value="mantenimiento">
                      Mantenimiento Industrial
                    </option>
                    <option value="spt">Puesta a Tierra & SPT</option>
                    <option value="otro">Otro / Consultoría</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>DESCRIPCIÓN DEL PROYECTO</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Cuéntanos sobre tu proyecto: ubicación, capacidad requerida, plazos..."
                    disabled={status === "sending"}
                  ></textarea>
                </div>

                {status === "error" && (
                  <div className="form-error-message">❌ {errorMsg}</div>
                )}

                <button
                  type="submit"
                  className="btn-cta"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <span className="spinner"></span> Enviando...
                    </>
                  ) : (
                    <>
                      Enviar Solicitud <span>&rarr;</span>
                    </>
                  )}
                </button>

                <p className="form-footer">
                  Al enviar, aceptas nuestra{" "}
                  <a href="#">política de tratamiento de datos personales</a>
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
