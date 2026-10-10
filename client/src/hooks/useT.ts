import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

/** Textos del idioma activo. `const t = useT(); t.header.accesoClientes`. */
export function useT() {
  const { language } = useLanguage();
  return translations[language];
}
