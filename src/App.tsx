import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Code2,
  GraduationCap,
  Headphones,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Network,
  Settings2,
  Workflow,
  X,
} from "lucide-react";

import portfolio from "../assets/data/data.json";

const navItems = [
  ["Sobre mí", "#sobre-mi"],
  ["Experiencia", "#experiencia"],
  ["Proyectos", "#proyectos"],
  ["Tecnologías", "#tecnologias"],
  ["Formación", "#formacion"],
  ["Contacto", "#contacto"],
] as const;

const technologyGroups = [
  { title: "Frontend", technologies: portfolio.technologies.slice(0, 6) },
  { title: "Backend y datos", technologies: portfolio.technologies.slice(6, 11) },
  { title: "Herramientas e infraestructura", technologies: portfolio.technologies.slice(11) },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 space-y-3">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-[72px] max-w-page items-center justify-between px-4 sm:px-8"
      >
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="JV, ir al inicio"
        >
          JV<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-xl text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:hidden"
          aria-label={menuOpen ? "Cerrar navegación" : "Abrir navegación"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-white/10 px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-page flex-col">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-lg px-3 py-3 text-sm text-muted transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="grid min-h-[calc(100svh-72px)] scroll-mt-24 items-center gap-10 py-16 lg:grid-cols-12 lg:py-20"
    >
      <div className="space-y-7 lg:col-span-7">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-muted sm:text-sm">
          <span className="size-2 rounded-full bg-accent shadow-[0_0_16px_#7838D8]" />
          DESARROLLO DE SOFTWARE
        </p>
        <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
          Desarrollo soluciones digitales para problemas reales.
        </h1>
        <p className="max-w-xl text-lg leading-8 text-muted">
          Estudiante de Sistemas Informáticos con experiencia técnica en telecomunicaciones.
        </p>
        <a href="#proyectos" className="primary-link">
          Explorar proyectos <ArrowDownRight size={18} aria-hidden="true" />
        </a>
      </div>

      <div className="hero-visual relative isolate flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-surface lg:col-span-5 lg:min-h-[480px]">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="relative flex size-36 items-center justify-center rounded-full border border-accent/40 sm:size-48">
            <div className="absolute inset-3 rounded-full border border-white/10" />
            <div className="absolute inset-8 rounded-full border border-accent/30" />
            <div className="size-4 rounded-full bg-accent shadow-[0_0_28px_8px_rgba(120,56,216,0.5)]" />
            <span className="absolute -right-2 top-1/4 size-2 rounded-full bg-white/80" />
            <span className="absolute -left-1 bottom-1/4 size-2 rounded-full bg-accent" />
          </div>
          <span className="font-display text-xs font-semibold tracking-[0.35em] text-white/80">
            IDEAS → SOFTWARE
          </span>
        </div>
        <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-ink/60 px-3 py-2 text-xs text-muted backdrop-blur">
          <Code2 size={14} className="text-accent" aria-hidden="true" />
          Soluciones digitales
        </div>
      </div>
    </section>
  );
}

