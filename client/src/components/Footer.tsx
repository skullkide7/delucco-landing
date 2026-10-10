import { useT } from "@/hooks/useT";

export default function Footer() {
  const t = useT();
  return (
    <footer className="bg-[#30318b] py-9 text-white/60">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-7 px-5 sm:flex-row sm:items-end sm:justify-between lg:px-10">
        <div>
          <p className="font-display text-xl font-bold text-white">DELUCCO</p>
          <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/40">{t.footer.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a href="mailto:contacto@delucco.cl" className="hover:text-[#7F8BCB]">contacto@delucco.cl</a>
          <a href="tel:+56949610802" className="hover:text-[#7F8BCB]">+56 9 4961 0802</a>
        </div>
      </div>
    </footer>
  );
}
