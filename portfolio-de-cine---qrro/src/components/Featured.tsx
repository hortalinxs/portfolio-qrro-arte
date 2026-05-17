import { motion } from "framer-motion";
import { useEffect } from "react";

export function Featured() {
  useEffect(() => {
    // Cargar el script de TikTok si no existe
    if (!document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) {
      const script = document.createElement("script");
      script.src = "https://www.tiktok.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="py-32 px-6 bg-petrol-dark relative overflow-hidden">
      {/* Background radial gradient to give a cinematic focus */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-petrol)_0%,_transparent_70%)] opacity-30" />
      
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Text Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 xl:col-span-5 space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-electric"></div>
            <span className="text-sm font-sans uppercase tracking-[0.2em] text-electric">Proyecto Destacado</span>
          </div>

          <div>
            <h2 className="text-5xl md:text-6xl font-serif text-white leading-tight mb-2">
              EL MAL HIJO
            </h2>
          </div>

          <div className="pt-4 flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-muted mb-1">Estado</span>
              <span className="font-serif text-white text-xl">Posproducción</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-muted mb-1">Departamento</span>
              <span className="font-sans text-white text-sm uppercase tracking-wide">Props</span>
            </div>
          </div>
        </motion.div>

        {/* Video / Visual container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-6 xl:col-span-5 lg:col-start-8 relative mx-auto w-full max-w-[340px] aspect-[9/16] bg-black rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 flex items-center justify-center p-0"
        >
          <blockquote 
            className="tiktok-embed" 
            cite="https://www.tiktok.com/@a_efe__/video/7583310979069496598" 
            data-video-id="7583310979069496598" 
            data-theme="dark"
            style={{ maxWidth: '100%', minWidth: '100%', height: '100%' }}
          >
            <section></section>
          </blockquote>
        </motion.div>

      </div>
    </section>
  );
}
