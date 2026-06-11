import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Rechazar GET (prefetch del navegador)
export async function GET() {
  return NextResponse.json(
    { error: "Usa POST para enviar el formulario" },
    { status: 405 },
  );
}

export async function POST(req: NextRequest) {
  try {
    // Validar que venga body
    const text = await req.text();

    if (!text || text.trim() === "") {
      return NextResponse.json({ error: "Body vacío" }, { status: 400 });
    }

    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
    }

    const { name, email, phone, service, description } = body;

    // ... todo lo demás queda EXACTAMENTE igual desde aquí ...

    // Validación
    if (!name || !email || !phone || !service) {
      return NextResponse.json(
        { error: "Todos los campos obligatorios deben ser completados" },
        { status: 400 },
      );
    }

    const serviceLabels: Record<string, string> = {
      solar: "Energía Solar Fotovoltaica",
      subestacion: "Subestación de Media Tensión",
      redes: "Redes de Media Tensión",
      mantenimiento: "Mantenimiento Industrial",
      spt: "Puesta a Tierra & SPT",
      otro: "Otro / Consultoría",
    };

    const serviceName = serviceLabels[service] || service;
    const now = new Date().toLocaleString("es-CO", {
      timeZone: "America/Bogota",
      dateStyle: "full",
      timeStyle: "short",
    });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // ============ EMAIL PARA EL EQUIPO COMERCIAL ============
    const htmlComercial = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin:0; padding:0; background-color:#f4f5f7; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7; padding: 40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
              
              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 32px 40px; text-align: center;">
                  <h1 style="color:#f5a623; margin:0; font-size:22px; font-weight:700; letter-spacing:1px;">
                    ⚡ ENERGY PROYEC S.A.S.
                  </h1>
                  <p style="color:#a0aec0; margin:8px 0 0; font-size:13px; letter-spacing:0.5px;">
                    NUEVA SOLICITUD DE COTIZACIÓN
                  </p>
                </td>
              </tr>

              <!-- Badge -->
              <tr>
                <td style="padding: 24px 40px 0;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="background-color:#fff8e1; border-left:4px solid #f5a623; padding:12px 16px; border-radius:0 8px 8px 0;">
                        <p style="margin:0; color:#b7791f; font-size:14px; font-weight:600;">
                          📋 Se ha recibido una nueva solicitud desde el sitio web
                        </p>
                        <p style="margin:4px 0 0; color:#975a16; font-size:12px;">
                          ${now}
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

      <!-- Datos del cliente -->
<tr>
  <td style="padding: 24px 40px;">
    <h2 style="color:#1a1a2e; font-size:16px; margin:0 0 16px; padding-bottom:8px; border-bottom:2px solid #f5a623;">
      Datos del Cliente
    </h2>
    <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px; border-collapse:collapse;">
      <tr>
        <td style="padding:12px 16px; color:#718096; width:140px; vertical-align:top;">👤 Nombre:</td>
        <td style="padding:12px 16px; color:#1a202c; font-weight:600;">${name}</td>
      </tr>
      <tr style="background-color:#f9fafb;">
        <td style="padding:12px 16px; color:#718096; vertical-align:top;">✉️ Email:</td>
        <td style="padding:12px 16px; color:#1a202c; font-weight:600;">
          <a href="mailto:${email}" style="color:#2b6cb0; text-decoration:none;">${email}</a>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px; color:#718096; vertical-align:top;">📞 Teléfono:</td>
        <td style="padding:12px 16px; color:#1a202c; font-weight:600;">
          <a href="tel:${phone}" style="color:#2b6cb0; text-decoration:none;">${phone}</a>
        </td>
      </tr>
      <tr style="background-color:#f9fafb;">
        <td style="padding:12px 16px; color:#718096; vertical-align:top;">⚡ Servicio:</td>
        <td style="padding:12px 16px;">
          <span style="background-color:#f5a623; color:#1a1a2e; padding:4px 12px; border-radius:20px; font-size:13px; font-weight:600;">
            ${serviceName}
          </span>
        </td>
      </tr>
    </table>
  </td>
</tr>

              <!-- Descripción del proyecto -->
              ${
                description
                  ? `
              <tr>
                <td style="padding: 0 40px 24px;">
                  <h2 style="color:#1a1a2e; font-size:16px; margin:0 0 12px; padding-bottom:8px; border-bottom:2px solid #f5a623;">
                    Descripción del Proyecto
                  </h2>
                  <div style="background-color:#f7fafc; border:1px solid #e2e8f0; border-radius:8px; padding:16px; font-size:14px; color:#4a5568; line-height:1.6;">
                    ${description.replace(/\n/g, "<br>")}
                  </div>
                </td>
              </tr>
              `
                  : ""
              }

              <!-- Acciones rápidas -->
              <tr>
                <td style="padding: 0 40px 32px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td align="center" style="padding-right:8px;">
                        <a href="mailto:${email}?subject=Re: Cotización ${serviceName} - Energy Proyec" 
                           style="display:inline-block; background-color:#1a1a2e; color:#ffffff; padding:12px 24px; border-radius:8px; text-decoration:none; font-size:14px; font-weight:600;">
                          ✉️ Responder por Email
                        </a>
                      </td>
                      <td align="center" style="padding-left:8px;">
                        <a href="https://wa.me/57${phone.replace(/\D/g, "").replace(/^57/, "")}?text=Hola ${encodeURIComponent(name)}, gracias por contactar a Energy Proyec. Recibimos tu solicitud sobre ${encodeURIComponent(serviceName)}." 
                           style="display:inline-block; background-color:#25d366; color:#ffffff; padding:12px 24px; border-radius:8px; text-decoration:none; font-size:14px; font-weight:600;">
                          💬 WhatsApp
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color:#f7fafc; padding:20px 40px; text-align:center; border-top:1px solid #e2e8f0;">
                  <p style="margin:0; color:#a0aec0; font-size:12px;">
                    Este mensaje fue generado automáticamente desde
                    <a href="https://energyproyec.com" style="color:#f5a623; text-decoration:none;">energyproyec.com</a>
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    `;

    // ============ EMAIL DE CONFIRMACIÓN PARA EL CLIENTE ============
    const htmlCliente = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin:0; padding:0; background-color:#f4f5f7; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7; padding: 40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
              
              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 32px 40px; text-align: center;">
                  <h1 style="color:#f5a623; margin:0; font-size:22px; font-weight:700;">
                    ⚡ ENERGY PROYEC S.A.S.
                  </h1>
                  <p style="color:#e2e8f0; margin:8px 0 0; font-size:14px;">
                    Soluciones Eléctricas de Alta Tensión
                  </p>
                </td>
              </tr>

              <!-- Contenido -->
              <tr>
                <td style="padding: 32px 40px;">
                  <h2 style="color:#1a1a2e; font-size:20px; margin:0 0 8px;">
                    ¡Hola ${name.split(" ")[0]}! 👋
                  </h2>
                  <p style="color:#4a5568; font-size:15px; line-height:1.7; margin:0 0 24px;">
                    Hemos recibido tu solicitud de cotización para 
                    <strong style="color:#f5a623;">${serviceName}</strong>. 
                    Nuestro equipo de ingenieros la revisará y te contactará en un plazo máximo de 
                    <strong>24 horas hábiles</strong>.
                  </p>

                  <!-- Resumen -->
                  <div style="background-color:#f7fafc; border-radius:8px; padding:20px; margin-bottom:24px; border:1px solid #e2e8f0;">
                    <h3 style="color:#1a1a2e; font-size:14px; margin:0 0 12px; text-transform:uppercase; letter-spacing:1px;">
                      Resumen de tu solicitud
                    </h3>
                    <table width="100%" style="font-size:14px;">
                      <tr>
                        <td style="padding:6px 0; color:#718096;">Servicio:</td>
                        <td style="padding:6px 0; color:#1a202c; font-weight:600; text-align:right;">${serviceName}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0; color:#718096;">Fecha:</td>
                        <td style="padding:6px 0; color:#1a202c; font-weight:600; text-align:right;">${now}</td>
                      </tr>
                    </table>
                  </div>

                  <!-- CTA WhatsApp -->
                  <div style="text-align:center; margin-bottom:24px;">
                    <p style="color:#4a5568; font-size:14px; margin:0 0 12px;">
                      ¿Necesitas una respuesta más rápida?
                    </p>
                    <a href="https://wa.me/573006060276?text=Hola, acabo de enviar una solicitud desde el sitio web sobre ${encodeURIComponent(serviceName)}." 
                       style="display:inline-block; background-color:#25d366; color:#ffffff; padding:14px 32px; border-radius:8px; text-decoration:none; font-size:15px; font-weight:600;">
                      💬 Escríbenos por WhatsApp
                    </a>
                  </div>

                  <hr style="border:none; border-top:1px solid #e2e8f0; margin:24px 0;">

                  <p style="color:#718096; font-size:13px; line-height:1.6; margin:0;">
                    <strong>Energy Proyec S.A.S.</strong><br>
                    📍 Barranquilla, Región Caribe, Colombia<br>
                    📞 +57 300 606 0276<br>
                    ✉️ ingenieria@energyproyec.com
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color:#1a1a2e; padding:20px 40px; text-align:center;">
                  <p style="margin:0; color:#a0aec0; font-size:12px;">
                    © ${new Date().getFullYear()} Energy Proyec S.A.S. — Todos los derechos reservados
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    `;
    console.log("process.env.SMTP_USER", process.env.SMTP_USER);
    await transporter.sendMail({
      from: `"Energy Proyec Web" <${process.env.SMTP_USER}>`,
      to: "comercial@energyproyec.com",
      replyTo: email,
      subject: `⚡ Nueva Cotización: ${serviceName} — ${name}`,
      html: htmlComercial,
    });

    await transporter.sendMail({
      from: `"Energy Proyec S.A.S." <${process.env.SMTP_USER}>`,
      to: email,
      subject: `✔ Recibimos tu solicitud — Energy Proyec`,
      html: htmlCliente,
    });

    return NextResponse.json(
      { message: "Solicitud enviada exitosamente" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error enviando email:", error);
    return NextResponse.json(
      { error: "Error al enviar la solicitud. Intenta nuevamente." },
      { status: 500 },
    );
  }
}
