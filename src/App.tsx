import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Server,
  Terminal,
  Workflow,
  Wrench,
  X,
} from "lucide-react";

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z" />
    </svg>
  );
}
import { Reveal } from "./components/Reveal";
import {
  aboutPoints,
  focusAreas,
  getTechnologiesByCategory,
  hero,
  marqueeItems,
  navItems,
  projects,
  site,
  techCategories,
} from "./content";


function SnowflakeIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6 4.6 19.4" />
      <path d="M12 5.2 9.6 2.8M12 5.2l2.4-2.4M12 18.8l-2.4 2.4M12 18.8l2.4 2.4M5.2 12 2.8 9.6M5.2 12l-2.4 2.4M18.8 12l2.4-2.4M18.8 12l2.4 2.4" />
    </svg>
  );
}

function TreeIcon() {
  return (
    <svg viewBox="0 0 32 36" width="100%" height="100%" aria-hidden="true">
      <path
        d="M16 6 7 16h5L6 25h6l-4 6h16l-4-6h6l-6-9h5L16 6Z"
        fill="#1e9b5c"
        stroke="#101010"
        strokeWidth="2.4"
        strokeLinejoin="miter"
      />
      <rect x="13" y="30" width="6" height="5" fill="#b06a2c" stroke="#101010" strokeWidth="2" />
      <path
        d="M16 1l1.7 2.8L21 4.5l-2.8 1.2L16 9l-2.2-3.3L11 4.5l3.3-.7L16 1Z"
        fill="#ffc83d"
        stroke="#101010"
        strokeWidth="1.4"
        strokeLinejoin="miter"
      />
      <circle cx="11.5" cy="21" r="1.7" fill="#d7263d" />
      <circle cx="19.5" cy="18.5" r="1.7" fill="#ffc83d" />
      <circle cx="16.5" cy="26" r="1.7" fill="#fffaf0" />
    </svg>
  );
}

function SantaHat() {
  return (
    <svg viewBox="0 0 120 88" className="santa-hat" aria-hidden="true">
      <path
        d="M14 60C18 36 44 10 82 12c7 0 11 5 9 12-7 22-22 34-23 36Z"
        fill="#d7263d"
        stroke="#101010"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M30 40c8-11 20-19 34-22" fill="none" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <circle cx="98" cy="27" r="13" fill="#fffaf0" stroke="#101010" strokeWidth="6" />
      <rect x="5" y="54" width="76" height="21" rx="10.5" fill="#fffaf0" stroke="#101010" strokeWidth="6" />
    </svg>
  );
}

function seeded(value: number) {
  const x = Math.sin(value * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const snowflakes = Array.from({ length: 26 }, (_, index) => {
  const shape = index % 7 === 0 ? " is-diamond" : index % 5 === 0 ? " is-square" : "";
  return {
    left: `${Math.round(seeded(index + 1) * 100)}%`,
    size: `${Math.round(5 + seeded(index + 11) * 8)}px`,
    duration: `${(13 + seeded(index + 21) * 14).toFixed(1)}s`,
    delay: `${(-seeded(index + 31) * 24).toFixed(1)}s`,
    drift: `${Math.round((seeded(index + 41) - 0.5) * 90)}px`,
    shape,
  };
});

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake, index) => (
        <span
          key={index}
          className={`snowflake${flake.shape}`}
          style={
            {
              "--left": flake.left,
              "--size": flake.size,
              "--duration": flake.duration,
              "--delay": flake.delay,
              "--drift": flake.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const bulbColors = ["#d7263d", "#ffc83d", "#3ddc84", "#fffaf0"];
const bulbs = Array.from({ length: 22 }, (_, index) => ({
  color: bulbColors[index % bulbColors.length],
  delay: `${(index % 5) * 0.32}s`,
}));

function LightString() {
  return (
    <div className="xmas-lights" aria-hidden="true">
      {bulbs.map((bulb, index) => (
        <span
          key={index}
          className="xmas-bulb"
          style={{ "--bulb": bulb.color, "--delay": bulb.delay } as CSSProperties}
        />
      ))}
    </div>
  );
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems.map((item) => item.href.replace("#", "")));

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 900) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <header className="site-header">
      <nav className="nav-bar" aria-label="Navegación principal">
        <a href="#inicio" className="brand-mark" aria-label="JV.DEV, ir al inicio">
          <span className="brand-tree" aria-hidden="true"><TreeIcon /></span>
          JV<span>.DEV</span>
        </a>

        <div className="nav-desktop">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${active === id ? "is-active" : ""}`}
                aria-current={active === id ? "true" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a className="btn-brutal btn-primary nav-cta" href="#contacto">
          Hablemos <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <LightString />

      {open && (
        <div id="mobile-nav" className="nav-mobile">
          <div className="nav-mobile-inner">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-mobile-link ${active === id ? "is-active" : ""}`}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

function HeroTitle() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setReady(true);
      return;
    }
    const t = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  const words = ["CONSTRUYENDO", "COSAS", "DIGITALES."];
  return (
    <h1 className={`hero-title display-mega ${ready ? "is-ready" : ""}`} aria-label="Construyendo cosas digitales. Resolviendo problemas reales.">
      {words.map((word, index) => (
        <span key={word} className="hero-title-line">
          <span className="hero-word" style={{ transitionDelay: `${index * 120}ms` }}>
            {word}
          </span>
        </span>
      ))}
      <span className="hero-line-break" aria-hidden="true" />
      <span className="hero-title-line">
        <span className="hero-word" style={{ transitionDelay: `${words.length * 120}ms` }}>
          <span className="hero-title-line-accent">{hero.titleAccent}</span>
        </span>
      </span>
    </h1>
  );
}

