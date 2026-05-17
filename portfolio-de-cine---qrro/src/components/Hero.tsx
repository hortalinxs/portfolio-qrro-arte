import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
      {/* Background Image / Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")' }}
      />
      <div className="absolute inset-0 bg-bg/85 z-10 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-10" />

      <div className="relative z-20 flex flex-col items-center max-w-5xl mx-auto px-6 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-muted tracking-widest uppercase text-sm mb-4 font-sans"
        >
          Departamento de Arte · Cine y Series
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif text-ink tracking-tight mb-2"
        >
          Francisco L. Balsalobre
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-3xl md:text-5xl font-serif text-[#ffe600] mb-10 px-2 no-underline"
        >
          "Qrro"
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6 mt-8"
        >
          <a href="#proyectos" className="px-8 py-4 border border-petrol/50 hover:border-electric bg-surface/50 backdrop-blur-sm rounded-full text-ink font-sans uppercase tracking-widest text-xs transition-colors hover:bg-electric/10">
            Ver Proyectos
          </a>
          <a href="https://www.imdb.com/es-es/name/nm17031825/" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-transparent bg-ink text-bg hover:bg-white rounded-full font-sans uppercase tracking-widest text-xs transition-colors">
            IMDb Oficial
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 z-20 flex flex-col items-center gap-2 text-muted animate-bounce"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-sans">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}
