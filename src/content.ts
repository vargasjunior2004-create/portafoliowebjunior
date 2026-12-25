import portfolio from "../assets/data/data.json";

export type TechLevel = "current" | "learning";

export type Technology = {
  icon: string;
  name: string;
  category: "Frontend" | "Backend" | "Bases de datos" | "Infraestructura";
  level: TechLevel;
};

export type Project = {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  features: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  imageNote: string;
  status: string;
  url: string;
  github: string;
};

export const site = portfolio;

export const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Contacto", href: "#contacto" },
] as const;

export const hero = {
  eyebrow: "Desarrollador de software / Bolivia",
  titleLines: ["CONSTRUYENDO", "COSAS", "DIGITALES."],
  titleAccent: "RESOLVIENDO PROBLEMAS REALES.",
  subtitle:
    "Desarrollador de software enfocado en crear soluciones digitales, sistemas empresariales y aplicaciones web.",
  primaryCta: { label: "Explorar proyectos", href: "#proyectos" },
  secondaryCta: { label: "Contactar", href: "#contacto" },
  meta: [
    { label: "Base", value: "Cobija, Pando — Bolivia" },
    { label: "Enfoque", value: "Aplicaciones web / Sistemas / Infraestructura" },
    { label: "Tecnologías clave", value: "React · Python · PostgreSQL · Linux" },
  ],
};

export const aboutPoints = [
  {
    icon: "code" as const,
    title: "Desarrollo",
    description: "Aplicaciones web y sistemas con enfoque práctico y mantenible.",
  },
  {
    icon: "server" as const,
    title: "Backend & datos",
    description: "APIs, lógica de negocio y bases de datos para operaciones reales.",
  },
  {
    icon: "infra" as const,
    title: "Infraestructura",
    description: "Despliegue, servidores Linux y soporte técnico de base.",
  },
  {
    icon: "map" as const,
    title: "Contexto real",
    description: "Soluciones pensadas para problemas concretos de organizaciones.",
  },
];

export const focusAreas = [
  {
    num: "01",
    icon: "web" as const,
    title: "Desarrollo de aplicaciones web",
    description: "Interfaces y productos web funcionales, claros y orientados al usuario.",
  },
  {
    num: "02",
    icon: "systems" as const,
    title: "Sistemas empresariales",
    description: "Herramientas para organizar operaciones, datos y procesos internos.",
  },
  {
    num: "03",
    icon: "automation" as const,
    title: "Automatización de procesos",
    description: "Digitalización de flujos manuales para reducir fricción y errores.",
  },
  {
    num: "04",
    icon: "database" as const,
    title: "Administración de bases de datos",
    description: "Modelado, consulta y gestión de información con enfoque operativo.",
  },
  {
    num: "05",
    icon: "infra" as const,
    title: "Infraestructura y despliegues",
    description: "Entornos Linux, servicios y puesta en marcha de aplicaciones.",
  },
  {
    num: "06",
    icon: "api" as const,
    title: "Integración de servicios y APIs",
    description: "Conexión entre sistemas para que la información fluya correctamente.",
  },
];

export const techCategories = ["Frontend", "Backend", "Bases de datos", "Infraestructura"] as const;

export function getTechnologiesByCategory(category: (typeof techCategories)[number]) {
  return (site.technologies as Technology[]).filter((tech) => tech.category === category);
}

export const projects = site.projects as Project[];

export const marqueeItems = [
  "Sistemas empresariales",
  "Aplicaciones web",
  "Automatización",
  "APIs & datos",
  "Infraestructura",
  "Software real",
  "Feliz Navidad",
];
