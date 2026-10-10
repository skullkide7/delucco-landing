import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useT } from "@/hooks/useT";

// UF, dólar y euro del día desde mindicador.cl (pública, sin clave, con CORS abierto).
// Misma lógica que el portal (deluccoapp, "Indicadores económicos del día"): se guarda en
// localStorage una vez por día (hora de Chile); si la API falla se muestra lo último guardado.
// La API puede devolver el dato de ayer justo después de medianoche, así que se reintenta cada
// ~20 min hasta que la UF traiga la fecha de hoy (la UF existe también fines de semana).

const CLAVE = "delucco-web-indicadores-v1";
const REINTENTO_MS = 20 * 60 * 1000;

type Valor = { valor: number; fecha: string };
type Indicadores = { dia: string; guardadoEn: number; uf: Valor; dolar: Valor; euro: Valor };

const diaChile = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago" }).format(new Date());

const leer = (): Indicadores | null => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE) || "null");
  } catch {
    return null;
  }
};

const guardar = (v: Indicadores) => {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(v));
  } catch {
    /* sin storage: no pasa nada */
  }
};

/** ¿Lo guardado sirve para hoy o hay que volver a consultar la API? */
const alDia = (c: Indicadores | null, hoy: string) => {
  if (!c || c.dia !== hoy) return false;
  if (String(c.uf?.fecha || "").slice(0, 10) >= hoy) return true;
  return Date.now() - (c.guardadoEn || 0) < REINTENTO_MS;
};

function useIndicadores() {
  const [eco, setEco] = useState<Indicadores | null>(leer);

  useEffect(() => {
    let vivo = true;
    const actualizar = async () => {
      const hoy = diaChile();
      if (alDia(leer(), hoy)) return;
      try {
        const r = await fetch("https://mindicador.cl/api", { cache: "no-cache" });
        if (!r.ok) return;
        const j = await r.json();
        if (!j.uf || !j.dolar || !j.euro) return;
        const nuevo: Indicadores = { dia: hoy, guardadoEn: Date.now(), uf: j.uf, dolar: j.dolar, euro: j.euro };
        guardar(nuevo);
        if (vivo) setEco(nuevo);
      } catch {
        /* sin red o API caída: se queda con lo último guardado */
      }
    };
    actualizar();
    const t = setInterval(actualizar, 30 * 60 * 1000);
    return () => {
      vivo = false;
      clearInterval(t);
    };
  }, []);

  return eco;
}

const pesos = (n: number, dec: number) => "$" + n.toLocaleString("es-CL", { minimumFractionDigits: dec, maximumFractionDigits: dec });

/** Selector ES/EN, a la izquierda del texto UF dentro de la misma barra. */
function LanguageSwitch() {
  const { language, toggleLanguage } = useLanguage();
  const t = useT();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.indicadores.idioma}
      title={t.indicadores.idioma}
      className="flex items-center gap-1 pr-1 text-[9px] font-extrabold uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white"
    >
      <span className={language === "es" ? "text-white" : undefined}>ES</span>
      <span aria-hidden="true">/</span>
      <span className={language === "en" ? "text-white" : undefined}>EN</span>
    </button>
  );
}

/** Indicadores del día, en una línea de 24px encima de los íconos de redes. */
export default function IndicadoresBar() {
  const eco = useIndicadores();
  const t = useT();
  const items = [
    { n: t.indicadores.uf, v: eco && pesos(eco.uf.valor, 2) },
    { n: t.indicadores.dolar, v: eco && pesos(eco.dolar.valor, 2) },
    { n: t.indicadores.euro, v: eco && pesos(eco.euro.valor, 2) },
  ];

  return (
    <div className="flex h-6 max-w-full items-center gap-3 px-1 text-[11px] font-bold tracking-[0.02em] text-white whitespace-nowrap" aria-label={t.indicadores.aria} title={t.indicadores.fuente}>
      <LanguageSwitch />
      <span aria-hidden="true" className="mr-0 h-3.5 w-px bg-white/30" />
      {items.map((it, i) => (
        <span key={it.n} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true" className="mr-2.5 h-3.5 w-px bg-white/30" />}
          <span className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-white/60">{it.n}</span>
          <span>{it.v || "—"}</span>
        </span>
      ))}
    </div>
  );
}
