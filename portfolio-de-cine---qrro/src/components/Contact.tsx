import { motion } from "framer-motion";
import { Mail, Instagram, ExternalLink, Check } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("fran.lopez.balsalobre@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contacto" className="py-32 px-6 bg-bg relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div>
            <span className="text-sm font-sans uppercase tracking-[0.2em] text-petrol block mb-4">Contacto</span>
            <h2 className="text-5xl md:text-6xl font-serif text-ink italic leading-tight">
              ¿Hablamos de tu próximo proyecto?
            </h2>
          </div>
          <p className="text-muted font-sans font-light max-w-md text-lg">
            Disponible para nuevos proyectos cinematográficos, series y publicidad. Cuéntame sobre tu historia.
          </p>

          <div className="flex flex-col gap-6 pt-4">
            <button onClick={copyEmail} className="group flex items-center gap-4 text-ink hover:text-electric transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-electric/50 group-hover:bg-electric/10 transition-all">
                {copied ? <Check size={18} /> : <Mail size={18} />}
              </div>
              <span className="font-sans text-sm uppercase tracking-widest break-all">
                {copied ? "¡Copiado!" : "fran.lopez.balsalobre@gmail.com"}
              </span>
            </button>

            <a href="https://www.instagram.com/qrrohtz/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-ink hover:text-electric transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-electric/50 group-hover:bg-electric/10 transition-all">
                <Instagram size={18} />
              </div>
              <span className="font-sans text-sm uppercase tracking-widest">@qrrohtz</span>
            </a>

            <a href="https://www.imdb.com/es-es/name/nm17031825/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-ink hover:text-electric transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-electric/50 group-hover:bg-electric/10 transition-all">
                <ExternalLink size={18} />
              </div>
              <span className="font-sans text-sm uppercase tracking-widest">IMDb Profile</span>
            </a>
          </div>
        </motion.div>

        {/* Formulario */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-surface p-8 md:p-12 rounded-sm border border-white/5 shadow-2xl relative flex flex-col items-center justify-center text-center h-full"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-petrol)_0%,_transparent_40%)] opacity-10 pointer-events-none" />
          <Mail className="w-16 h-16 text-petrol mb-6 opacity-80 relative z-10" strokeWidth={1} />
          <h3 className="text-2xl font-serif text-ink italic mb-4 relative z-10">Escríbeme un correo</h3>
          <p className="text-muted font-sans font-light mb-8 max-w-sm relative z-10">
            Copia mi email para contactar conmigo.
          </p>
          <button 
            onClick={copyEmail}
            className="inline-block relative z-10 px-8 py-4 bg-petrol text-white hover:bg-electric font-sans uppercase tracking-widest text-[10px] transition-colors rounded-[2px]"
          >
            {copied ? "¡Copiado!" : "Copiar email"}
          </button>
        </motion.div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-muted text-xs uppercase tracking-widest font-sans text-center md:text-left">
        <span>© {new Date().getFullYear()} Francisco López Balsalobre</span>
        <span>Web desarrollada por <a href="#" className="text-petrol hover:text-electric transition-colors">Tech Renieblas</a></span>
        <span>Atrezzo & Arte</span>
      </div>
    </footer>
  );
}
