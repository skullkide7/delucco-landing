import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import SocialIcons from "@/components/SocialIcons";
import { useT } from "@/hooks/useT";

// `solid`: para páginas sin hero detrás (ej. /form) el header siempre se ve
// con fondo blanco, en vez del estado transparente-sobre-hero que usa Home.
export default function Header({ solid = false }: { solid?: boolean }) {
  const t = useT();
  const navItems = t.header.nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(solid);

  useEffect(() => {
    if (solid) return;
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  const dark = scrolled || menuOpen;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${dark ? "border-b border-[#d9d2c8] bg-[#ffffff]/95 shadow-[0_10px_30px_rgba(32,44,59,0.06)] backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-[78px] max-w-[1320px] items-center justify-between px-5 lg:px-10">
        <a href="/" aria-label={t.header.logoAria} className="flex items-center">
          <img src="/delucco-logo.png" alt="Delucco" className={`h-9 w-auto object-contain ${dark ? "brightness-0" : ""}`} />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label={t.header.navAria}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className={`text-[10px] font-extrabold uppercase tracking-[0.19em] transition-colors hover:text-[#3C3D9F] ${dark ? "text-[#3C3D9F]" : "text-white/85"}`}>{label}</a>
          ))}
          <a href="https://portal.delucco.cl" target="_blank" rel="noreferrer" className={`rounded-sm border px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5 ${dark ? "border-[#3C3D9F] text-[#3C3D9F] hover:bg-[#3C3D9F] hover:text-white" : "border-white/50 text-white hover:bg-white hover:text-[#3C3D9F]"}`}>{t.header.accesoClientes}</a>
        </nav>
        <button type="button" aria-label={menuOpen ? t.header.cerrarMenu : t.header.abrirMenu} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className={`grid h-10 w-10 place-items-center lg:hidden ${dark ? "text-[#3C3D9F]" : "text-white"}`}>{menuOpen ? <X size={22} /> : <Menu size={23} />}</button>
      </div>
      {menuOpen && (
        <nav className="border-t border-[#d9d2c8] bg-[#ffffff] px-5 pb-6 pt-2 lg:hidden" aria-label={t.header.mobileNavAria}>
          <div className="flex flex-col">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-[#d9d2c8] py-4 text-sm font-bold text-[#3C3D9F]">{label}</a>
            ))}
            <div className="mobile-menu-socials"><span>{t.header.redes}</span><div className="flex items-center gap-2"><SocialIcons /></div></div>
            <a href="https://portal.delucco.cl" target="_blank" rel="noreferrer" className="mt-5 w-fit bg-[#3C3D9F] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{t.header.accesoClientes}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
