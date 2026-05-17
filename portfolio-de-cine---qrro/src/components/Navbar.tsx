import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-bg/50 border-b border-white/5"
    >
      <a href="#inicio" className="text-ink font-serif text-xl tracking-wider hover:text-electric transition-colors">Qrro</a>
      <div className="hidden md:flex items-center gap-8 text-xs font-sans uppercase tracking-widest text-muted">
        <a href="#inicio" className="hover:text-electric transition-colors">Inicio</a>
        <a href="#proyectos" className="hover:text-electric transition-colors">Filmografía</a>
        <a href="#contacto" className="text-petrol hover:text-white transition-colors">Contacto</a>
      </div>
      <div className="md:hidden flex gap-4 text-[10px] uppercase tracking-widest">
        <a href="#proyectos" className="text-muted hover:text-white transition-colors">Proyectos</a>
        <a href="#contacto" className="text-petrol hover:text-white transition-colors">Contacto</a>
      </div>
    </motion.nav>
  );
}
