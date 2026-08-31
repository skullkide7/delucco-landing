import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  ChevronRight,
  Menu,
  ReceiptText,
  ShieldCheck,
  WalletCards,
  X,
} from "lucide-react";

const whatsapp = "https://wa.me/56949610802";

const services = [
  {
    number: "01",
    icon: Calculator,
    type: "Para empresas",
    title: "Contabilidad completa",
    description:
      "Gestión mensual, impuestos, remuneraciones, balances y reportes para operar con claridad.",
  },
  {
    number: "02",
    icon: ReceiptText,
    type: "Para pymes",
    title: "Contabilidad simplificada",
    description:
      "Registro de compras y ventas, obligaciones mensuales y acompañamiento continuo.",
  },
  {
    number: "03",
    icon: Building2,
    type: "Para emprendedores",
    title: "Creación de empresas",
    description:
      "Constitución, inicio de actividades y configuración tributaria para comenzar bien.",
  },
  {
    number: "04",
    icon: WalletCards,
    type: "Liquidez inmediata",
    title: "Factoring",
    description:
      "Anticipa tus facturas y mejora el flujo de caja para seguir avanzando.",
  },
  {
    number: "05",
    icon: ChartNoAxesCombined,
    type: "Para empresas",
    title: "Auditoría financiera",
    description:
      "Identifica oportunidades y fugas de caja con análisis profesional y accionable.",
  },
  {
    number: "06",
    icon: ShieldCheck,
    type: "Para empresas",
    title: "Gestión tributaria",
    description:
      "Regulariza contingencias y cumple con la normativa vigente con tranquilidad.",
  },
];

