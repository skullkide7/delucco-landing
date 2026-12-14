import { useState, type ReactElement } from "react";
import { ArrowLeft, Check, Copy } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

// Dirección del conector MCP (función mcpDelucco del proyecto deluccoapp).
// Cuando exista el dominio propio (mcp.delucco.cl), cambiarla SOLO acá.
const URL_CONECTOR = "https://mcpdelucco-stmipgqtia-rj.a.run.app/mcp";

const EJEMPLOS_ES = [
  "¿Cómo le fue a mi empresa este año comparado con el año pasado?",
  "¿Cuánto tengo que pagar de F29 este mes y de qué se compone?",
  "¿Quiénes son mis 5 principales clientes y proveedores del último año?",
  "¿Cuánto me cuestan mis trabajadores al mes, incluyendo Previred?",
  "¿Cómo está mi caja y mi capital de trabajo según el último balance?",
];

const HERRAMIENTAS_ES: [string, string][] = [
  ["Resumen de la empresa", "Cifras clave del último mes cargado y del año, comparadas con el año anterior."],
  ["Estado de resultados", "Ingresos, costos, gastos por cuenta, EBITDA y utilidad, mes a mes."],
  ["Balance general", "Activos, pasivos y patrimonio al cierre de un mes (plan de contabilidad completa)."],
  ["Impuestos (F29 e IVA)", "IVA débito y crédito, remanente, PPM, retenciones y total del F29, indicando qué es a pagar y qué queda a favor."],
  ["Remuneraciones y honorarios", "Trabajadores, líquido pagado, Previred, impuesto único, costo empresa y boletas de honorarios."],
  ["Principales clientes y proveedores", "Ranking del período según los libros de compras y ventas del SII."],
];

function BotonCopiar({ texto, en }: { texto: string; en: boolean }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(texto).then(() => {
          setCopiado(true);
          setTimeout(() => setCopiado(false), 2000);
        });
      }}
      className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#3C3D9F] px-3 py-2 text-xs font-bold text-white"
    >
      {copiado ? <Check size={14} /> : <Copy size={14} />} {copiado ? (en ? "Copied" : "Copiada") : (en ? "Copy" : "Copiar")}
    </button>
  );
}

const seccionesEs: [string, ReactElement][] = [
  [
    "Qué es",
    <>
      <p>
        El conector de Delucco permite que <b>Claude</b>, el asistente de inteligencia artificial
        de Anthropic, consulte la contabilidad de tu empresa que procesa tu contador de Delucco.
        Le preguntas en lenguaje natural y Claude te responde con tus números reales: los mismos
        que ves en <a href="https://portal.delucco.cl">portal.delucco.cl</a>.
      </p>
      <p>
        El conector es <b>solo de lectura</b>: Claude puede consultar tu información, pero no
        puede modificar nada de tu contabilidad, hacer pagos ni enviar nada en tu nombre.
      </p>
    </>,
  ],
  [
    "Qué necesitas",
    <>
      <ul>
        <li>
          Ser cliente de Delucco y tener tu cuenta del portal activa. Si es tu primera vez,
          entra primero a <a href="https://portal.delucco.cl">portal.delucco.cl</a> y cambia tu
          clave temporal.
        </li>
        <li>
          Una cuenta de Claude que permita agregar conectores. En los planes de empresa (Team o
          Enterprise), puede que el administrador de tu organización tenga que habilitarlo
          primero.
        </li>
      </ul>
    </>,
  ],
  [
    "Cómo conectarlo",
    <>
      <p>
        Si Delucco aparece en el directorio de conectores de Claude, búscalo como{" "}
        <b>Delucco</b> y presiona <b>Conectar</b>. Si no, agrégalo a mano:
      </p>
      <ul>
        <li>
          En Claude (web o aplicación de escritorio), ve a <b>Configuración → Conectores</b> y
          elige <b>Agregar conector personalizado</b>.
        </li>
        <li>
          Nombre: <b>Delucco</b>. URL: la dirección de abajo.
        </li>
        <li>
          Presiona <b>Conectar</b>. Se abrirá una página de Delucco: entra con el{" "}
          <b>mismo correo y clave del portal</b>.
        </li>
        <li>Vuelve a Claude y pregunta lo que necesites sobre tu empresa.</li>
      </ul>
      <div className="not-prose mt-4 flex flex-col gap-3 rounded-xl border border-[#d9dcf1] bg-[#eef0ff] p-4 sm:flex-row sm:items-center sm:justify-between">
        <code className="break-all text-[13px] text-[#30318b]">{URL_CONECTOR}</code>
        <BotonCopiar texto={URL_CONECTOR} en={false} />
      </div>
    </>,
  ],
  [
    "Qué le puedes preguntar",
    <>
      <ul>
        {EJEMPLOS_ES.map((e) => (
          <li key={e}>“{e}”</li>
        ))}
      </ul>
      <p>
        La contabilidad se carga mes a mes, así que el último mes disponible puede tener uno o dos
        meses de desfase respecto de hoy.
      </p>
    </>,
  ],
  [
    "Qué información entrega",
    <>
      <ul>
        {HERRAMIENTAS_ES.map(([t, d]) => (
          <li key={t}>
            <b>{t}:</b> {d}
          </li>
        ))}
      </ul>
    </>,
  ],
  [
    "Seguridad y privacidad",
    <>
      <ul>
        <li>
          <b>Solo tu empresa.</b> Cada cuenta está asociada a una sola empresa, y el conector
          entrega únicamente la contabilidad de esa empresa. Técnicamente no existe forma de
          consultar la de otra, aunque se le pida a Claude.
        </li>
        <li>
          <b>Tu clave no pasa por Delucco al conectar.</b> Se valida directamente con nuestro
          proveedor de autenticación, igual que en el portal.
        </li>
        <li>
          <b>No vemos tus conversaciones.</b> Delucco solo registra qué tipo de consulta se hizo
          y cuándo, para seguridad y para aplicar límites de uso. Tus preguntas y las respuestas
          de Claude quedan en tu cuenta de Claude, bajo las condiciones de tu plan con Anthropic.
        </li>
        <li>
          <b>Puedes desconectarlo cuando quieras</b> desde Configuración → Conectores en Claude.
          Si cambias tu clave del portal, o si tu acceso se pausa, la conexión se corta sola y
          tendrás que volver a conectar.
        </li>
      </ul>
      <p>
        Más detalle en nuestra <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </>,
  ],
  [
    "Importante",
    <>
      <p>
        Las respuestas se basan en la contabilidad que procesa Delucco, pero las redacta Claude:
        no son asesoría financiera, tributaria ni legal. Antes de tomar una decisión importante
        (un crédito, una inversión, un pago al SII), valídala con tu contador de Delucco.
      </p>
      <p>
        Si tu suscripción tiene un pago pendiente, el conector no entregará información hasta que
        se regularice, igual que el portal. Hay un límite de consultas diarias por empresa para
        proteger el servicio.
      </p>
    </>,
  ],
  [
    "Ayuda",
    <>
      <p>
        Si algo no funciona o tienes dudas, escríbenos a{" "}
        <a href="mailto:contacto@delucco.cl">contacto@delucco.cl</a> o al WhatsApp +56 9 4961
        0802.
      </p>
    </>,
  ],
];


