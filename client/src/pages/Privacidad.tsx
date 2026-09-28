import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const secciones: [string, JSX.Element][] = [
  [
    "1. Quiénes somos",
    <>
      <p>
        Esta política de privacidad aplica a <b>Delucco</b>, nombre comercial de{" "}
        <b>Luco y Castro Consultores Auditores Limitada</b> (RUT 77.826.715-2), a su sitio{" "}
        <b>delucco.cl</b>, a su portal de clientes <b>portal.delucco.cl</b>, y a la atención que
        entrega a través de WhatsApp desde el número <b>+56 9 4961 0802</b>.
      </p>
      <p>
        Para cualquier consulta sobre esta política o sobre tus datos, escríbenos a{" "}
        <a href="mailto:contacto@delucco.cl">contacto@delucco.cl</a>.
      </p>
    </>,
  ],
  [
    "2. Qué datos recopilamos",
    <>
      <p>Según cómo interactúes con nosotros, podemos recopilar:</p>
      <ul>
        <li>
          <b>Datos de contacto:</b> nombre, correo, teléfono y la empresa que representas, cuando
          escribes por el formulario de contacto, por WhatsApp, o cuando tu contador crea tu
          cuenta en el portal.
        </li>
        <li>
          <b>Datos contables de tu empresa:</b> los que tu propio contador de Delucco sube al
          portal cada mes (resultados, balance, impuestos, remuneraciones, proveedores, clientes)
          para que los revises.
        </li>
        <li>
          <b>Credenciales de acceso:</b> tu correo y una clave para entrar al portal, administradas
          por Firebase Authentication (Google).
        </li>
        <li>
          <b>Datos de pago:</b> si pagas por transferencia o tarjeta, el estado del pago y el
          comprobante que subas — nunca guardamos el número completo de tu tarjeta, eso lo procesa
          directamente nuestro proveedor de pagos, Flow.
        </li>
      </ul>
    </>,
  ],
  [
    "3. Cómo usamos tus datos",
    <>
      <p>Usamos tus datos únicamente para:</p>
      <ul>
        <li>Darte acceso a la contabilidad de tu propia empresa en el portal.</li>
        <li>
          Que <b>Deluquito</b>, nuestro asistente de inteligencia artificial, pueda responder tus
          preguntas sobre tu propia contabilidad — nunca sobre la de otra empresa.
        </li>
        <li>Contactarte por consultas, cobros, o novedades de tu cuenta.</li>
        <li>Cumplir obligaciones legales y tributarias como firma de auditoría.</li>
      </ul>
      <p>
        Nunca vendemos tus datos ni los usamos para publicidad de terceros, sin tu autorización.
      </p>
    </>,
  ],
  [
    "4. Deluquito y WhatsApp",
    <>
      <p>
        Si nos escribes por WhatsApp al +56 9 4961 0802, identificamos tu empresa por el número de
        teléfono que tu contador registró en tu ficha. Si el número está registrado, Deluquito te
        responde con datos de la contabilidad de esa empresa. Si no está registrado, te avisamos
        que no encontramos tu ficha y un contador de nuestro equipo revisa tu mensaje para
        contactarte.
      </p>
      <p>
        Deluquito funciona sobre un modelo de lenguaje de Google (Gemini). El texto de tu pregunta
        se envía a Google para generar la respuesta, junto con los datos contables de tu propia
        empresa necesarios para responderla — nunca los de otra empresa, ni tus claves de acceso.
        Las conversaciones se guardan en nuestra base de datos (Firebase/Google Cloud) para poder
        seguir el hilo de la conversación y por un límite diario de uso.
      </p>
    </>,
  ],
  [
    "5. Con quién compartimos tus datos",
    <>
      <p>Para operar el portal y la atención por WhatsApp, trabajamos con estos proveedores, que procesan datos por nuestro encargo:</p>
      <ul>
        <li><b>Google (Firebase / Google Cloud):</b> hosting, base de datos, autenticación y almacenamiento de archivos.</li>
        <li><b>Google (Gemini):</b> el modelo de IA detrás de Deluquito.</li>
        <li><b>Meta (WhatsApp Business Platform):</b> el envío y recepción de mensajes de WhatsApp.</li>
        <li><b>Resend:</b> el envío de nuestros correos (avisos, confirmaciones, formularios de contacto).</li>
        <li><b>Flow:</b> el procesamiento de pagos por transferencia o tarjeta.</li>
      </ul>
      <p>No compartimos tus datos con nadie más, salvo que la ley nos obligue.</p>
    </>,
  ],
  [
    "6. Tus derechos",
    <>
      <p>
        Conforme a la Ley 19.628 sobre Protección de la Vida Privada, puedes pedirnos en cualquier
        momento que te confirmemos qué datos tuyos tenemos, que los corrijamos si están mal, o que
        los eliminemos cuando ya no exista una obligación legal de conservarlos. Escríbenos a{" "}
        <a href="mailto:contacto@delucco.cl">contacto@delucco.cl</a> para ejercer cualquiera de
        estos derechos.
      </p>
    </>,
  ],
  [
    "7. Seguridad",
    <>
      <p>
        El acceso al portal requiere clave, y cada empresa solo puede ver su propia contabilidad
        (aplicado técnicamente con reglas de seguridad en nuestra base de datos, no solo en la
        pantalla). Los datos de pago con tarjeta los procesa directamente Flow — Delucco nunca los
        almacena.
      </p>
    </>,
  ],
  [
    "8. Cambios a esta política",
    <>
      <p>
        Si cambiamos esta política, actualizamos la fecha abajo. Te recomendamos revisarla de vez
        en cuando.
      </p>
      <p className="text-sm text-[#8890c2]">Última actualización: 29 de septiembre de 2026.</p>
    </>,
  ],
];

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#3C3D9F]">
      <header className="border-b border-[#d9d2c8]">
        <div className="mx-auto flex h-[78px] max-w-[900px] items-center justify-between px-5">
          <a href="/" aria-label="Delucco, inicio" className="flex items-center">
            <img src="/delucco-logo.png" alt="Delucco" className="h-9 w-auto object-contain brightness-0" />
          </a>
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#3C3D9F]">
            <ArrowLeft size={15} /> Volver al inicio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[900px] px-5 py-14 sm:py-20">
        <p className="section-label">Legal</p>
        <h1 className="mt-2 font-display text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[#3C3D9F] sm:text-6xl">
          Política de privacidad
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#6670a4]">
          Cómo Delucco recopila, usa y protege tus datos en delucco.cl, en el portal de clientes y
          en la atención por WhatsApp.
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
