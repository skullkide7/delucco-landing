import {
  BriefcaseBusiness,
  Bot,
  Calculator,
  ChartNoAxesCombined,
  Code2,
  FileCheck2,
  Palette,
  Scale,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [Calculator, BriefcaseBusiness, ChartNoAxesCombined, FileCheck2, Scale, Bot, Code2, Palette];

const servicesEs = [
  {
    number: "01",
    tag: "Base operativa",
    title: "Contabilidad completa y simplificada",
    description:
      "Elige el nivel de acompañamiento que tu negocio necesita: contabilidad mensual, remuneraciones, Previred, contratos, impuestos y reportes.",
  },
  {
    number: "02",
    tag: "Para comenzar",
    title: "Creación de empresas... y asesoría legal",
    description:
      "Constitución, inicio de actividades, configuración tributaria y asesoría legal para partir con una base sólida.",
  },
  {
    number: "03",
    tag: "Decisiones financieras",
    title: "Proyecciones de flujo de caja",
    description:
      "Elaboración y análisis de proyecciones para anticipar escenarios, ordenar prioridades y cuidar la liquidez.",
  },
  {
    number: "04",
    tag: "Control y confianza",
    title: "Auditoría financiera",
    description:
      "Detecta oportunidades y fugas de caja con un análisis profesional, claro y accionable.",
  },
  {
    number: "05",
    tag: "Visión estratégica",
    title: "Valoración de empresas",
    description:
      "Conoce el valor de tu empresa para vender, comprar o tomar decisiones sobre acciones y activos.",
  },
  {
    number: "06",
    tag: "Nuevas capacidades",
    title: "Inteligencia Artificial",
    description:
      "Identificamos oportunidades para automatizar tareas y convertir información en una ventaja práctica.",
  },
  {
    number: "07",
    tag: "Tecnología a medida",
    title: "Programación de aplicaciones",
    description:
      "Diseñamos y construimos aplicaciones a medida para que tu operación trabaje mejor.",
  },
  {
    number: "08",
    tag: "Identidad y comunicación",
    title: "Diseño gráfico",
    description:
      "Creamos piezas visuales claras y coherentes para comunicar mejor tu marca y tus servicios.",
  },
];

const servicesEn = [
  {
    number: "01",
    tag: "Operational base",
    title: "Complete, simplified accounting",
    description:
      "Choose the level of support your business needs: monthly bookkeeping, payroll, Previred, contracts, taxes and reports.",
  },
  {
    number: "02",
    tag: "Getting started",
    title: "Company formation... and legal advice",
    description:
      "Incorporation, business start-up, tax setup and legal advice to start off on solid ground.",
  },
  {
    number: "03",
    tag: "Financial decisions",
    title: "Cash flow projections",
    description:
      "Projections and analysis to anticipate scenarios, prioritize, and protect liquidity.",
  },
  {
    number: "04",
    tag: "Control and confidence",
    title: "Financial audit",
    description:
      "Spot opportunities and cash leaks with a professional, clear and actionable analysis.",
  },
  {
    number: "05",
    tag: "Strategic vision",
    title: "Business valuation",
    description:
      "Know what your company is worth to sell, buy, or make decisions about shares and assets.",
  },
  {
    number: "06",
    tag: "New capabilities",
    title: "Artificial Intelligence",
    description:
      "We identify opportunities to automate tasks and turn information into a practical advantage.",
  },
  {
    number: "07",
    tag: "Tailored technology",
    title: "Custom software development",
    description:
      "We design and build custom applications so your operation works better.",
  },
  {
    number: "08",
    tag: "Identity and communication",
    title: "Graphic design",
    description:
      "We create clear, consistent visuals to better communicate your brand and services.",
  },
];

/** Servicios en el idioma activo, cada uno con su ícono. */
export function useServices() {
  const { language } = useLanguage();
  const base = language === "en" ? servicesEn : servicesEs;
  return base.map((service, i) => ({ ...service, icon: icons[i] }));
}