const EJEMPLOS_EN = [
  "How did my company do this year compared to last year?",
  "How much do I owe on this month's F29 tax form, and what is it made of?",
  "Who were my top 5 customers and suppliers over the last year?",
  "How much do my employees cost per month, including social security (Previred)?",
  "What do my cash and working capital look like in the latest balance sheet?",
];

const HERRAMIENTAS_EN: [string, string][] = [
  ["Company summary", "Key figures for the latest month loaded and year to date, compared with the previous year."],
  ["Income statement", "Revenue, costs, expenses by account, EBITDA and net income, month by month."],
  ["Balance sheet", "Assets, liabilities and equity at month end (full accounting plan)."],
  ["Taxes (F29 and VAT)", "VAT debit and credit, carryover, PPM, withholdings and the F29 total, showing what is payable and what is in your favor."],
  ["Payroll and fees", "Headcount, net pay, social security (Previred), income tax withheld, total employer cost and contractor fee receipts."],
  ["Top customers and suppliers", "Ranking for the period, based on the SII (Chilean tax authority) sales and purchase ledgers."],
];

const seccionesEn: [string, ReactElement][] = [
  [
    "What it is",
    <>
      <p>
        The Delucco connector lets <b>Claude</b>, Anthropic's AI assistant, look up your
        company's accounting as prepared by your Delucco accountant. Ask in plain language and
        Claude answers with your real numbers: the same ones you see at{" "}
        <a href="https://portal.delucco.cl">portal.delucco.cl</a>.
      </p>
      <p>
        The connector is <b>read-only</b>: Claude can look up your information, but it cannot
        change anything in your accounting, make payments or send anything on your behalf.
      </p>
    </>,
  ],
  [
    "What you need",
    <>
      <ul>
        <li>
          To be a Delucco client with an active portal account. If it's your first time, sign
          in at <a href="https://portal.delucco.cl">portal.delucco.cl</a> first and change your
          temporary password.
        </li>
        <li>
          A Claude account that allows adding connectors. On business plans (Team or
          Enterprise), your organization's admin may need to enable it first.
        </li>
      </ul>
    </>,
  ],
  [
    "How to connect",
    <>
      <p>
        If Delucco is listed in Claude's connector directory, search for <b>Delucco</b> and
        click <b>Connect</b>. Otherwise, add it manually:
      </p>
      <ul>
        <li>
          In Claude (web or desktop app), go to <b>Settings → Connectors</b> and choose{" "}
          <b>Add custom connector</b>.
        </li>
        <li>
          Name: <b>Delucco</b>. URL: the address below.
        </li>
        <li>
          Click <b>Connect</b>. A Delucco page will open: sign in with the{" "}
          <b>same email and password you use for the portal</b>.
        </li>
        <li>Go back to Claude and ask anything about your company.</li>
      </ul>
      <div className="not-prose mt-4 flex flex-col gap-3 rounded-xl border border-[#d9dcf1] bg-[#eef0ff] p-4 sm:flex-row sm:items-center sm:justify-between">
        <code className="break-all text-[13px] text-[#30318b]">{URL_CONECTOR}</code>
        <BotonCopiar texto={URL_CONECTOR} en={true} />
      </div>
    </>,
  ],
  [
    "What you can ask",
    <>
      <ul>
        {EJEMPLOS_EN.map((e) => (
          <li key={e}>“{e}”</li>
        ))}
      </ul>
      <p>
        Accounting is loaded month by month, so the latest available month may lag one or two
        months behind today.
      </p>
    </>,
  ],
  [
    "What information it provides",
    <>
      <ul>
        {HERRAMIENTAS_EN.map(([t, d]) => (
          <li key={t}>
            <b>{t}:</b> {d}
          </li>
        ))}
      </ul>
    </>,
  ],
  [
    "Security and privacy",
    <>
      <ul>
        <li>
          <b>Only your company.</b> Each account is tied to a single company, and the connector
          only returns that company's accounting. There is technically no way to look up another
          company's data, even if Claude is asked to.
        </li>
        <li>
          <b>Your password doesn't go through Delucco when connecting.</b> It is checked directly
          by our authentication provider, just like in the portal.
        </li>
        <li>
          <b>We don't see your conversations.</b> Delucco only logs which type of lookup was made
          and when, for security and to enforce usage limits. Your questions and Claude's answers
          stay in your Claude account, under the terms of your plan with Anthropic.
        </li>
        <li>
          <b>You can disconnect it at any time</b> from Settings → Connectors in Claude. If you
          change your portal password, or if your access is paused, the connection is cut
          automatically and you'll need to connect again.
        </li>
      </ul>
      <p>
        More details in our <Link href="/privacidad">privacy policy</Link>.
      </p>
    </>,
  ],
  [
    "Important",
    <>
      <p>
        Answers are based on the accounting prepared by Delucco, but they are written by Claude:
        they are not financial, tax or legal advice. Before making an important decision (a
        loan, an investment, a tax payment), check it with your Delucco accountant.
      </p>
      <p>
        If your subscription has a pending payment, the connector won't return information until
        it's settled, same as the portal. There is a daily limit of lookups per company to
        protect the service.
      </p>
    </>,
  ],
  [
    "Help",
    <>
      <p>
        If something doesn't work or you have questions, email us at{" "}
        <a href="mailto:contacto@delucco.cl">contacto@delucco.cl</a> or WhatsApp +56 9 4961 0802.
      </p>
    </>,
  ],
];

