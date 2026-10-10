import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowUpRight, ShieldCheck } from "lucide-react";
import { addDoc, collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useServices } from "@/data/services";
import { useT } from "@/hooks/useT";

const CONTACT_EMPTY = { nombre: "", empresa: "", correo: "", telefono: "", servicio: "", mensaje: "" };

export default function ContactForm() {
  const t = useT();
  const services = useServices();
  const [f, setF] = useState(CONTACT_EMPTY);
  const [estado, setEstado] = useState<"editando" | "enviando" | "enviado" | "error">("editando");
  const [error, setError] = useState("");
  const set = (k: keyof typeof CONTACT_EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((prev) => ({ ...prev, [k]: e.target.value }));
  const unsubRef = useRef<(() => void) | null>(null);

  useEffect(() => () => unsubRef.current?.(), []);

  const enviar = async (event: React.FormEvent) => {
    event.preventDefault();
    if (estado === "enviando") return;
    setEstado("enviando"); setError("");
    try {
      const ref = await addDoc(collection(db, "contactosWeb"), f);
      const timeout = setTimeout(() => {
        unsubRef.current?.();
        setError(t.contactForm.errorTimeout);
        setEstado("error");
      }, 40000);
      unsubRef.current = onSnapshot(ref, (snap) => {
        const d = snap.data();
        if (d?.estado === "enviado") {
          clearTimeout(timeout); unsubRef.current?.();
          setEstado("enviado");
        } else if (d?.estado === "error") {
          clearTimeout(timeout); unsubRef.current?.();
          setError(d.error || t.contactForm.errorGenerico);
          setEstado("error");
        }
      });
    } catch {
      setError(t.contactForm.errorCatch);
      setEstado("error");
    }
  };

  if (estado === "enviado") {
    return (
      <div className="contact-form grid place-items-start gap-3 rounded-sm border border-[#3C3D9F]/20 bg-white p-8">
        <ShieldCheck size={28} className="text-[#3C3D9F]" />
        <p className="font-display text-2xl font-bold text-[#3C3D9F]">{t.contactForm.exitoTitulo}</p>
        <p className="text-sm leading-6 text-[#6670a4]">{t.contactForm.exitoTexto(f.correo)}</p>
      </div>
    );
  }

  return (
    <form className="contact-form grid gap-4" onSubmit={enviar}>
      <div className="grid gap-4 sm:grid-cols-2"><label>{t.contactForm.nombre}<input required type="text" placeholder={t.contactForm.nombrePlaceholder} value={f.nombre} onChange={set("nombre")} /></label><label>{t.contactForm.empresa}<input required type="text" placeholder={t.contactForm.empresaPlaceholder} value={f.empresa} onChange={set("empresa")} /></label></div>
      <div className="grid gap-4 sm:grid-cols-2"><label>{t.contactForm.correo}<input required type="email" placeholder={t.contactForm.correoPlaceholder} value={f.correo} onChange={set("correo")} /></label><label>{t.contactForm.telefono}<input type="tel" placeholder={t.contactForm.telefonoPlaceholder} value={f.telefono} onChange={set("telefono")} /></label></div>
      <label>{t.contactForm.servicio}<select value={f.servicio} onChange={set("servicio")}><option value="" disabled>{t.contactForm.servicioPlaceholder}</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
      <label>{t.contactForm.mensaje}<textarea required rows={4} placeholder={t.contactForm.mensajePlaceholder} value={f.mensaje} onChange={set("mensaje")} /></label>
      {estado === "error" && <div className="flex items-start gap-2 text-xs leading-5 text-[#b8433f]"><AlertTriangle size={15} className="mt-0.5 shrink-0" /><span>{error}</span></div>}
      <button type="submit" disabled={estado === "enviando"} className="mt-2 inline-flex w-fit items-center gap-3 bg-[#3C3D9F] px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white transition-transform hover:-translate-y-0.5 active:scale-[0.97] disabled:opacity-60">{estado === "enviando" ? t.contactForm.enviando : t.contactForm.enviar} <ArrowUpRight size={15} /></button>
    </form>
  );
}
