"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // Intersection Observer for active menu items
    const sections = ["inicio", "servicios", "proyectos", "contacto"];
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px", // Adjust to trigger when center of section is visible
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    // Initial reveal timeout from original script.js
    const timer = setTimeout(() => {
      setVisible(true);
    }, 1400); // 400ms initial + 1000ms hero transition

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <header id="navbar" className={`${scrolled ? "scrolled" : ""} ${visible ? "visible" : ""}`}>
      <div className="container nav-container">
        <Link href="#inicio" className="logo" onClick={() => setMenuOpen(false)}>
          <Image
            src="/logos/logo.png"
            alt="EnergyProyec Logo"
            width={200}
            height={50}
            className="h-10 w-auto object-contain"

            priority
          />
        </Link>
        <nav id="nav-links" className={menuOpen ? "active" : ""}>
          <Link 
            href="#inicio" 
            className={activeSection === "inicio" ? "active" : ""} 
            onClick={() => { setMenuOpen(false); setActiveSection("inicio"); }}
          >
            Inicio
          </Link>
          <Link 
            href="#servicios" 
            className={activeSection === "servicios" ? "active" : ""}
            onClick={() => { setMenuOpen(false); setActiveSection("servicios"); }}
          >
            Servicios
          </Link>
          <Link 
            href="#proyectos" 
            className={activeSection === "proyectos" ? "active" : ""}
            onClick={() => { setMenuOpen(false); setActiveSection("proyectos"); }}
          >
            Proyectos
          </Link>
          <Link 
            href="#contacto" 
            className={activeSection === "contacto" ? "active" : ""}
            onClick={() => { setMenuOpen(false); setActiveSection("contacto"); }}
          >
            Contacto
          </Link>
        </nav>
        <span
          className="nav-menu-icon"
          id="menu-toggle"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen(!menuOpen)}
          dangerouslySetInnerHTML={{ __html: menuOpen ? "&#10005;" : "&#8801;" }}
        >
        </span>
      </div>
    </header>
  );
}
