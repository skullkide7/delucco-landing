import { useEffect, useRef, useState } from "react";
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
  Instagram,
  Linkedin,
  Menu,
  Palette,
  Scale,
  X,
  Upload,
  Youtube,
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
    title: "Creación de empresas... y asesoría legal",
    description:
      "Constitución, inicio de actividades, configuración tributaria y asesoría legal para partir con una base sólida.",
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
  {
    number: "08",
    icon: Palette,
    tag: "Identidad y comunicación",
    title: "Diseño gráfico",
    description:
      "Creamos piezas visuales claras y coherentes para comunicar mejor tu marca y tus servicios.",
  },
];

const principles = [
  ["01", "Criterio", "Traducimos números complejos en decisiones concretas."],
  ["02", "Cercanía", "Un equipo disponible, que entiende el contexto de tu negocio."],
  ["03", "Proyección", "Ordenamos el presente para construir lo que sigue."],
];

function NumberCard({ target, prefix = "", label, description, className, numberClass }: { target: number; prefix?: string; label: string; description: string; className: string; numberClass: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const duration = 1100;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return <div className={`${className} p-7 sm:p-9`}><p className={`font-display text-6xl font-bold tracking-[-0.07em] sm:text-7xl ${numberClass}`}>{prefix}{String(count).padStart(2, "0")}</p><p className="mt-10 text-[10px] font-extrabold uppercase tracking-[0.15em] opacity-90">{label}</p><p className="mt-3 max-w-xs text-sm leading-6 opacity-75">{description}</p></div>;
}

const VIDEO_DB = "delucco-short-videos";

function openVideoDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(VIDEO_DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("videos");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveVideo(key: string, file: File) {
  const db = await openVideoDb();
  await new Promise<void>((resolve, reject) => { const request = db.transaction("videos", "readwrite").objectStore("videos").put({ blob: file, name: file.name }, key); request.onsuccess = () => resolve(); request.onerror = () => reject(request.error); });
  db.close();
}

async function getVideo(key: string): Promise<{ blob: Blob; name: string } | null> {
  const db = await openVideoDb();
  const result = await new Promise<{ blob: Blob; name: string } | undefined>((resolve, reject) => { const request = db.transaction("videos", "readonly").objectStore("videos").get(key); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
  db.close();
  return result ?? null;
}

async function removeVideo(key: string) {
  const db = await openVideoDb();
  await new Promise<void>((resolve, reject) => { const request = db.transaction("videos", "readwrite").objectStore("videos").delete(key); request.onsuccess = () => resolve(); request.onerror = () => reject(request.error); });
  db.close();
}

function VideoShortCard({ number }: { number: string }) {
  const key = `short-${number}`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    getVideo(key).then((saved) => { if (active && saved) { setPreview(URL.createObjectURL(saved.blob)); setFileName(saved.name); } }).catch(() => undefined);
    return () => { active = false; };
  }, [key]);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setSaving(true);
    try { await saveVideo(key, file); setPreview((previous) => { if (previous) URL.revokeObjectURL(previous); return URL.createObjectURL(file); }); setFileName(file.name); } finally { setSaving(false); }
  };

  const clearVideo = async () => { await removeVideo(key); setPreview((previous) => { if (previous) URL.revokeObjectURL(previous); return null; }); setFileName(null); if (inputRef.current) inputRef.current.value = ""; };

  if (preview) return <div className="short-card short-card-filled group"><video src={preview} aria-label={`Short ${number}`} className="h-full w-full object-cover" controls muted loop playsInline autoPlay /><div className="short-card-actions"><span title={fileName ?? "Video cargado"}>{saving ? "Guardando…" : fileName}</span><div><label className="short-action">Reemplazar<input ref={inputRef} type="file" accept=".mov,video/quicktime,video/mp4,video/webm" className="sr-only" onChange={(event) => handleFile(event.target.files?.[0])} /></label><button type="button" className="short-action" onClick={clearVideo}>Eliminar</button></div></div></div>;

  return <label className="short-card group"><input ref={inputRef} type="file" accept=".mov,video/quicktime,video/mp4,video/webm" className="sr-only" onChange={(event) => handleFile(event.target.files?.[0])} /><span className="short-number">{number}</span><Upload size={22} className="text-[#3C3D9F] transition-transform group-hover:-translate-y-1" /><span className="mt-3 text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#3C3D9F]">Cargar video</span><span className="mt-1 text-center text-xs text-[#6670a4]">MOV recomendado · MP4 · WebM</span></label>;
}

function FictionalChart() {
  return <div className="fictional-chart mt-5 border border-white/15 bg-[#30318b]/75 p-4 backdrop-blur-sm sm:p-5" aria-label="Gráfico ficticio de evolución mensual de rentabilidad y ventas"><div className="flex items-start justify-between gap-4"><div><p className="mt-1 text-sm font-bold text-white">Evolución de rentabilidad / ventas</p></div><span className="text-[9px] font-bold text-white/50">2026</span></div><div className="relative mt-4 h-[104px]"><div className="absolute left-0 top-0 flex h-full flex-col justify-between text-[8px] text-white/45"><span>30%</span><span>20%</span><span>10%</span><span>0%</span></div><svg viewBox="0 0 520 105" preserveAspectRatio="none" className="ml-8 h-full w-[calc(100%-32px)] overflow-visible"><path d="M0 86 L65 78 L130 81 L195 62 L260 67 L325 48 L390 54 L455 30 L520 20" fill="none" stroke="#7F8BCB" strokeWidth="3" strokeLinecap="round" className="chart-line" /><path d="M0 86 L65 78 L130 81 L195 62 L260 67 L325 48 L390 54 L455 30 L520 20 L520 105 L0 105 Z" fill="url(#chartFill)" opacity=".18" /><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7F8BCB" /><stop offset="100%" stopColor="#7F8BCB" stopOpacity="0" /></linearGradient></defs>{[[0,86],[65,78],[130,81],[195,62],[260,67],[325,48],[390,54],[455,30],[520,20]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#ffffff" className="chart-dot" />)}</svg></div><div className="ml-8 mt-1 flex justify-between text-[8px] text-white/45"><span>Ene</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div></div>;
}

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
    <div className="min-h-screen overflow-x-hidden bg-[#ffffff] text-[#3C3D9F]">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || menuOpen ? "border-b border-[#d9d2c8] bg-[#ffffff]/95 shadow-[0_10px_30px_rgba(32,44,59,0.06)] backdrop-blur-md" : "bg-transparent"}`}>
        <div className="mx-auto flex h-[78px] max-w-[1320px] items-center justify-between px-5 lg:px-10">
          <a href="#inicio" aria-label="Delucco, inicio" className="flex items-center">
            <img src="/manus-storage/delucco-logo_f518a5bd.png" alt="Delucco" className={`h-9 w-auto object-contain ${scrolled || menuOpen ? "brightness-0" : ""}`} />
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {[["Servicios", "#servicios"], ["Nosotros", "#nosotros"], ["Misión / visión", "#mision-vision"], ["Contacto", "#contacto"]].map(([label, href]) => (
              <a key={href} href={href} className={`text-[10px] font-extrabold uppercase tracking-[0.19em] transition-colors hover:text-[#3C3D9F] ${scrolled ? "text-[#3C3D9F]" : "text-white/85"}`}>{label}</a>
            ))}
            <a href="https://portal.delucco.cl" target="_blank" rel="noreferrer" className={`rounded-sm border px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5 ${scrolled ? "border-[#3C3D9F] text-[#3C3D9F] hover:bg-[#3C3D9F] hover:text-white" : "border-white/50 text-white hover:bg-white hover:text-[#3C3D9F]"}`}>Acceso clientes</a>
          </nav>
          <button type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className={`grid h-10 w-10 place-items-center lg:hidden ${scrolled || menuOpen ? "text-[#3C3D9F]" : "text-white"}`}>{menuOpen ? <X size={22} /> : <Menu size={23} />}</button>
        </div>
        {menuOpen && <nav className="border-t border-[#d9d2c8] bg-[#ffffff] px-5 pb-6 pt-2 lg:hidden" aria-label="Menú móvil"><div className="flex flex-col">{[["Servicios", "#servicios"], ["Nosotros", "#nosotros"], ["Misión / visión", "#mision-vision"], ["Contacto", "#contacto"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-[#d9d2c8] py-4 text-sm font-bold text-[#3C3D9F]">{label}</a>)}<div className="mobile-menu-socials"><span>Redes</span><div className="flex items-center gap-2"><button type="button" aria-label="Instagram, enlace próximamente" className="social-placeholder"><Instagram size={17} /></button><button type="button" aria-label="LinkedIn, enlace próximamente" className="social-placeholder"><Linkedin size={17} /></button><button type="button" aria-label="YouTube, enlace próximamente" className="social-placeholder"><Youtube size={17} /></button><button type="button" aria-label="TikTok, enlace próximamente" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M15.7 3h3.1c.2 1.8 1.2 3.1 3.2 3.5v3.2c-1.2 0-2.3-.3-3.2-.9v6.1c0 4-2.7 6.1-6 6.1-3 0-5.4-2-5.4-5 0-3.4 3-5.5 6.6-4.8v3.3c-1.8-.5-3.3.1-3.3 1.6 0 1 .8 1.7 1.9 1.7 1.2 0 2.4-.7 2.4-2.8V3h.7Z" /></svg></button><button type="button" aria-label="Facebook, enlace próximamente" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1Z" /></svg></button></div></div><a href="https://portal.delucco.cl" target="_blank" rel="noreferrer" className="mt-5 w-fit bg-[#3C3D9F] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white">Acceso clientes</a></div></nav>}
      </header>

      <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp" className="whatsapp-float"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.5a12.5 12.5 0 0 0-10.8 18.8L3.5 28.5l6.4-1.7A12.5 12.5 0 1 0 16 3.5Zm0 22.7c-2 0-3.9-.6-5.5-1.7l-.4-.3-3.8 1 1-3.7-.3-.4A10.3 10.3 0 1 1 16 26.2Zm5.7-7.7c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.4 4.7 2 .8 2.7.9 3.7.8.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.2-.1-.4-.2-.9-.4Z" /></svg><span className="sr-only">WhatsApp</span></a>
      <main>
        <section id="inicio" className="relative isolate overflow-hidden bg-[#3C3D9F] pb-10 pt-20 text-white sm:pb-12 sm:pt-28">
          <div className="hero-grid absolute inset-0 opacity-60" />
          <div className="absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#7F8BCB]/20 blur-3xl" />
          <div className="relative mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="hero-socials mb-8 hidden items-center justify-end gap-2 lg:flex"><button type="button" aria-label="Instagram, enlace próximamente" className="social-placeholder"><Instagram size={17} /></button><button type="button" aria-label="LinkedIn, enlace próximamente" className="social-placeholder"><Linkedin size={17} /></button><button type="button" aria-label="YouTube, enlace próximamente" className="social-placeholder"><Youtube size={17} /></button><button type="button" aria-label="TikTok, enlace próximamente" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M15.7 3h3.1c.2 1.8 1.2 3.1 3.2 3.5v3.2c-1.2 0-2.3-.3-3.2-.9v6.1c0 4-2.7 6.1-6 6.1-3 0-5.4-2-5.4-5 0-3.4 3-5.5 6.6-4.8v3.3c-1.8-.5-3.3.1-3.3 1.6 0 1 .8 1.7 1.9 1.7 1.2 0 2.4-.7 2.4-2.8V3h.7Z" /></svg></button><button type="button" aria-label="Facebook, enlace próximamente" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1Z" /></svg></button></div>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(390px,0.92fr)] lg:gap-14">
              <div className="max-w-4xl">
                <h1 className="max-w-4xl font-display text-[clamp(3.6rem,7.5vw,8.5rem)] font-bold leading-[0.84] tracking-[-0.065em]">Las cuentas claras abren nuevas posibilidades.</h1>
                <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">Hacemos contabilidad y finanzas con una mirada práctica. Sumamos asesoría legal, programación de aplicaciones y automatización con Inteligencia Artificial para que tu empresa opere mejor, decida con información y avance con más claridad.</p>
              </div>
              <div className="relative w-full max-w-[500px] lg:ml-auto">
                <div className="absolute -left-8 -top-8 h-24 w-24 border border-[#7F8BCB]/60" />
                <div className="relative border border-white/20 bg-white/[0.08] p-6 backdrop-blur-sm sm:p-8">
                  <div className="flex items-start justify-between"><span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#7F8BCB]">Delucco / 2026</span><BarChart3 className="text-[#7F8BCB]" size={21} /></div>
                  <div className="mt-12"><p className="font-display text-4xl font-bold leading-[0.95] tracking-[-0.05em]">De la operación a la visión financiera.</p><div className="mt-7 grid grid-cols-4 gap-3 border-t border-white/15 pt-5">{[["01", "Orden"], ["02", "Análisis"], ["03", "Proyección"], ["04", "Decisión"]].map(([num, label]) => <div key={num}><span className="text-[10px] font-extrabold text-[#7F8BCB]">{num}</span><p className="mt-1 text-[10px] text-white/60">{label}</p></div>)}</div></div>
                </div>
                                <FictionalChart />
<div className="mt-4 grid grid-cols-2 gap-3"><a href={whatsapp} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 bg-white w-full justify-center px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#3C3D9F] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]">Agenda una consulta <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a><a href="#servicios" className="inline-flex items-center gap-3 border border-white/40 w-full justify-center px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white transition-colors hover:border-white hover:bg-white/10">Explorar servicios <ChevronRight size={15} /></a></div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-20 bg-[#ffffff] py-14 sm:py-20"><div className="mx-auto max-w-[1320px] px-5 lg:px-10"><div className="grid gap-8 border-b border-[#d9dcf1] pb-10 lg:grid-cols-1 lg:items-start"><p className="section-label">01 / Lo que hacemos</p><div className="max-w-3xl"><h2 className="font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">Somos tus aliados en el mercado</h2><p className="mt-5 max-w-4xl text-base leading-7 text-[#6670a4]">Desde la operación diaria hasta la innovación, combinamos contabilidad, finanzas, asesoría legal y tecnología para que tu empresa encuentre respuestas claras y avance con confianza.</p></div></div><div className="mt-7 grid border-l border-[#d9dcf1] sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => { const Icon = service.icon; return <a key={service.title} href={whatsapp} target="_blank" rel="noreferrer" className="service-card group border-b border-r border-[#d9dcf1] p-6 sm:p-7 lg:min-h-[315px] lg:p-8"><div className="flex items-start justify-between"><span className="text-[11px] font-extrabold tracking-[0.12em] text-[#7F8BCB]">{service.number}</span><Icon size={23} strokeWidth={1.5} className="text-[#3C3D9F] transition-transform duration-300 group-hover:-translate-y-1" /></div><div className="mt-12"><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#3C3D9F]">{service.tag}</p><h3 className="mt-3 max-w-[280px] font-display text-2xl font-bold leading-[0.98] tracking-[-0.035em] text-[#3C3D9F]">{service.title}</h3><p className="mt-4 max-w-xs text-sm leading-6 text-[#6670a4]">{service.description}</p></div><span className="mt-6 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#3C3D9F] opacity-0 transition-opacity group-hover:opacity-100">Conversemos <ChevronRight size={14} /></span></a> })}</div></div></section>

        <section id="nosotros" className="scroll-mt-20 bg-[#eef0ff] py-10 sm:py-14">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-6 flex flex-col gap-2 border-b border-[#c7ccef] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="section-label text-[#3C3D9F]">02 / Equipo</p>
              <p className="text-xs leading-5 text-[#6670a4] sm:text-right lg:whitespace-nowrap">Personas y tecnología para acompañar cada decisión.</p>
            </div>
            <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-7">
              <div className="w-full max-w-[500px]">
                <div className="relative border border-[#3C3D9F] p-3 sm:p-4">
                  <div className="bg-white p-3 sm:p-4">
                    <img src="/manus-storage/delucco-equipo_606247f5.png" alt="Equipo de profesionales de Delucco" className="mx-auto block h-auto w-full object-contain" />
                  </div>
                </div>
                <div className="relative z-10 -mt-4 ml-4 max-w-[290px] bg-[#3C3D9F] p-4 text-white shadow-lg sm:ml-8 sm:p-5">
                  <BadgeCheck size={20} className="mb-2 text-[#7F8BCB]" />
                  <p className="text-sm leading-5">Contadores, auditores, abogados senior y programadores.</p>
                </div>
                <div className="mt-6 grid border-t border-[#c7ccef] sm:grid-cols-3 sm:gap-4">
                  {principles.map(([num, title, text]) => <div key={num} className="grid grid-cols-[32px_1fr] gap-3 border-b border-[#c7ccef] py-4 sm:block sm:border-b-0 sm:py-4"><span className="font-display text-xl font-bold text-[#3C3D9F]">{num}</span><div><p className="text-sm font-extrabold text-[#3C3D9F]">{title}</p><p className="mt-1 text-xs leading-5 text-[#6670a4]">{text}</p></div></div>)}
                </div>
              </div>
              <div className="w-full max-w-none">
                <h2 className="w-full max-w-none font-display text-4xl font-bold leading-[0.92] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">Un equipo que entiende tus números y tu próximo paso.</h2>
                <p className="mt-5 w-full max-w-none text-base leading-7 text-[#6670a4]">Nuestro equipo lidera, administra, planifica y supervisa de manera eficiente los procesos contables y financieros de nuestros clientes. Sumamos experiencia profesional y capacidades tecnológicas para convertir cada dato en una decisión.</p>
                <p className="mt-4 w-full max-w-none text-base leading-7 text-[#6670a4]">Trabajamos contigo para dar contexto a la información, anticipar escenarios y construir una gestión más ordenada, simple y preparada para el crecimiento.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="mision-vision" className="scroll-mt-20 bg-[#ffffff] py-14 sm:py-20"><div className="mx-auto max-w-[1320px] px-5 lg:px-10"><div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#d9dcf1] pb-8 lg:flex-row lg:items-end"><div><p className="section-label">03 / Misión / visión</p><h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">Más tiempo para hacer crecer tu empresa.</h2></div><p className="max-w-sm text-sm leading-6 text-[#6670a4]">Expertos que ordenan la administración para que puedas concentrarte en el corazón de tu negocio.</p></div><div className="grid gap-px bg-[#d9dcf1] sm:grid-cols-3"><NumberCard target={1} label="Partner integral" description="Un mismo equipo para ordenar, analizar y proyectar." className="bg-[#3C3D9F] text-white" numberClass="text-white" /><NumberCard target={7} label="Servicios integrados" description="Una oferta compacta para resolver desde la operación hasta la innovación." className="bg-[#7F8BCB] text-white" numberClass="text-white" /><NumberCard target={20} prefix="+" label="Empresas confían en nosotros" description="Acompañamos a empresas y pymes con soluciones claras y cercanas." className="bg-[#3C3D9F] text-white" numberClass="text-white" /></div><div className="mt-10 grid gap-px bg-[#d9dcf1] lg:grid-cols-2"><article className="bg-[#3C3D9F] p-7 text-white sm:p-10"><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#7F8BCB]">Misión</p><p className="mt-10 max-w-xl font-display text-2xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-4xl">Liberar a las empresas del gasto de tiempo destinado a mantener funciones administrativas.</p><p className="mt-6 max-w-xl text-sm leading-6 text-white/70">A través de nosotros como tu socio de negocios, queremos que puedas concentrarte solo en el crecimiento de tu empresa.</p></article><article className="bg-[#7F8BCB] p-7 text-[#3C3D9F] sm:p-10"><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#eef0ff]">Visión</p><p className="mt-10 max-w-xl font-display text-2xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-4xl">Democratizar el acceso a la información financiera construida por expertos.</p><p className="mt-6 max-w-xl text-sm leading-6 text-[#3C3D9F]/75">Permitir a las empresas del mundo concentrarse en el corazón de su negocio: la operación y la venta de sus productos y servicios, recibiendo un servicio excepcional a manos de expertos en finanzas y administración.</p></article></div></div></section>

        <section id="contacto" className="scroll-mt-20 bg-[#eef0ff] py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-8 flex flex-col gap-3 border-b border-[#c7ccef] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="section-label text-[#3C3D9F]">04 / Formulario de contacto</p><h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">Conversemos sobre lo que tu empresa necesita.</h2></div>
              <p className="max-w-xs text-sm leading-6 text-[#6670a4] sm:text-right">Cuéntanos brevemente tu desafío y te contactaremos para orientarte.</p>
            </div>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
              <form className="contact-form grid gap-4" onSubmit={(event) => event.preventDefault()}>
                <div className="grid gap-4 sm:grid-cols-2"><label>Nombre y apellido<input required type="text" placeholder="Tu nombre" /></label><label>Empresa<input required type="text" placeholder="Nombre de tu empresa" /></label></div>
                <div className="grid gap-4 sm:grid-cols-2"><label>Correo electrónico<input required type="email" placeholder="correo@empresa.cl" /></label><label>Teléfono<input type="tel" placeholder="+56 9" /></label></div>
                <label>Servicio de interés<select defaultValue=""><option value="" disabled>Selecciona una opción</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
                <label>Mensaje<textarea required rows={4} placeholder="¿En qué podemos ayudarte?" /></label>
                <button type="submit" className="mt-2 inline-flex w-fit items-center gap-3 bg-[#3C3D9F] px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white transition-transform hover:-translate-y-0.5 active:scale-[0.97]">Enviar consulta <ArrowUpRight size={15} /></button>
              </form>
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
                <VideoShortCard number="01" />
                <VideoShortCard number="02" />
                <VideoShortCard number="03" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#3C3D9F] py-14 text-white sm:py-18"><div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-5 lg:flex-row lg:items-end lg:px-10"><div className="max-w-2xl"><p className="section-label text-[#7F8BCB]">Hablemos</p><h2 className="mt-6 font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] sm:text-6xl">Tu próximo avance empieza con una conversación.</h2></div><div className="flex flex-col items-start gap-4 lg:items-end"><div className="flex flex-col items-start gap-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white/70 lg:items-end"><a href="/politicas-de-privacidad" className="transition-colors hover:text-white">Políticas de privacidad</a><a href="/terminos-y-condiciones" className="transition-colors hover:text-white">Términos y condiciones</a><a href="mailto:contacto@delucco.cl?subject=Trabaja%20con%20nosotros" className="transition-colors hover:text-white">Trabaja con nosotros</a></div><div className="flex items-center gap-2" aria-label="Redes sociales"><button type="button" aria-label="Instagram, enlace próximamente" className="social-placeholder"><Instagram size={17} /></button><button type="button" aria-label="LinkedIn, enlace próximamente" className="social-placeholder"><Linkedin size={17} /></button><button type="button" aria-label="YouTube, enlace próximamente" className="social-placeholder"><Youtube size={17} /></button><button type="button" aria-label="TikTok, enlace próximamente" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M15.7 3h3.1c.2 1.8 1.2 3.1 3.2 3.5v3.2c-1.2 0-2.3-.3-3.2-.9v6.1c0 4-2.7 6.1-6 6.1-3 0-5.4-2-5.4-5 0-3.4 3-5.5 6.6-4.8v3.3c-1.8-.5-3.3.1-3.3 1.6 0 1 .8 1.7 1.9 1.7 1.2 0 2.4-.7 2.4-2.8V3h.7Z" /></svg></button><button type="button" aria-label="Facebook, enlace próximamente" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1Z" /></svg></button></div><span className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-white/70">Síguenos para conocer más</span></div></div></section>
      </main>
      <footer className="bg-[#30318b] py-9 text-white/60"><div className="mx-auto flex max-w-[1320px] flex-col gap-7 px-5 sm:flex-row sm:items-end sm:justify-between lg:px-10"><div><p className="font-display text-xl font-bold text-white">DELUCCO</p><p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/40">Consultoría · Auditoría · Finanzas</p></div><div className="flex flex-col gap-2 text-sm sm:items-end"><a href="mailto:contacto@delucco.cl" className="hover:text-[#7F8BCB]">contacto@delucco.cl</a><a href="tel:+56949610802" className="hover:text-[#7F8BCB]">+56 9 4961 0802</a></div></div></footer>
    </div>
  );
}
