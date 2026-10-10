import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import ContactVideos from "@/components/ContactVideos";
import { useT } from "@/hooks/useT";

// Página aparte para formularios de Google Ads: mismo header/footer del
// sitio, pero solo con el formulario de contacto (idéntico al de la sección
// "Contáctanos" de Home), sin el resto del landing.
export default function Form() {
  const t = useT();
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#ffffff] text-[#3C3D9F]">
      <Header solid />
      <main className="pt-[78px]">
        <section className="bg-[#eef0ff] py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-8 flex flex-col gap-3 border-b border-[#c7ccef] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-label text-[#3C3D9F]">{t.formPage.label}</p>
                <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-[0.9] tracking-[-0.05em] text-[#3C3D9F] sm:text-6xl">{t.formPage.title}</h1>
              </div>
              <p className="max-w-xs text-sm leading-6 text-[#6670a4] sm:text-right">{t.formPage.subtitle}</p>
            </div>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
              <ContactForm />
              <ContactVideos />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