function Hero() {
  return (
    <section id="inicio" className="hero-section" aria-label="Introducción">
      <div className="hero-grid">
        <div className="hero-main">
          <div className="hero-eyebrow">
            <span className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              {site.availability}
            </span>
            <span className="hero-role">{hero.eyebrow}</span>
            <span className="xmas-chip">
              <SnowflakeIcon size={13} /> Especial de Navidad
            </span>
          </div>

          <HeroTitle />

          <p className="hero-sub">{hero.subtitle}</p>

          <div className="hero-actions">
            <a className="btn-brutal btn-primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label} <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="btn-brutal btn-outline-dark" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-meta" aria-label="Información principal">
            {hero.meta.map((item) => (
              <div className="hero-meta-item" key={item.label}>
                <span className="hero-meta-label">{item.label}</span>
                <span className="hero-meta-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-side" aria-hidden="true">
          <div className="hero-side-inner">
            <div className="xmas-scene" aria-hidden="true">
              <div className="scene-dots" />
              <div className="scene-string" />
              <div className="gift">
                <span className="gift-bow" />
              </div>
              <div className="ornament ornament-red" />
              <SnowflakeIcon size={54} className="scene-flake" />
              <SnowflakeIcon size={26} className="scene-flake-sm is-one" />
              <SnowflakeIcon size={26} className="scene-flake-sm is-two" />
              <span className="scene-spark is-one">✦</span>
              <span className="scene-spark is-two">✦</span>
              <span className="geo-label geo-label-1">React / Python</span>
              <span className="geo-label geo-label-2">Feliz Navidad</span>
            </div>

            <div className="hero-side-stamp">
              <p>Código.<br />Crea.<br />Resuelve.</p>
              <p className="stamp-sub">Productos digitales con propósito real.</p>
            </div>

            <div className="hero-scroll">
              <span className="hero-scroll-line" />
              <span>Desplázate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
            <SnowflakeIcon size={22} className="marquee-star" />
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({
  kicker,
  title,
  intro,
  tone = "dark",
}: {
  kicker: string;
  title: string;
  intro?: string;
  tone?: "dark" | "light" | "acid";
}) {
  const kickerClass = tone === "light" ? "kicker kicker-light" : tone === "acid" ? "kicker kicker-acid" : "kicker kicker-dark";
  const introClass = tone === "light" ? "section-intro section-intro-light" : "section-intro section-intro-muted";
  return (
    <div className="section-head">
      <p className={kickerClass}>{kicker}</p>
      <h2 className="display-section">{title}</h2>
      {intro ? <p className={introClass} style={{ marginTop: "1.25rem" }}>{intro}</p> : null}
    </div>
  );
}

function About() {
  const icons = {
    code: <Code2 size={20} aria-hidden="true" />,
    server: <Server size={20} aria-hidden="true" />,
    infra: <Terminal size={20} aria-hidden="true" />,
    map: <MapPin size={20} aria-hidden="true" />,
  } as const;

  return (
    <Reveal as="section" className="section-block section-paper" >
      <div id="sobre-mi" className="page-wrap" style={{ scrollMarginTop: "104px" }}>
        <SectionHeading
          kicker="Sobre mí"
          title={"Construyo software\ncon propósito."}
          intro={site.about}
          tone="dark"
        />

        <div className="about-grid">
          <div className="about-photo-wrap">
            <SantaHat />
            <div className="about-photo-frame">
              <img
                src="/avatar.jpg"
                alt="Fotografía de Junior Marcelo Villarroel Vargas"
                className="about-photo"
                loading="lazy"
                width="800"
                height="1000"
              />
              <span className="about-photo-tag">Junior M. Villarroel · Bolivia</span>
            </div>
          </div>

          <div className="about-content">
            <p className="about-lead">
              Trabajo en la intersección entre <strong>problemas reales</strong> y soluciones digitales.
              Me interesa entender cómo operan las organizaciones para construir herramientas que aporten
              claridad, control y utilidad.
            </p>

            <div className="about-points">
              {aboutPoints.map((point) => (
                <article className="about-point" key={point.title}>
                  <div className="about-point-icon">{icons[point.icon]}</div>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </article>
              ))}
            </div>

            <div className="hero-meta" style={{ paddingTop: "0.5rem", borderTop: "2px solid #101010" }}>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Ubicación</span>
                <span className="hero-meta-value">{site.location}</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Enfoque</span>
                <span className="hero-meta-value">Sistemas web & empresariales</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-label">Disponibilidad</span>
                <span className="hero-meta-value">{site.availability}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="section-block section-dark" style={{ scrollMarginTop: "104px" }}>
      <div className="page-wrap">
        <Reveal>
          <div className="section-head-row">
            <div>
              <p className="kicker kicker-acid">Proyectos destacados</p>
              <h2 className="display-section" style={{ color: "#fffaf0" }}>
                Trabajo que<br />resuelve.
              </h2>
            </div>
            <p className="section-intro section-intro-light" style={{ maxWidth: "28rem" }}>
              Productos y sistemas construidos alrededor de necesidades operativas reales.
              Sin humo: enfoque en funcionalidad y contexto.
            </p>
          </div>
        </Reveal>

        <div className="projects-list">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={((index % 2) + 1) as 1 | 2}>
              <article className={`project-card ${index % 2 === 1 ? "is-reverse" : ""}`}>
                <div className="project-media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-image"
                    loading="lazy"
                    width="1200"
                    height="900"
                  />
                  <div className="project-media-overlay" aria-hidden="true" />
                  <span className="project-index" aria-hidden="true">0{index + 1}</span>
                  <p className="project-media-note">{project.imageNote}</p>
                </div>

                <div className="project-body">
                  <div className="project-top">
                    <div>
                      <p className="project-type">{project.subtitle}</p>
                      <h3 className="project-name">{project.title}</h3>
                    </div>
                    <span className="project-status">{project.status}</span>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <div className="project-block">
                    <span className="project-block-label">Problema que resuelve</span>
                    <p>{project.problem}</p>
                  </div>

                  <div className="project-block">
                    <span className="project-block-label">Características clave</span>
                    <ul className="project-features" aria-label={`Características de ${project.title}`}>
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-links">
                    {project.github ? (
                      <a className="project-link" href={project.github} target="_blank" rel="noreferrer noopener">
                        <GitHubIcon size={16} /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.url ? (
                      <a className="project-link" href={project.url} target="_blank" rel="noreferrer noopener">
                        <Globe size={16} aria-hidden="true" /> Demostración <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                    {!project.github && !project.url ? (
                      <p className="project-no-links">
                        Enlaces y tecnologías públicas: no disponibles / por confirmar.
                      </p>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technologies() {
  return (
    <Reveal as="section" className="section-block section-concrete">
      <div id="tecnologias" className="page-wrap" style={{ scrollMarginTop: "104px" }}>
        <SectionHeading
          kicker="Tecnologías y herramientas"
          title={"Herramientas\ncon criterio."}
          intro="Tecnologías que uso para construir soluciones. La lista distingue lo que uso actualmente de lo que estoy aprendiendo o explorando."
          tone="dark"
        />

        <div className="stack-grid">
          {techCategories.map((category) => {
            const techs = getTechnologiesByCategory(category);
            return (
              <article className="stack-group" key={category}>
                <div className="stack-group-head">
                  <h3 className="stack-group-title">{category}</h3>
                  <span className="stack-group-count" aria-label={`${techs.length} tecnologías`}>
                    {techs.length}
                  </span>
                </div>
                <ul className="stack-tags">
                  {techs.map((tech) => {
                    const learning = tech.level === "learning";
                    return (
                      <li
                        key={tech.name}
                        className={`stack-tag ${learning ? "is-learning" : ""}`}
                        title={learning ? `${tech.name} — aprendiendo / explorando` : `${tech.name} — uso actual`}
                      >
                        <i className={`${tech.icon} colored`} aria-hidden="true" />
                        <span className="stack-tag-name">{tech.name}</span>
                        <span className="stack-tag-level">{learning ? "Aprendiendo" : "Uso actual"}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="stack-legend" aria-label="Leyenda de nivel">
          <span className="legend-item">
            <span className="legend-swatch" aria-hidden="true" />
            Uso actual
          </span>
          <span className="legend-item">
            <span className="legend-swatch is-learning" aria-hidden="true" />
            Aprendiendo / explorando
          </span>
          <span style={{ marginLeft: "auto" }}>Sin niveles inventados de “dominio avanzado”.</span>
        </div>
      </div>
    </Reveal>
  );
}

function Focus() {
  const icons = {
    web: <Globe size={22} aria-hidden="true" />,
    systems: <Server size={22} aria-hidden="true" />,
    automation: <Workflow size={22} aria-hidden="true" />,
    database: <Database size={22} aria-hidden="true" />,
    infra: <Terminal size={22} aria-hidden="true" />,
    api: <Wrench size={22} aria-hidden="true" />,
  } as const;

  return (
    <section className="section-block section-dark" aria-labelledby="enfoque-title">
      <div className="page-wrap">
        <Reveal>
          <div className="section-head-row">
            <div>
              <p className="kicker kicker-acid">Enfoque profesional</p>
              <h2 id="enfoque-title" className="display-section" style={{ color: "#fffaf0" }}>
                Áreas donde<br />aporto valor.
              </h2>
            </div>
            <p className="section-intro section-intro-light" style={{ maxWidth: "28rem" }}>
              Desarrollo, datos e infraestructura conectados para resolver problemas operativos.
            </p>
          </div>
        </Reveal>

        <div className="focus-grid">
          {focusAreas.map((area, index) => (
            <Reveal key={area.title} delay={((index % 3) + 1) as 1 | 2 | 3}>
              <article className="focus-card">
                <span className="focus-num">{area.num}</span>
                <div className="focus-icon">{icons[area.icon]}</div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const mailHref = `mailto:${site.media.email}`;
  return (
    <section id="contacto" className="section-block section-dark" style={{ scrollMarginTop: "104px", borderBottom: "none" }}>
      <div className="page-wrap">
        <Reveal>
          <div className="contact-layout">
            <div>
              <p className="kicker kicker-acid">Contacto</p>
              <h2 className="display-section contact-title">
                CONSTRUYAMOS
                <span className="line-acid">ALGO REAL.</span>
              </h2>
              <p className="contact-copy">
                Si tienes un proyecto, una idea o un problema operativo que necesita una solución digital,
                podemos conversar.
              </p>

              <div className="contact-direct">
                <div className="contact-direct-item">
                  <Mail size={16} aria-hidden="true" />
                  <a href={mailHref}>{site.media.email}</a>
                </div>
                <div className="contact-direct-item">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{site.location}</span>
                </div>
                <div className="contact-direct-item">
                  <MessageCircle size={16} aria-hidden="true" />
                  <a href={site.media.whatsapp} target="_blank" rel="noreferrer noopener">
                    WhatsApp: {site.media.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="contact-sticker">
                <SnowflakeIcon size={22} />
                <span>Feliz Navidad<br />y próspero Año Nuevo</span>
              </div>
            </div>

            <div className="contact-panel">
              <span className="contact-panel-label">Canales directos</span>
              <div className="contact-actions">
                <a className="contact-action contact-action-primary" href={mailHref}>
                  <span className="contact-action-left">
                    <Mail size={18} aria-hidden="true" />
                    Enviar correo
                  </span>
                  <ArrowUpRight size={18} className="contact-action-arrow" aria-hidden="true" />
                </a>

                <a className="contact-action" href={site.media.whatsapp} target="_blank" rel="noreferrer noopener">
                  <span className="contact-action-left">
                    <MessageCircle size={18} aria-hidden="true" />
                    WhatsApp {site.media.whatsappDisplay}
                  </span>
                  <ArrowUpRight size={18} className="contact-action-arrow" aria-hidden="true" />
                </a>

                <a className="contact-action" href={site.media.github} target="_blank" rel="noreferrer noopener">
                  <span className="contact-action-left">
                    <GitHubIcon size={18} />
                    GitHub
                  </span>
                  <ArrowUpRight size={18} className="contact-action-arrow" aria-hidden="true" />
                </a>

                <a className="contact-action" href={site.media.likedin} target="_blank" rel="noreferrer noopener">
                  <span className="contact-action-left">
                    <LinkedInIcon size={18} />
                    LinkedIn
                  </span>
                  <ArrowUpRight size={18} className="contact-action-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="brand-tree" aria-hidden="true"><TreeIcon /></span>
          JV<span>.DEV</span>
        </div>
        <p className="footer-xmas">
          <SnowflakeIcon size={16} /> Feliz Navidad y próspero Año Nuevo
        </p>
        <a className="footer-top" href="#inicio">
          Volver arriba <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <div className="footer-inner">
        <p className="footer-meta">
          © {new Date().getFullYear()} {site.name}.<br />
          Diseñado y desarrollado con React.
        </p>
        <p className="footer-meta footer-meta-end">
          Cobija, Pando — Bolivia<br />
          Edición especial de Navidad
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Snowfall />
      <Header />
      <main id="contenido">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Technologies />
        <Focus />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
