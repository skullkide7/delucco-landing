import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Bot,
  ChevronRight,
} from "lucide-react";
import IndicadoresBar from "@/components/IndicadoresBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import ContactVideos from "@/components/ContactVideos";
import SocialIcons from "@/components/SocialIcons";
import { useServices } from "@/data/services";
import { useT } from "@/hooks/useT";

const whatsapp = "https://wa.me/56949610802";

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

function FictionalChart() {
  const t = useT();
  const [m0, m1, m2, m3, m4, m5] = t.hero.chart.months;
  return <div className="fictional-chart mt-5 border border-white/15 bg-[#30318b]/75 p-4 backdrop-blur-sm sm:p-5" aria-label={t.hero.chart.aria}><div className="flex items-start justify-between gap-4"><div><p className="mt-1 text-sm font-bold text-white">{t.hero.chart.title}</p></div><span className="text-[9px] font-bold text-white/50">{t.hero.chart.year}</span></div><div className="relative mt-4 h-[104px]"><div className="absolute left-0 top-0 flex h-full flex-col justify-between text-[8px] text-white/45"><span>30%</span><span>20%</span><span>10%</span><span>0%</span></div><svg viewBox="0 0 520 105" preserveAspectRatio="none" className="ml-8 h-full w-[calc(100%-32px)] overflow-visible"><path d="M0 86 L65 78 L130 81 L195 62 L260 67 L325 48 L390 54 L455 30 L520 20" fill="none" stroke="#7F8BCB" strokeWidth="3" strokeLinecap="round" className="chart-line" /><path d="M0 86 L65 78 L130 81 L195 62 L260 67 L325 48 L390 54 L455 30 L520 20 L520 105 L0 105 Z" fill="url(#chartFill)" opacity=".18" /><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7F8BCB" /><stop offset="100%" stopColor="#7F8BCB" stopOpacity="0" /></linearGradient></defs>{[[0,86],[65,78],[130,81],[195,62],[260,67],[325,48],[390,54],[455,30],[520,20]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#ffffff" className="chart-dot" />)}</svg></div><div className="ml-8 mt-1 flex justify-between text-[8px] text-white/45"><span>{m0}</span><span>{m1}</span><span>{m2}</span><span>{m3}</span><span>{m4}</span><span>{m5}</span></div></div>;
}

