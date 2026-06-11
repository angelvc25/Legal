"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <Link href="#inicio" className="logo" onClick={() => setMenuOpen(false)}>
            <Image
              src="/logos/logo.png"
              alt="Energy Proyec Logo"
              width={200}
              height={200}
              className="h-20 w-auto object-contain"
              priority
            />
          </Link>
          <nav className="footer-nav">
            <Link href="#inicio">Inicio</Link>
            <Link href="#servicios">Servicios</Link>
            <Link href="#proyectos">Proyectos</Link>
            <Link href="#contacto">Contacto</Link>
          </nav>
          <p className="copyright">&copy; {year} ENERGY PROYEC. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