export default function Mcp() {
  const { language } = useLanguage();
  const en = language === "en";
  const secciones = en ? seccionesEn : seccionesEs;
  const t = en
    ? {
        volver: "Back to home",
        label: "Connector for Claude",
        title: "Delucco in Claude",
        subtitle: "Ask Claude about your company's numbers and get answers from your real accounting, prepared by your Delucco accountant.",
      }
    : {
        volver: "Volver al inicio",
        label: "Conector para Claude",
        title: "Delucco en Claude",
        subtitle: "Pregúntale a Claude por los números de tu empresa y recibe respuestas con tu contabilidad real, procesada por tu contador de Delucco.",
      };
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#3C3D9F]">
      <header className="border-b border-[#d9d2c8]">
        <div className="mx-auto flex h-[78px] max-w-[900px] items-center justify-between px-5">
          <a href="/" aria-label="Delucco" className="flex items-center">
            <img src="/delucco-logo.png" alt="Delucco" className="h-9 w-auto object-contain brightness-0" />
          </a>
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#3C3D9F]">
            <ArrowLeft size={15} /> {t.volver}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[900px] px-5 py-14 sm:py-20">
        <div className="flex items-center gap-5">
          <img
            src="/deluquito-claude.png"
            alt="Deluquito"
            className="h-16 w-16 shrink-0 rounded-2xl sm:h-20 sm:w-20"
          />
          <div>
            <p className="section-label">{t.label}</p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[#3C3D9F] sm:text-6xl">
              {t.title}
            </h1>
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#6670a4]">
          {t.subtitle}
        </p>

        <div className="mt-12 flex flex-col gap-10">
          {secciones.map(([titulo, cuerpo]) => (
            <section key={titulo}>
              <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-[#3C3D9F] sm:text-2xl">
                {titulo}
              </h2>
              <div className="prose-privacidad mt-3 max-w-none text-[15px] leading-7 text-[#4a5185]">
                {cuerpo}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-[#d9dcf1] bg-[#eef0ff] py-8">
        <div className="mx-auto max-w-[900px] px-5 text-xs leading-5 text-[#6670a4]">
          Delucco · Luco y Castro Consultores Auditores Limitada · RUT 77.826.715-2 ·{" "}
          <a href="mailto:contacto@delucco.cl" className="underline">contacto@delucco.cl</a> · +56 9 4961 0802
        </div>
      </footer>
    </div>
  );
}