const values = [
  "Experiencia comprobada con pymes y empresas.",
  "Atención cercana y respuestas claras.",
  "Cumplimiento actualizado y sin riesgos evitables.",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f7f5] text-[#132a3c]">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "border-b border-[#d8e0dc] bg-[#f6f7f5]/95 shadow-[0_8px_30px_rgba(19,42,60,0.06)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 lg:px-10">
          <a href="#inicio" aria-label="Delucco, inicio" className="flex items-center">
            <img
              src="/manus-storage/delucco-logo_f518a5bd.png"
              alt="Delucco"
              className={`h-9 w-auto object-contain transition-all ${
                scrolled || menuOpen ? "brightness-0 saturate-100" : ""
              }`}
            />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {[
              ["Servicios", "#servicios"],
              ["Quiénes somos", "#nosotros"],
              ["Números", "#numeros"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={`text-[11px] font-bold uppercase tracking-[0.17em] transition-colors hover:text-[#62d7b5] ${
                  scrolled ? "text-[#193245]" : "text-white/85"
                }`}
              >
                {label}
              </a>
            ))}
            <a
              href="https://portal.delucco.cl"
              target="_blank"
              rel="noreferrer"
              className={`rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5 ${
                scrolled
                  ? "border-[#193245] text-[#193245] hover:bg-[#193245] hover:text-white"
                  : "border-white/50 text-white hover:border-white hover:bg-white hover:text-[#193245]"
              }`}
            >
              Acceso clientes
            </a>
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${
              scrolled || menuOpen ? "text-[#193245]" : "text-white"
            }`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={23} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#d8e0dc] bg-[#f6f7f5] px-5 pb-6 pt-3 lg:hidden" aria-label="Menú móvil">
            <div className="mx-auto flex max-w-[1280px] flex-col">
              {[
                ["Servicios", "#servicios"],
                ["Quiénes somos", "#nosotros"],
                ["Números", "#numeros"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="border-b border-[#d8e0dc] py-4 text-sm font-semibold text-[#193245]"
                >
                  {label}
                </a>
              ))}
              <a
                href="https://portal.delucco.cl"
                target="_blank"
                rel="noreferrer"
                className="mt-5 w-fit rounded-full bg-[#193245] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
              >
                Acceso clientes
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="relative isolate overflow-hidden bg-[#183247] pb-16 pt-32 text-white sm:pb-24 sm:pt-40">
          <div className="hero-grid absolute inset-0 opacity-50" />
          <div className="absolute -right-32 top-10 h-[500px] w-[500px] rounded-full bg-[#62d7b5]/15 blur-3xl" />
          <div className="absolute bottom-0 left-[9%] h-[260px] w-[260px] rounded-full bg-[#7cc9f0]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-[1280px] gap-14 px-5 lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:px-10">
            <div className="max-w-3xl">
              <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.21em] text-[#81e2c5]">
                <span className="h-px w-8 bg-[#81e2c5]" />
                Consultoría · Auditoría · Finanzas
              </p>
              <h1 className="max-w-3xl font-display text-[clamp(3.15rem,6.7vw,6.7rem)] font-medium leading-[0.92] tracking-[-0.055em]">
                Orden financiero para decisiones que hacen crecer tu negocio.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
                Contabilidad, asesoría tributaria y soluciones financieras en un solo equipo. Claridad para gestionar hoy y proyectar el siguiente paso.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#7be0c1] px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#123045] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
                >
                  Agenda una consulta
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#servicios"
                  className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Ver servicios
                  <ArrowDownRight size={15} />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[450px] lg:mx-0 lg:ml-auto">
              <div className="absolute -left-4 top-14 h-28 w-28 rounded-full border border-[#7be0c1]/40" />
              <div className="relative overflow-hidden rounded-[1.7rem] border border-white/15 bg-white/[0.09] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
                <div className="mb-12 flex items-center justify-between">
                  <span className="rounded-full bg-[#7be0c1]/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#9ce9d1]">Visión integral</span>
                  <BarChart3 className="text-[#7be0c1]" size={20} />
                </div>
                <p className="font-display text-3xl leading-[1.05] tracking-[-0.04em] sm:text-4xl">Tu operación, en orden.</p>
                <div className="mt-7 grid grid-cols-3 gap-2 border-t border-white/15 pt-5">
                  {["Contabilidad", "Tributaria", "Finanzas"].map((item, index) => (
                    <div key={item} className="min-w-0">
                      <span className="text-[10px] font-bold text-[#7be0c1]">0{index + 1}</span>
                      <p className="mt-1 text-[10px] leading-4 text-white/65">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-20 bg-[#f6f7f5] py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
            <div className="grid gap-8 border-b border-[#ced9d5] pb-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
              <p className="section-label">01 / Servicios</p>
              <div className="lg:max-w-2xl">
                <h2 className="font-display text-4xl leading-[0.96] tracking-[-0.045em] text-[#173246] sm:text-5xl">Soluciones para cada etapa de tu empresa.</h2>
                <p className="mt-5 max-w-xl leading-7 text-[#5a6d75]">Elegimos lo esencial: especialistas y herramientas para responder a lo que tu negocio necesita hoy.</p>
              </div>
            </div>

            <div className="grid border-l border-[#ced9d5] sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <a
                    key={service.title}
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="service-card group border-b border-r border-[#ced9d5] p-6 sm:p-7 lg:min-h-[300px] lg:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-[10px] font-bold tracking-[0.15em] text-[#668078]">{service.number}</span>
                      <Icon size={22} strokeWidth={1.45} className="text-[#2aa880] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
                    </div>
                    <div className="mt-12">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#4d9d85]">{service.type}</p>
                      <h3 className="mt-3 font-display text-2xl leading-[1.02] tracking-[-0.03em] text-[#173246]">{service.title}</h3>
                      <p className="mt-3 max-w-xs text-sm leading-6 text-[#62737a]">{service.description}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#173246] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      Conversemos <ChevronRight size={14} />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="nosotros" className="scroll-mt-20 bg-[#dfe9e3] py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1280px] gap-12 px-5 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -left-3 -top-3 h-full w-full rounded-[1.8rem] border border-[#2aa880]/55" />
              <img
                src="/manus-storage/delucco-equipo_606247f5.png"
                alt="Equipo de profesionales de Delucco"
                className="relative aspect-[1.14/1] w-full rounded-[1.8rem] object-cover object-center grayscale-[15%]"
              />
              <div className="absolute bottom-5 right-5 max-w-[184px] rounded-2xl bg-[#173246] p-4 text-white shadow-xl sm:bottom-7 sm:right-7 sm:p-5">
                <BadgeCheck size={20} className="mb-3 text-[#7be0c1]" />
                <p className="text-sm leading-5 text-white/85">Expertos disponibles para tus requerimientos.</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="section-label text-[#3f7668]">02 / Quiénes somos</p>
              <h2 className="mt-7 max-w-xl font-display text-4xl leading-[0.96] tracking-[-0.045em] text-[#173246] sm:text-5xl">No solo contabilidad: acompañamiento real.</h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#46616a]">Somos un equipo de contadores, auditores y abogados senior. Lideramos, administramos y supervisamos los procesos que sostienen la gestión de nuestros clientes.</p>
              <div className="mt-9 border-t border-[#adc7bd]">
                {values.map((value, index) => (
                  <div key={value} className="flex items-center gap-4 border-b border-[#adc7bd] py-4">
                    <span className="font-display text-xl text-[#2aa880]">0{index + 1}</span>
                    <p className="text-sm font-medium text-[#29434c]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="numeros" className="scroll-mt-20 bg-[#f6f7f5] py-20 sm:py-28">
          <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="section-label">03 / Números</p>
                <h2 className="mt-7 max-w-2xl font-display text-4xl leading-[0.96] tracking-[-0.045em] text-[#173246] sm:text-5xl">Una propuesta clara, de punta a punta.</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#62737a]">Los números no son solo resultados: son información para decidir con seguridad.</p>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-[1.6rem] bg-[#cad7d1] sm:grid-cols-3">
              <div className="bg-[#183247] p-8 text-white sm:p-10">
                <p className="font-display text-5xl tracking-[-0.06em] text-[#7be0c1] sm:text-6xl">30, 60<span className="text-3xl">+</span></p>
                <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8fddd0]">Días para anticipar facturas</p>
                <p className="mt-3 text-sm leading-6 text-white/65">Alternativas de liquidez para que el flujo de caja no frene tu operación.</p>
              </div>
              <div className="bg-[#edf1ee] p-8 sm:p-10">
                <p className="font-display text-5xl tracking-[-0.06em] text-[#173246] sm:text-6xl">09</p>
                <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.15em] text-[#377b69]">Soluciones especializadas</p>
                <p className="mt-3 text-sm leading-6 text-[#62737a]">Desde crear tu empresa hasta proyectar su siguiente decisión financiera.</p>
              </div>
              <div className="bg-[#7be0c1] p-8 sm:p-10">
                <p className="font-display text-5xl tracking-[-0.06em] text-[#173246] sm:text-6xl">01</p>
                <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.15em] text-[#275849]">Partner integral</p>
                <p className="mt-3 text-sm leading-6 text-[#315b54]">Contabilidad, auditoría y finanzas coordinadas por un mismo equipo.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#173246] py-20 text-white sm:py-28">
          <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-10 px-5 lg:flex-row lg:items-end lg:px-10">
            <div className="max-w-2xl">
              <p className="section-label text-[#7be0c1]">Hablemos</p>
              <h2 className="mt-7 font-display text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl">Dale a tu negocio la claridad que necesita.</h2>
            </div>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#173246] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
            >
              Hablar por WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#102534] py-9 text-white/60">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 sm:flex-row sm:items-end sm:justify-between lg:px-10">
          <div>
            <p className="font-display text-xl tracking-[-0.03em] text-white">DELUCCO</p>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Consultoría · Auditoría · Finanzas</p>
          </div>
          <div className="flex flex-col gap-2 text-sm sm:items-end">
            <a href="mailto:contacto@delucco.cl" className="transition-colors hover:text-[#7be0c1]">contacto@delucco.cl</a>
            <a href="tel:+56949610802" className="transition-colors hover:text-[#7be0c1]">+56 9 4961 0802</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
