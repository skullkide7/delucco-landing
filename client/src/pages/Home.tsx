import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Calculator,
  ChartNoAxesCombined,
  ChevronRight,
  Code2,
  FileCheck2,
  Menu,
  Scale,
  X,
} from "lucide-react";

const whatsapp = "https://wa.me/56949610802";

const services = [
  {
    number: "01",
    icon: Calculator,
    tag: "Base operativa",
    title: "Contabilidad completa y simplificada",
    description:
      "Elige el nivel de acompañamiento que tu negocio necesita: contabilidad mensual, remuneraciones, Previred, contratos, impuestos y reportes.",
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    tag: "Para comenzar",
    title: "Creación de empresas",
    description:
      "Constitución, inicio de actividades y configuración tributaria para partir con una base sólida.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    tag: "Decisiones financieras",
    title: "Proyecciones de flujo de caja",
    description:
      "Elaboración y análisis de proyecciones para anticipar escenarios, ordenar prioridades y cuidar la liquidez.",
  },
  {
    number: "04",
    icon: FileCheck2,
    tag: "Control y confianza",
    title: "Auditoría financiera",
    description:
      "Detecta oportunidades y fugas de caja con un análisis profesional, claro y accionable.",
  },
  {
    number: "05",
    icon: Scale,
    tag: "Visión estratégica",
    title: "Valoración de empresas",
    description:
      "Conoce el valor de tu empresa para vender, comprar o tomar decisiones sobre acciones y activos.",
  },
  {
    number: "06",
    icon: Bot,
    tag: "Nuevas capacidades",
    title: "Inteligencia Artificial",
    description:
      "Identificamos oportunidades para automatizar tareas y convertir información en una ventaja práctica.",
  },
  {
    number: "07",
    icon: Code2,
    tag: "Tecnología a medida",
    title: "Programación de aplicaciones",
    description:
      "Diseñamos y construimos aplicaciones a medida para que tu operación trabaje mejor.",
  },
];

