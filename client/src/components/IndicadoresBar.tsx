import { useEffect, useState } from "react";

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

export default function IndicadoresBar() {
  const eco = useIndicadores();
  const items = [
    { n: "UF", v: eco && pesos(eco.uf.valor, 2) },
    { n: "Dólar", v: eco && pesos(eco.dolar.valor, 2) },
    { n: "Euro", v: eco && pesos(eco.euro.valor, 2) },
  ];

  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-8 items-center bg-[#30318b] text-white" aria-label="Indicadores económicos del día" title="Fuente: mindicador.cl">
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-center gap-4 overflow-hidden px-5 text-[11px] font-bold tracking-[0.02em] sm:justify-end sm:gap-6 lg:px-10">
        {items.map((it) => (
          <span key={it.n} className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#7F8BCB]">{it.n}</span>
            <span>{it.v || "—"}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
