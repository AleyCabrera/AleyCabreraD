// src/data/education.ts
import type { CertificationItem, EducationItem } from "@/types/portfolio";

export const education: EducationItem[] = [
  {
    date: "Titulado · 2026",
    title: "Tecnólogo en Análisis y Desarrollo de Software",
    institution: "SENA",
  },
  {
    date: "En curso",
    title: "Ingeniería de Software",
    institution: "Tecnológica del Oriente",
    detail: "7.º de 8 semestres",
  },
  {
    date: "En curso",
    title: "Técnico Profesional en Mantenimiento Electrónico Industrial",
    institution: "IUB",
    detail: "Ciclo propedéutico de Ingeniería Mecatrónica · graduación prevista agosto 2027",
  },
  {
    date: "Titulado · 2011",
    title: "Tecnólogo en Obras Civiles",
    institution: "SENA",
  },
];

// Resumen para la sección de inicio
export const certifications =
  "Ciberseguridad (Universidad de los Andes · Coursera) · Soporte de TI de Google · Ciberseguridad profesional de Google";

// Detalle para la página /certificaciones
export const certificationsList: CertificationItem[] = [
  {
    id: "ciberseguridad-uniandes",
    title: "Ciberseguridad",
    issuer: "Universidad de los Andes",
    platform: "Coursera",
    date: "2025",
    credentialUrl: "#", // reemplaza con tu URL de verificación de Coursera
    description:
      "Fundamentos de seguridad de la información, gestión de riesgos, criptografía aplicada y controles de acceso.",
  },
  {
    id: "soporte-ti-google",
    title: "Soporte de TI de Google",
    issuer: "Google",
    platform: "Coursera",
    date: "2024",
    credentialUrl: "#",
    description:
      "Sistemas operativos, redes, administración de sistemas, resolución de problemas y servicio al usuario.",
  },
  {
    id: "ciberseguridad-profesional-google",
    title: "Ciberseguridad profesional de Google",
    issuer: "Google",
    platform: "Coursera",
    date: "2025",
    credentialUrl: "#",
    description:
      "Análisis de redes, seguridad en la nube, gestión de incidentes y respuesta ante amenazas.",
  },
];