const principles = [
  ["01", "Criterio", "Traducimos números complejos en decisiones concretas."],
  ["02", "Cercanía", "Un equipo disponible, que entiende el contexto de tu negocio."],
  ["03", "Proyección", "Ordenamos el presente para construir lo que sigue."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f2ec] text-[#202c3b]">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || menuOpen ? "border-b border-[#d9d2c8] bg-[#f5f2ec]/95 shadow-[0_10px_30px_rgba(32,44,59,0.06)] backdrop-blur-md" : "bg-transparent"}`}>
        <div className="mx-auto flex h-[78px] max-w-[1320px] items-center justify-between px-5 lg:px-10">
          <a href="#inicio" aria-label="Delucco, inicio" className="flex items-center">
            <img src="/manus-storage/delucco-logo_f518a5bd.png" alt="Delucco" className={`h-9 w-auto object-contain ${scrolled || menuOpen ? "brightness-0" : ""}`} />
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {[["Servicios", "#servicios"], ["Nosotros", "#nosotros"], ["Números", "#numeros"]].map(([label, href]) => (
              <a key={href} href={href} className={`text-[10px] font-extrabold uppercase tracking-[0.19em] transition-colors hover:text-[#ef6b4a] ${scrolled ? "text-[#202c3b]" : "text-white/85"}`}>{label}</a>
            ))}
            <a href="https://portal.delucco.cl" target="_blank" rel="noreferrer" className={`rounded-sm border px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5 ${scrolled ? "border-[#202c3b] text-[#202c3b] hover:bg-[#202c3b] hover:text-white" : "border-white/50 text-white hover:bg-white hover:text-[#202c3b]"}`}>Acceso clientes</a>
          </nav>
          <button type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className={`grid h-10 w-10 place-items-center lg:hidden ${scrolled || menuOpen ? "text-[#202c3b]" : "text-white"}`}>{menuOpen ? <X size={22} /> : <Menu size={23} />}</button>
        </div>
        {menuOpen && <nav className="border-t border-[#d9d2c8] bg-[#f5f2ec] px-5 pb-6 pt-2 lg:hidden" aria-label="Menú móvil"><div className="flex flex-col">{[["Servicios", "#servicios"], ["Nosotros", "#nosotros"], ["Números", "#numeros"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-[#d9d2c8] py-4 text-sm font-bold text-[#202c3b]">{label}</a>)}<a href="https://portal.delucco.cl" target="_blank" rel="noreferrer" className="mt-5 w-fit bg-[#202c3b] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white">Acceso clientes</a></div></nav>}
      </header>

      <main>
        <section id="inicio" className="relative isolate overflow-hidden bg-[#202c3b] pb-16 pt-32 text-white sm:pb-24 sm:pt-44">
          <div className="hero-grid absolute inset-0 opacity-60" />
          <div className="absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#ef6b4a]/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-10">
            <div className="max-w-4xl">
              <p className="mb-7 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.21em] text-[#ff9277]"><span className="h-px w-10 bg-[#ff9277]" /> Consultoría · Auditoría · Finanzas</p>
              <h1 className="max-w-4xl font-display text-[clamp(3.6rem,7.5vw,8.5rem)] font-bold leading-[0.84] tracking-[-0.065em]">Las cuentas claras abren nuevas posibilidades.</h1>
              <p className="mt-8 max-w-xl text-base leading-7 text-white/70 sm:text-lg">Un partner para ordenar tu operación, anticipar escenarios y transformar buenas ideas en negocios que avanzan.</p>
              <div className="mt-10 flex flex-wrap gap-3"><a href={whatsapp} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 bg-[#ef6b4a] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]">Agenda una consulta <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a><a href="#servicios" className="inline-flex items-center gap-3 border border-white/30 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white hover:border-white">Explorar servicios <ChevronRight size={15} /></a></div>
            </div>
            <div className="relative mx-auto w-full max-w-[430px] lg:mx-0 lg:ml-auto"><div className="absolute -left-8 -top-8 h-28 w-28 border border-[#ef6b4a]/60" /><div className="relative border border-white/20 bg-white/[0.08] p-6 backdrop-blur-sm sm:p-8"><div className="flex items-start justify-between"><span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#ff9277]">Delucco / 2026</span><BarChart3 className="text-[#ff9277]" size={21} /></div><div className="mt-20"><p className="font-display text-4xl font-bold leading-[0.95] tracking-[-0.05em]">De la operación a la visión.</p><div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">{[["01", "Orden"], ["02", "Análisis"], ["03", "Proyección"]].map(([num, label]) => <div key={num}><span className="text-[10px] font-extrabold text-[#ff9277]">{num}</span><p className="mt-1 text-[10px] text-white/60">{label}</p></div>)}</div></div></div></div>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-20 bg-[#f5f2ec] py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-5 lg:px-10"><div className="grid gap-8 border-b border-[#d5cec3] pb-10 lg:grid-cols-[0.62fr_1.38fr] lg:items-end"><p className="section-label">01 / Lo que hacemos</p><div className="max-w-3xl"><h2 className="font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#202c3b] sm:text-6xl">Un equipo para el presente. Herramientas para lo que viene.</h2><p className="mt-6 max-w-xl text-base leading-7 text-[#65717b]">Una oferta más simple y más amplia: desde tu contabilidad diaria hasta la tecnología que puede transformar tu forma de trabajar.</p></div></div><div className="mt-10 grid border-l border-[#d5cec3] sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => { const Icon = service.icon; return <a key={service.title} href={whatsapp} target="_blank" rel="noreferrer" className="service-card group border-b border-r border-[#d5cec3] p-6 sm:p-7 lg:min-h-[315px] lg:p-8"><div className="flex items-start justify-between"><span className="text-[11px] font-extrabold tracking-[0.12em] text-[#9a9187]">{service.number}</span><Icon size={23} strokeWidth={1.5} className="text-[#ef6b4a] transition-transform duration-300 group-hover:-translate-y-1" /></div><div className="mt-12"><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#ef6b4a]">{service.tag}</p><h3 className="mt-3 max-w-[280px] font-display text-2xl font-bold leading-[0.98] tracking-[-0.035em] text-[#202c3b]">{service.title}</h3><p className="mt-4 max-w-xs text-sm leading-6 text-[#69747b]">{service.description}</p></div><span className="mt-6 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#202c3b] opacity-0 transition-opacity group-hover:opacity-100">Conversemos <ChevronRight size={14} /></span></a> })}</div></div></section>

        <section id="nosotros" className="scroll-mt-20 bg-[#e7ded3] py-20 sm:py-28"><div className="mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24 lg:px-10"><div className="relative"><div className="absolute -bottom-4 -right-4 h-full w-full border border-[#ef6b4a]" /><img src="/manus-storage/delucco-equipo_606247f5.png" alt="Equipo de profesionales de Delucco" className="relative aspect-[1.1/1] w-full object-cover grayscale-[15%]" /><div className="absolute bottom-5 left-5 max-w-[210px] bg-[#202c3b] p-5 text-white shadow-xl"><BadgeCheck size={20} className="mb-3 text-[#ff9277]" /><p className="text-sm leading-5 text-white/85">Contadores, auditores y abogados senior.</p></div></div><div><p className="section-label text-[#b3513b]">02 / Quiénes somos</p><h2 className="mt-7 max-w-2xl font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#202c3b] sm:text-6xl">No solo llevamos tus números. Entendemos tu negocio.</h2><p className="mt-7 max-w-xl text-base leading-7 text-[#596973]">Nuestro equipo lidera, administra, planifica y supervisa de manera eficiente los procesos contables y financieros de nuestros clientes. La diferencia está en conectar cada dato con una decisión.</p><div className="mt-10 border-t border-[#cdbdaf]">{principles.map(([num, title, text]) => <div key={num} className="grid grid-cols-[40px_110px_1fr] gap-3 border-b border-[#cdbdaf] py-5"><span className="font-display text-xl font-bold text-[#ef6b4a]">{num}</span><p className="text-sm font-extrabold text-[#202c3b]">{title}</p><p className="text-sm leading-5 text-[#69747b]">{text}</p></div>)}</div></div></div></section>

        <section id="numeros" className="scroll-mt-20 bg-[#f5f2ec] py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-5 lg:px-10"><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><p className="section-label">03 / Números</p><h2 className="mt-7 max-w-2xl font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#202c3b] sm:text-6xl">Claridad que se puede medir.</h2></div><p className="max-w-sm text-sm leading-6 text-[#69747b]">La información es más valiosa cuando permite anticipar el siguiente movimiento.</p></div><div className="mt-12 grid gap-px bg-[#d5cec3] sm:grid-cols-3"><div className="bg-[#ef6b4a] p-8 text-white sm:p-10"><p className="font-display text-6xl font-bold tracking-[-0.07em]">07</p><p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white/80">Servicios integrados</p><p className="mt-3 text-sm leading-6 text-white/75">Una oferta compacta para resolver desde la operación hasta la innovación.</p></div><div className="bg-[#202c3b] p-8 text-white sm:p-10"><p className="font-display text-6xl font-bold tracking-[-0.07em] text-[#ff9277]">30–60<span className="text-3xl">+</span></p><p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white/70">Días para anticipar facturas</p><p className="mt-3 text-sm leading-6 text-white/60">Alternativas de liquidez para cuidar el flujo de caja.</p></div><div className="bg-[#d9e9df] p-8 sm:p-10"><p className="font-display text-6xl font-bold tracking-[-0.07em] text-[#202c3b]">01</p><p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#3e6e5b]">Partner integral</p><p className="mt-3 text-sm leading-6 text-[#596973]">Un mismo equipo para ordenar, analizar y proyectar.</p></div></div></div></section>

        <section className="bg-[#202c3b] py-20 text-white sm:py-28"><div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-10 px-5 lg:flex-row lg:items-end lg:px-10"><div className="max-w-2xl"><p className="section-label text-[#ff9277]">Hablemos</p><h2 className="mt-7 font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] sm:text-6xl">Tu próximo avance empieza con una conversación.</h2></div><a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 bg-[#ef6b4a] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white hover:-translate-y-0.5">Hablar por WhatsApp <ArrowUpRight size={15} /></a></div></section>
      </main>
      <footer className="bg-[#17212d] py-9 text-white/60"><div className="mx-auto flex max-w-[1320px] flex-col gap-7 px-5 sm:flex-row sm:items-end sm:justify-between lg:px-10"><div><p className="font-display text-xl font-bold text-white">DELUCCO</p><p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/40">Consultoría · Auditoría · Finanzas</p></div><div className="flex flex-col gap-2 text-sm sm:items-end"><a href="mailto:contacto@delucco.cl" className="hover:text-[#ff9277]">contacto@delucco.cl</a><a href="tel:+56949610802" className="hover:text-[#ff9277]">+56 9 4961 0802</a></div></div></footer>
    </div>
  );
}
