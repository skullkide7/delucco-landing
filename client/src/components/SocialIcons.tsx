import { Instagram, Linkedin, Youtube } from "lucide-react";

export default function SocialIcons() {
  return (
    <>
      <a href="https://www.instagram.com/deluccochile/" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-placeholder"><Instagram size={17} /></a>
      <a href="https://www.linkedin.com/in/deluccochile/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-placeholder"><Linkedin size={17} /></a>
      <a href="https://www.youtube.com/@deluccocompany" target="_blank" rel="noreferrer" aria-label="YouTube" className="social-placeholder"><Youtube size={17} /></a>
      <a href="https://www.tiktok.com/@deluccochile" target="_blank" rel="noreferrer" aria-label="TikTok" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M15.7 3h3.1c.2 1.8 1.2 3.1 3.2 3.5v3.2c-1.2 0-2.3-.3-3.2-.9v6.1c0 4-2.7 6.1-6 6.1-3 0-5.4-2-5.4-5 0-3.4 3-5.5 6.6-4.8v3.3c-1.8-.5-3.3.1-3.3 1.6 0 1 .8 1.7 1.9 1.7 1.2 0 2.4-.7 2.4-2.8V3h.7Z" /></svg></a>
      <a href="https://www.facebook.com/Deluccochile/" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-placeholder social-custom-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.35" d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1Z" /></svg></a>
    </>
  );
}
