import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Project {
  id: number | string;
  title: string;
  year: string;
  role: string;
  type?: string;
  poster?: string;
  trailer?: string;
}

export function Filmography() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    fetch("/api/imdb")
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setProjects(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section id="proyectos" className="py-32 px-6 bg-surface relative border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-petrol/30 pb-8">
          <div>
            <span className="text-sm font-sans uppercase tracking-[0.2em] text-petrol block mb-4">Currículum</span>
            <h2 className="text-4xl md:text-5xl font-serif text-ink">Filmografía</h2>
          </div>
          <div className="text-right">
            <span className="text-xs uppercase tracking-widest text-muted block mb-1">Fuente de datos</span>
            <span className="text-sm font-sans text-ink">Sincronizado con IMDb</span>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-48 w-full border border-white/5 rounded-sm">
            <span className="animate-pulse text-muted font-sans uppercase tracking-widest text-sm">Cargando créditos...</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer space-y-4"
              >
                <div className="w-full bg-white/5 rounded-sm overflow-hidden relative group-hover:ring-2 group-hover:ring-electric transition-all">
                  {project.poster ? (
                    <img 
                      src={project.poster} 
                      alt={project.title} 
                      className="w-full h-auto opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  ) : (
                    <div className="aspect-[2/3] w-full flex items-center justify-center text-muted/30">
                      Sin cartel
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-bg duration-300" />
                </div>
                <h3 className="text-sm md:text-base font-serif text-ink group-hover:text-electric transition-colors leading-snug">
                  {project.title}
                </h3>
              </motion.div>
            ))}
            {projects.length === 0 && !loading && (
              <div className="col-span-full py-12 text-center text-muted font-sans">
                No se pudieron cargar los proyectos. Inténtalo más tarde.
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-bg/90 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-surface border border-white/10 w-full max-w-4xl rounded-sm overflow-hidden flex flex-col md:flex-row shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Poster / Aesthetic Placeholder */}
              {selectedProject.poster && (
                <div className="md:w-1/2 relative bg-black flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/10 overflow-hidden">
                  <img 
                    src={selectedProject.poster} 
                    alt={selectedProject.title} 
                    className="w-full h-auto max-h-[70vh] object-contain opacity-90"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="film-grain absolute inset-0 md:hidden" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center z-10 space-y-6 pointer-events-none opacity-0">
                    <div className="w-16 h-px bg-white/20 mx-auto" />
                    <h3 className="text-4xl md:text-5xl font-serif text-white tracking-tight uppercase leading-none">
                      {selectedProject.title}
                    </h3>
                    <div className="w-16 h-px bg-white/20 mx-auto" />
                  </div>
                </div>
              )}

              {/* Info Area */}
              <div className={`${selectedProject.poster ? "md:w-1/2" : "w-full"} p-8 md:p-12 relative flex flex-col justify-center`}>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 transition-colors text-muted hover:text-white"
                  aria-label="Cerrar"
                >
                  <X size={20} />
                </button>

                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-electric block mb-2">Detalles del Proyecto</span>
                    <h4 className="text-3xl font-serif text-ink mb-1">{selectedProject.title}</h4>
                    {selectedProject.type && (
                      <span className="text-sm font-serif italic text-muted max-w-md block">{selectedProject.type}</span>
                    )}
                  </div>

                  <div className="h-px w-full bg-white/5" />

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-muted block mb-1">Año</span>
                      <span className="font-sans text-ink">{selectedProject.year}</span>
                    </div>
                    
                    <div>
                      <span className="text-xs uppercase tracking-widest text-muted block mb-1">Departamento</span>
                      <span className="font-sans text-ink">{selectedProject.role}</span>
                    </div>
                  </div>
                  
                  <div className="pt-6 flex flex-wrap gap-4">
                     <a 
                      href={`https://www.imdb.com/find/?q=${encodeURIComponent(selectedProject.title)}`}
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex px-6 py-3 border border-white/20 hover:border-petrol bg-bg text-ink font-sans uppercase tracking-widest text-xs transition-colors hover:bg-white/5"
                    >
                      Buscar en IMDb
                    </a>
                  </div>

                  {selectedProject.trailer && (
                    <div className="pt-6 w-full">
                      <div className="aspect-video w-full rounded-sm overflow-hidden bg-black/50 border border-white/10">
                        <iframe 
                          className="w-full h-full"
                          src={selectedProject.trailer} 
                          title={`Teaser ${selectedProject.title}`}
                          frameBorder="0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