export default function Home() {
  const t = useT();
  const services = useServices();
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  // El atributo autoPlay del <video> no siempre alcanza a disparar el
  // primer play() del navegador (visto en vivo: el video del hero quedaba
  // pausado en el frame 1 pese a tener autoPlay+muted+playsInline) — se
  // fuerza acá explícitamente al montar. .catch() silencioso porque, si
  // algún navegador igual lo bloquea, el poster/primer frame queda
  // mostrado igual, sin un error en consola por algo puramente cosmético.
  useEffect(() => {
    heroVideoRef.current?.play().catch(() => {});
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#ffffff] text-[#3C3D9F]">
      <Header />

      <a href={whatsapp} target="_blank" rel="noreferrer" aria-label={t.whatsappAria} className="whatsapp-float"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.5a12.5 12.5 0 0 0-10.8 18.8L3.5 28.5l6.4-1.7A12.5 12.5 0 1 0 16 3.5Zm0 22.7c-2 0-3.9-.6-5.5-1.7l-.4-.3-3.8 1 1-3.7-.3-.4A10.3 10.3 0 1 1 16 26.2Zm5.7-7.7c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.2-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.4 4.7 2 .8 2.7.9 3.7.8.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.2-.1-.4-.2-.9-.4Z" /></svg><span className="sr-only">WhatsApp</span></a>
      <main>
        <section id="inicio" className="relative isolate overflow-hidden bg-[#3C3D9F] pb-10 pt-20 text-white sm:pb-12 sm:pt-24">
          <div className="hero-grid absolute inset-0 opacity-60" />
          <div className="absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#7F8BCB]/20 blur-3xl" />
          <div className="relative mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(390px,0.92fr)] lg:gap-x-14 lg:gap-y-0">
              <div className="hero-socials -mb-4 flex max-w-full flex-col items-end gap-2 lg:col-start-2 lg:row-start-1 lg:mb-0"><IndicadoresBar /><div className="hidden items-center gap-2 lg:flex"><SocialIcons /></div></div>
              <div className="max-w-4xl lg:col-start-1 lg:row-span-2 lg:row-start-1">
                <h1 className="max-w-4xl font-display text-[clamp(3.6rem,7.5vw,8.5rem)] font-bold leading-[0.84] tracking-[-0.065em]">{t.hero.title}</h1>
                <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">{t.hero.subtitle}</p>
              </div>
              <div className="relative w-full max-w-[500px] lg:ml-auto lg:col-start-2 lg:row-start-2">
                <div className="absolute -left-8 -top-8 h-24 w-24 border border-[#7F8BCB]/60" />
                <div className="flex gap-4">
                  {/* Caja del video: sin padding ni fondo propio — cualquiera de
                      los dos habría dejado un borde del color de la tarjeta
                      (bg-white/[0.08]) alrededor del video, que no calza con el
                      fondo real del clip. object-cover + overflow-hidden hace
                      que el video llene la caja exacto, sin descuadre. */}
                  <a href="https://portal.delucco.cl" target="_blank" rel="noreferrer" aria-label={t.hero.loginAria}
                    className="block h-[190px] w-[190px] shrink-0 overflow-hidden border border-white/20 transition-opacity hover:opacity-90">
                    <video ref={heroVideoRef} src="/videos/deluquito-despierto.mp4" autoPlay loop muted playsInline className="h-full w-full object-cover" />
                  </a>
                  <div className="flex flex-1 flex-col border border-white/20 bg-white/[0.08] p-5 backdrop-blur-sm">
                    <div className="flex items-start justify-between"><span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#7F8BCB]">{t.hero.badge}</span><Bot className="text-[#7F8BCB]" size={18} /></div>
                    <div className="flex flex-1 items-center"><p className="font-display text-xl font-bold leading-[1.15] tracking-[-0.02em]">{t.hero.aiCard}</p></div>
                  </div>
                </div>
                                <FictionalChart />
<div className="mt-4 grid grid-cols-2 gap-3"><a href={whatsapp} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 bg-white w-full justify-center px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#3C3D9F] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]">{t.hero.agenda} <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a><a href="#servicios" className="inline-flex items-center gap-3 border border-white/40 w-full justify-center px-5 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white transition-colors hover:border-white hover:bg-white/10">{t.hero.explorar} <ChevronRight size={15} /></a></div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-20 bg-[#ffffff] py-14 sm:py-20"><div className="mx-auto max-w-[1320px] px-5 lg:px-10"><div className="grid gap-8 border-b border-[#d9dcf1] pb-10 lg:grid-cols-1 lg:items-start"><p className="section-label">{t.servicios.label}</p><div className="max-w-3xl"><h2 className="font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">{t.servicios.title}</h2><p className="mt-5 max-w-4xl text-base leading-7 text-[#6670a4]">{t.servicios.subtitle}</p></div></div><div className="mt-7 grid border-l border-[#d9dcf1] sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => { const Icon = service.icon; return <a key={service.title} href={whatsapp} target="_blank" rel="noreferrer" className="service-card group border-b border-r border-[#d9dcf1] p-6 sm:p-7 lg:min-h-[315px] lg:p-8"><div className="flex items-start justify-between"><span className="text-[11px] font-extrabold tracking-[0.12em] text-[#7F8BCB]">{service.number}</span><Icon size={23} strokeWidth={1.5} className="text-[#3C3D9F] transition-transform duration-300 group-hover:-translate-y-1" /></div><div className="mt-12"><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#3C3D9F]">{service.tag}</p><h3 className="mt-3 max-w-[280px] font-display text-2xl font-bold leading-[0.98] tracking-[-0.035em] text-[#3C3D9F]">{service.title}</h3><p className="mt-4 max-w-xs text-sm leading-6 text-[#6670a4]">{service.description}</p></div><span className="mt-6 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#3C3D9F] opacity-0 transition-opacity group-hover:opacity-100">{t.servicios.conversemos} <ChevronRight size={14} /></span></a> })}</div></div></section>

        <section id="nosotros" className="scroll-mt-20 bg-[#eef0ff] py-10 sm:py-14">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-6 flex flex-col gap-2 border-b border-[#c7ccef] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="section-label text-[#3C3D9F]">{t.nosotros.label}</p>
              <p className="text-xs leading-5 text-[#6670a4] sm:text-right lg:whitespace-nowrap">{t.nosotros.subtitle}</p>
            </div>
            <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-7">
              <div className="w-full max-w-[500px]">
                <div className="relative border border-[#3C3D9F] p-3 sm:p-4">
                  <div className="bg-white p-3 sm:p-4">
                    <img src="/delucco-equipo.png" alt={t.nosotros.imgAlt} className="mx-auto block h-auto w-full object-contain" />
                  </div>
                </div>
                <div className="relative z-10 -mt-4 ml-4 max-w-[290px] bg-[#3C3D9F] p-4 text-white shadow-lg sm:ml-8 sm:p-5">
                  <BadgeCheck size={20} className="mb-2 text-[#7F8BCB]" />
                  <p className="text-sm leading-5">{t.nosotros.badge}</p>
                </div>
                <div className="mt-6 grid border-t border-[#c7ccef] sm:grid-cols-3 sm:gap-4">
                  {t.principles.map(([num, title, text]) => <div key={num} className="grid grid-cols-[32px_1fr] gap-3 border-b border-[#c7ccef] py-4 sm:block sm:border-b-0 sm:py-4"><span className="font-display text-xl font-bold text-[#3C3D9F]">{num}</span><div><p className="text-sm font-extrabold text-[#3C3D9F]">{title}</p><p className="mt-1 text-xs leading-5 text-[#6670a4]">{text}</p></div></div>)}
                </div>
              </div>
              <div className="w-full max-w-none">
                <h2 className="w-full max-w-none font-display text-4xl font-bold leading-[0.92] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">{t.nosotros.title}</h2>
                <p className="mt-5 w-full max-w-none text-base leading-7 text-[#6670a4]">{t.nosotros.p1}</p>
                <p className="mt-4 w-full max-w-none text-base leading-7 text-[#6670a4]">{t.nosotros.p2}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="mision-vision" className="scroll-mt-20 bg-[#ffffff] py-14 sm:py-20"><div className="mx-auto max-w-[1320px] px-5 lg:px-10"><div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#d9dcf1] pb-8 lg:flex-row lg:items-end"><div><p className="section-label">{t.misionVision.label}</p><h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">{t.misionVision.title}</h2></div><p className="max-w-sm text-sm leading-6 text-[#6670a4]">{t.misionVision.subtitle}</p></div><div className="grid gap-px bg-[#d9dcf1] sm:grid-cols-3"><NumberCard target={1} label={t.misionVision.cards[0].label} description={t.misionVision.cards[0].description} className="bg-[#3C3D9F] text-white" numberClass="text-white" /><NumberCard target={7} label={t.misionVision.cards[1].label} description={t.misionVision.cards[1].description} className="bg-[#7F8BCB] text-white" numberClass="text-white" /><NumberCard target={20} prefix="+" label={t.misionVision.cards[2].label} description={t.misionVision.cards[2].description} className="bg-[#3C3D9F] text-white" numberClass="text-white" /></div><div className="mt-10 grid gap-px bg-[#d9dcf1] lg:grid-cols-2"><article className="bg-[#3C3D9F] p-7 text-white sm:p-10"><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#7F8BCB]">{t.misionVision.mision.label}</p><p className="mt-10 max-w-xl font-display text-2xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-4xl">{t.misionVision.mision.text}</p><p className="mt-6 max-w-xl text-sm leading-6 text-white/70">{t.misionVision.mision.p}</p></article><article className="bg-[#7F8BCB] p-7 text-[#3C3D9F] sm:p-10"><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#eef0ff]">{t.misionVision.vision.label}</p><p className="mt-10 max-w-xl font-display text-2xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-4xl">{t.misionVision.vision.text}</p><p className="mt-6 max-w-xl text-sm leading-6 text-[#3C3D9F]/75">{t.misionVision.vision.p}</p></article></div></div></section>

        <section id="contacto" className="scroll-mt-20 bg-[#eef0ff] py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-8 flex flex-col gap-3 border-b border-[#c7ccef] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="section-label text-[#3C3D9F]">{t.contacto.label}</p><h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">{t.contacto.title}</h2></div>
              <p className="max-w-xs text-sm leading-6 text-[#6670a4] sm:text-right">{t.contacto.subtitle}</p>
            </div>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
              <ContactForm />
              <ContactVideos />
            </div>
          </div>
        </section>

        <section className="bg-[#3C3D9F] py-14 text-white sm:py-18"><div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-5 lg:flex-row lg:items-end lg:px-10"><div className="max-w-2xl"><p className="section-label text-[#7F8BCB]">{t.cta.label}</p><h2 className="mt-6 font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] sm:text-6xl">{t.cta.title}</h2></div><div className="flex flex-col items-start gap-4 lg:items-end"><div className="flex flex-col items-start gap-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white/70 lg:items-end"><a href="/privacidad" className="transition-colors hover:text-white">{t.cta.privacidad}</a><a href="/terminos-y-condiciones" className="transition-colors hover:text-white">{t.cta.terminos}</a><a href={`mailto:contacto@delucco.cl?subject=${t.cta.trabajaSubject}`} className="transition-colors hover:text-white">{t.cta.trabajaConNosotros}</a></div><div className="flex items-center gap-2" aria-label={t.cta.redesAria}><SocialIcons /></div><span className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-white/70">{t.cta.siguenos}</span></div></div></section>
      </main>
      <Footer />
    </div>
  );
}