function About() {
  const profileCards = [
    {
      icon: GraduationCap,
      title: "Formación",
      description: "Sistemas Informáticos en formación · INCOS PANDO",
    },
    {
      icon: Network,
      title: "Experiencia técnica",
      description: "Redes FTTH/GPON, soporte y operaciones de telecomunicaciones.",
    },
    {
      icon: Code2,
      title: "Intereses",
      description: "Aplicaciones empresariales, automatización y desarrollo full stack.",
    },
    {
      icon: MapPin,
      title: "Ubicación",
      description: portfolio.location,
    },
  ];

  return (
    <Reveal>
      <section id="sobre-mi" className="scroll-mt-28 py-16 sm:py-20">
        <SectionTitle eyebrow="Perfil" title="Tecnología conectada con problemas reales" />
        <div className="grid gap-4 lg:grid-cols-12">
          <article className="surface-card flex items-center p-6 sm:p-8 lg:col-span-5">
            <p className="leading-8 text-muted">{portfolio.about}</p>
          </article>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {profileCards.map(({ icon: Icon, title, description }) => (
              <article key={title} className="surface-card hover-card min-h-40 p-6">
                <Icon size={20} className="mb-5 text-accent" aria-hidden="true" />
                <h3 className="mb-2 font-semibold text-white">{title}</h3>
                <p className="text-sm leading-6 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}

function Experience() {
  const experienceItems = [
    {
      icon: Network,
      title: "Redes FTTH/GPON",
      description: "Experiencia técnica vinculada a redes de fibra óptica y telecomunicaciones.",
    },
    {
      icon: Headphones,
      title: "Soporte técnico",
      description: "Atención, diagnóstico y resolución de incidencias técnicas.",
    },
    {
      icon: Settings2,
      title: "Operaciones",
      description: "Procesos técnicos, atención operativa y resolución de problemas.",
    },
    {
      icon: Workflow,
      title: "Procesos comerciales",
      description: "Interés y conocimiento de flujos de trabajo técnicos y comerciales.",
    },
  ];

  return (
    <Reveal>
      <section id="experiencia" className="scroll-mt-28 py-16 sm:py-20">
        <SectionTitle eyebrow="Trayectoria" title="Experiencia técnica aplicada" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experienceItems.map(({ icon: Icon, title, description }) => (
            <article key={title} className="surface-card hover-card min-h-52 p-6">
              <Icon size={22} className="mb-6 text-accent" aria-hidden="true" />
              <h3 className="mb-3 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="text-sm leading-6 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

function ProjectArtwork({ projectName, variant }: { projectName: string; variant: "geo" | "go" }) {
  return (
    <div
      className={`project-artwork ${variant === "geo" ? "project-artwork-geo" : "project-artwork-go"}`}
      aria-label={`Ilustración abstracta conceptual para ${projectName}`}
      role="img"
    >
      {variant === "geo" ? (
        <>
          <div className="map-contour map-contour-one" />
          <div className="map-contour map-contour-two" />
          <div className="map-pin-dot pin-a" />
          <div className="map-pin-dot pin-b" />
          <div className="map-pin-dot pin-c" />
          <div className="map-route" />
          <MapPin className="absolute left-[49%] top-[35%] text-accent" size={30} aria-hidden="true" />
          <span className="artwork-caption">GEOLOCALIZACIÓN · DATOS · CONTEXTO</span>
        </>
      ) : (
        <>
          <div className="flow-node flow-node-one"><BriefcaseBusiness size={19} /></div>
          <div className="flow-node flow-node-two"><Workflow size={19} /></div>
          <div className="flow-node flow-node-three"><ArrowDown size={19} /></div>
          <div className="flow-line flow-line-one" />
          <div className="flow-line flow-line-two" />
          <span className="artwork-caption">SOLICITUDES · SEGUIMIENTO · PROCESOS</span>
        </>
      )}
    </div>
  );
}

function Projects() {
  const projectDetails = [
    {
      name: "GEO VISTA",
      variant: "geo" as const,
      type: "Proyecto propio",
      summary:
        "Sistema web para centralizar la consulta, registro y actualización de ubicaciones y fotografías de fachadas de clientes de telecomunicaciones.",
      problem:
        "Responde a la dispersión de ubicaciones, fotografías y referencias geográficas guardadas en distintos medios y carpetas.",
      features: ["Geolocalización", "Gestión de fotografías", "Consulta por kardex", "Usuarios y permisos"],
    },
    {
      name: "GO VISTA",
      variant: "go" as const,
      type: "Aplicación web comercial",
      summary:
        "Aplicación web para centralizar y organizar procesos comerciales y operativos de una empresa de telecomunicaciones.",
      problem:
        "Organiza solicitudes comerciales, seguimiento de estados y flujos de trabajo en interfaces administrativas.",
      features: ["Solicitudes comerciales", "Seguimiento de estados", "Procesos operativos", "Interfaces administrativas"],
    },
  ];

  return (
    <Reveal>
      <section id="proyectos" className="scroll-mt-28 py-16 sm:py-20">
        <SectionTitle eyebrow="Trabajo seleccionado" title="Proyectos principales" />
        <div className="grid gap-5 lg:grid-cols-2">
          {projectDetails.map((project) => (
            <article key={project.name} className="project-card overflow-hidden">
              <ProjectArtwork projectName={project.name} variant={project.variant} />
              <div className="space-y-5 p-6 sm:p-8">
                <div>
                  <p className="mb-2 text-sm font-medium text-accent">{project.type}</p>
                  <h3 className="font-display text-2xl font-semibold text-white">{project.name}</h3>
                </div>
                <p className="leading-7 text-muted">{project.summary}</p>
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-white">Problema que resuelve</h4>
                  <p className="text-sm leading-6 text-muted">{project.problem}</p>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={`Enfoques de ${project.name}`}>
                  {project.features.map((feature) => (
                    <li key={feature} className="tech-pill">{feature}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

function Technologies() {
  return (
    <Reveal>
      <section id="tecnologias" className="scroll-mt-28 py-16 sm:py-20">
        <SectionTitle eyebrow="Stack" title="Tecnologías" />
        <div className="grid gap-4 lg:grid-cols-3">
          {technologyGroups.map((group) => (
            <article key={group.title} className="surface-card p-6">
              <h3 className="mb-5 font-semibold text-white">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <li key={technology.name} className="technology-item">
                    {technology.name === "Render" ? (
                      <Cloud size={18} className="text-accent" aria-hidden="true" />
                    ) : (
                      <i className={`${technology.icon} colored text-xl`} aria-hidden="true" />
                    )}
                    <span>{technology.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Tecnologías de aprendizaje y trabajo; la lista no representa niveles de dominio.
        </p>
      </section>
    </Reveal>
  );
}

function Education() {
  const education = [
    {
      title: "Técnico Superior en Sistemas Informáticos",
      institution: "Instituto Técnico INCOS PANDO",
      status: "En formación",
      description: "Formación académica en curso.",
    },
    {
      title: "Desarrollo Full Stack con Inteligencia Artificial",
      institution: "Programa de especialización",
      status: "Especialización",
      description: "Programa enfocado en desarrollo full stack y aplicación de inteligencia artificial.",
    },
  ];

  return (
    <Reveal>
      <section id="formacion" className="scroll-mt-28 py-16 sm:py-20">
        <SectionTitle eyebrow="Aprendizaje" title="Formación" />
        <div className="grid gap-4 lg:grid-cols-2">
          {education.map((item) => (
            <article key={item.title} className="surface-card hover-card min-h-56 p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <GraduationCap size={23} className="text-accent" aria-hidden="true" />
                <span className="status-pill">{item.status}</span>
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold text-white">{item.title}</h3>
              <p className="mb-3 font-medium text-accent">{item.institution}</p>
              <p className="text-sm leading-6 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

function Contact() {
  const contacts = [
    { label: `WhatsApp ${portfolio.media.whatsappDisplay}`, href: portfolio.media.whatsapp, Icon: MessageCircle, external: true },
    { label: "GitHub", href: portfolio.media.github, Icon: Code2, external: true },
    { label: "LinkedIn", href: portfolio.media.likedin, Icon: Network, external: true },
    { label: "Correo electrónico", href: `mailto:${portfolio.media.email}`, Icon: Mail, external: false },
  ];

  return (
    <Reveal>
      <section id="contacto" className="scroll-mt-28 py-16 sm:py-20">
        <div className="contact-panel relative overflow-hidden rounded-3xl border border-white/10 px-6 py-12 text-center sm:px-10 sm:py-16">
          <div className="contact-glow" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <p className="eyebrow mb-4">Contacto</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Construyamos soluciones útiles.
            </h2>
            <p className="mt-5 leading-7 text-muted">
              Disponible para conversar sobre desarrollo de software, automatización y proyectos tecnológicos.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {contacts.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  className={`contact-link${href.startsWith("https://wa.me") ? " contact-link-whatsapp" : ""}`}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <Icon size={17} aria-hidden="true" />
                  {label}
                  {external && <ArrowUpRight size={14} aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>
          <div className="relative z-10 mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-sm sm:flex-row">
            <span className="font-medium text-white">{portfolio.name}</span>
            <span className="text-muted">{portfolio.location}</span>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="contenido" className="mx-auto max-w-page px-4 sm:px-8">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Technologies />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-white/10 py-6 text-center text-xs text-muted">
        <p>© {new Date().getFullYear()} {portfolio.name}. Diseñado y desarrollado con React.</p>
      </footer>
    </div>
  );
}
