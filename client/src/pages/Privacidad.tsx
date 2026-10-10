import type { ReactElement } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

const seccionesEs: [string, ReactElement][] = [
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
        teléfono. Si logramos identificar tu cuenta como cliente de Delucco, Deluquito te responde
        con datos de la contabilidad de tu propia empresa — nunca de otra. Si no logramos
        identificarte, te avisamos que no encontramos tu registro y un contador de nuestro equipo
        revisa tu mensaje para contactarte.
      </p>
      <p>
        Deluquito funciona con tecnología de inteligencia artificial de un proveedor externo
        especializado. El texto de tu pregunta se procesa junto con los datos contables de tu
        propia empresa necesarios para responderla — nunca tus claves de acceso, ni la contabilidad
        de otra empresa. Las conversaciones quedan guardadas para poder seguir el hilo y aplicar un
        límite diario de uso.
      </p>
    </>,
  ],
  [
    "5. Con quién compartimos tus datos",
    <>
      <p>
        Para operar el portal y la atención por WhatsApp trabajamos con proveedores externos, que
        procesan datos por nuestro encargo y solo para prestarnos ese servicio: infraestructura y
        almacenamiento en la nube, inteligencia artificial, la plataforma de mensajería de
        WhatsApp, envío de correo electrónico, y procesamiento de pagos.
      </p>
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

const seccionesEn: [string, ReactElement][] = [
  [
    "1. Who we are",
    <>
      <p>
        This privacy policy applies to <b>Delucco</b>, the trade name of{" "}
        <b>Luco y Castro Consultores Auditores Limitada</b> (RUT 77.826.715-2), to its website{" "}
        <b>delucco.cl</b>, to its client portal <b>portal.delucco.cl</b>, and to the support it
        provides over WhatsApp from the number <b>+56 9 4961 0802</b>.
      </p>
      <p>
        For any question about this policy or your data, write to us at{" "}
        <a href="mailto:contacto@delucco.cl">contacto@delucco.cl</a>.
      </p>
    </>,
  ],
  [
    "2. What data we collect",
    <>
      <p>Depending on how you interact with us, we may collect:</p>
      <ul>
        <li>
          <b>Contact details:</b> name, email, phone number and the company you represent, when
          you write through the contact form, over WhatsApp, or when your accountant creates your
          portal account.
        </li>
        <li>
          <b>Your company's accounting data:</b> what your own Delucco accountant uploads to the
          portal each month (results, balance sheet, taxes, payroll, suppliers, clients) for you to
          review.
        </li>
        <li>
          <b>Access credentials:</b> your email and a password to log into the portal, managed by
          Firebase Authentication (Google).
        </li>
        <li>
          <b>Payment data:</b> if you pay by bank transfer or card, the payment status and the
          receipt you upload — we never store your full card number; that is processed directly by
          our payment provider, Flow.
        </li>
      </ul>
    </>,
  ],
  [
    "3. How we use your data",
    <>
      <p>We use your data only to:</p>
      <ul>
        <li>Give you access to your own company's accounting in the portal.</li>
        <li>
          Let <b>Deluquito</b>, our AI assistant, answer your questions about your own
          accounting — never another company's.
        </li>
        <li>Contact you about inquiries, billing, or updates to your account.</li>
        <li>Comply with legal and tax obligations as an audit firm.</li>
      </ul>
      <p>We never sell your data or use it for third-party advertising without your authorization.</p>
    </>,
  ],
  [
    "4. Deluquito and WhatsApp",
    <>
      <p>
        If you write to us on WhatsApp at +56 9 4961 0802, we identify your company by your phone
        number. If we can identify your account as a Delucco client, Deluquito replies with data
        from your own company's accounting — never another company's. If we can't identify you, we
        let you know we couldn't find your record, and an accountant from our team reviews your
        message to contact you.
      </p>
      <p>
        Deluquito runs on AI technology from a specialized external provider. The text of your
        question is processed together with the accounting data from your own company needed to
        answer it — never your access credentials, nor another company's accounting. Conversations
        are saved so we can follow the thread and apply a daily usage limit.
      </p>
    </>,
  ],
  [
    "5. Who we share your data with",
    <>
      <p>
        To operate the portal and WhatsApp support, we work with external providers that process
        data on our behalf and only to provide that service: cloud infrastructure and storage,
        artificial intelligence, the WhatsApp messaging platform, email delivery, and payment
        processing.
      </p>
      <p>We do not share your data with anyone else, unless required by law.</p>
    </>,
  ],
  [
    "6. Your rights",
    <>
      <p>
        Under Chilean Law 19.628 on the Protection of Private Life, you can ask us at any time to
        confirm what data we hold about you, to correct it if it's wrong, or to delete it once
        there is no longer a legal obligation to keep it. Write to{" "}
        <a href="mailto:contacto@delucco.cl">contacto@delucco.cl</a> to exercise any of these
        rights.
      </p>
    </>,
  ],
  [
    "7. Security",
    <>
      <p>
        Access to the portal requires a password, and each company can only see its own
        accounting (enforced technically through security rules in our database, not only on
        screen). Card payment data is processed directly by Flow — Delucco never stores it.
      </p>
    </>,
  ],
  [
    "8. Changes to this policy",
    <>
      <p>If we change this policy, we'll update the date below. We recommend checking it from time to time.</p>
      <p className="text-sm text-[#8890c2]">Last updated: September 29, 2026.</p>
    </>,
  ],
];

export default function Privacidad() {
  const { language } = useLanguage();
  const secciones = language === "en" ? seccionesEn : seccionesEs;
  const t = language === "en"
    ? {
        volver: "Back to home",
        label: "Legal",
        title: "Privacy policy",
        subtitle:
          "How Delucco collects, uses, and protects your data on delucco.cl, in the client portal, and through WhatsApp support.",
      }
    : {
        volver: "Volver al inicio",
        label: "Legal",
        title: "Política de privacidad",
        subtitle:
          "Cómo Delucco recopila, usa y protege tus datos en delucco.cl, en el portal de clientes y en la atención por WhatsApp.",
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
        <p className="section-label">{t.label}</p>
        <h1 className="mt-2 font-display text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[#3C3D9F] sm:text-6xl">
          {t.title}
        </h1>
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
