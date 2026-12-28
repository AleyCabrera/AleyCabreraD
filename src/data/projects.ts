// src/data/projects.ts
import type { Project } from "@/types/portfolio";

// ✅ Importamos cada imagen como módulo.
// ⚠️ El nombre debe coincidir EXACTAMENTE (mayúsculas) con el archivo en disco.
import vidaproImg from "@/assets/projects/proyecto_de_vida.jpeg";
import pradaImg from "@/assets/projects/prada.jpeg";
import nexusImg from "@/assets/projects/NexusTrack.jpeg";
import ragImg from "@/assets/projects/rag.jpeg";
import fiberfastImg from "@/assets/projects/fiberfast.jpeg";
import quorumImg from "@/assets/projects/quorum.jpeg";

export const projects: Project[] = [
  {
    id: "vida",
    category: "personal",
    status: "proyecto personal",
    title: "Proyecto de vida",
    description: "Es un planificador de metas y objetivos a largo plazo, con seguimiento y evaluación.",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://aleycabrera.github.io/proyecto-de-vida-personal/",
    cta: "Ver caso de estudio",
    image: vidaproImg,        // ✅ variable importada
    imageAlt: "Vista previa del planificador de metas y objetivos personales",
  },
  {
    id: "prada",
    category: "real",
    status: "Cliente real · 2026",
    title: "Portal de clientes y pasarela de pagos",
    description: "Flujo guiado de contratación en cinco pasos: plan, cliente, proyecto, pago y documentos.",
    tags: ["WordPress", "PHP"],
    href: "https://pradaoutsourcing.com/digitalizacion/#planes",
    cta: "Ver caso de estudio",
    image: pradaImg,        // ✅ variable importada
    imageAlt: "Vista previa del portal de clientes y pasarela de pagos",
  },
  {
    id: "nexus",
    category: "personal",
    status: "Proyecto personal",
    title: "NexusTrack IoT",
    description: "Monitoreo de variables con ESP32 y sensores, almacenamiento en Firebase y dashboard web.",
    tags: ["ESP32", "Firebase", "JavaScript"],
    href: "https://github.com/AleyCabrera/NexusTrack_IoT/",
    cta: "Ver repositorio",
    image: nexusImg,        // ✅
    imageAlt: "Vista previa del proyecto NexusTrack IoT",
  },
  {
    id: "rag",
    category: "personal",
    status: "Proyecto personal",
    title: "Agente RAG con IA generativa",
    description: "Consulta de documentación interna en PDF sobre un stack open source con 7 GB de RAM.",
    tags: ["Python", "LangChain", "Streamlit"],
    href: "https://github.com/AleyCabrera/santos-pegasus-agent/",
    cta: "Ver repositorio",
    image: ragImg,          // ✅
    imageAlt: "Vista previa del proyecto Agente RAG con IA generativa",
  },
  {
    id: "fiberfast",
    category: "real",
    status: "Cliente real · 2026",
    title: "FiberFast",
    description: "Web corporativa con sistema de tickets y portal de clientes para un proveedor de internet.",
    tags: ["PHP", "html", "css", "JavaScript"],
    href: "https://fiberfast.com.co/",
    cta: "Ver caso de estudio",
    image: fiberfastImg,    // ✅
    imageAlt: "Vista previa del proyecto FiberFast",
  },
  {
    id: "quorum",
    category: "academico",
    status: "Proyecto académico SENA",
    title: "Quorum360",
    description: "SaaS inmobiliario full stack con autenticación JWT, control de acceso por roles y API REST.",
    tags: ["React", "Node.js", "MongoDB"],
    href: "https://github.com/AleyCabrera/Quorum360/",
    cta: "Ver repositorio",
    image: quorumImg,       // ✅
    imageAlt: "Vista previa del proyecto Quorum360",
  },
];