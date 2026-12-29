// src/App.tsx
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { Section } from "@/components/ui/Section";
import NavidadIntro from "@/components/sections/NavidadIntro";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Certifications } from "@/pages/Certifications";
import { CredentialViewer } from "@/pages/CredentialViewer";
import { usePageViewTracking } from "@/lib/analytics";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const raf = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
      return () => cancelAnimationFrame(raf);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  usePageViewTracking();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Section id="sobre-mi">
          <About />
        </Section>
        <Section id="experiencia">
          <Experience />
        </Section>
        <Section id="servicios" band>
          <Services />
        </Section>
        <Section id="proyectos">
          <Projects />
        </Section>
        <Section band>
          <Process />
        </Section>
        <Section id="capacidades">
          <Skills />
        </Section>
        <Section id="formacion">
          <Education />
        </Section>
        <Section id="contacto" pb={56}>
          <Contact />
        </Section>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <NavidadIntro />
      <div className="min-h-screen bg-canvas text-ink font-sans">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/certificaciones" element={<Certifications />} />
          <Route path="/credencial/:id" element={<CredentialViewer />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}