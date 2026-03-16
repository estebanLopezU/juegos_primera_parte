import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Code2, 
  Cpu, 
  Database, 
  Repeat, 
  Zap, 
  ChevronRight, 
  ChevronLeft,
  Play
} from 'lucide-react';

interface IntroScreenProps {
  onStart: () => void;
}

const slides = [
  {
    title: "¿Qué es la Programación?",
    icon: <Code2 className="text-cyan-400" size={48} />,
    content: "Programar es el arte de darle instrucciones a una computadora para que resuelva un problema. Imagina que eres un director de orquesta y la computadora es tu músico: ella hará exactamente lo que tú le digas, ni más ni menos.",
    concept: "Instrucciones Lógicas"
  },
  {
    title: "El Algoritmo: Tu Receta",
    icon: <Zap className="text-yellow-400" size={48} />,
    content: "Un algoritmo es una secuencia de pasos finitos y ordenados. En LabGIT, cada comando que añades es un paso de tu algoritmo. Si el orden falla, el robot no llegará a su destino.",
    concept: "Secuenciación"
  },
  {
    title: "Variables: Contenedores de Datos",
    icon: <Database className="text-purple-400" size={48} />,
    content: "Las variables son como cajas donde guardamos información. En este juego, tu contador de monedas es una variable que cambia su valor cada vez que recoges un tesoro.",
    concept: "Almacenamiento"
  },
  {
    title: "Estructuras de Control",
    icon: <Repeat className="text-emerald-400" size={48} />,
    content: "No siempre queremos escribir lo mismo mil veces. Para eso existen los BUCLES (repetir acciones) y los CONDICIONALES (tomar decisiones). Aprenderás a usarlos para que tu código sea elegante y eficiente.",
    concept: "Bucles y Lógica"
  },
  {
    title: "Tu Misión en LabGIT",
    icon: <Cpu className="text-pink-400" size={48} />,
    content: "Eres un ingeniero de sistemas en una instalación de alta seguridad. Tu robot debe navegar por el núcleo usando comandos de código. ¿Estás listo para depurar el sistema y alcanzar la meta?",
    concept: "Despliegue Final"
  }
];

export default function IntroScreen({ onStart }: IntroScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      onStart();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]">
      {/* Background elements similar to App.tsx */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-black/60 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative z-10"
      >
        {/* Progress Bar */}
        <div className="h-1 w-full bg-white/5">
          <motion.div 
            className="h-full bg-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          />
        </div>

        <div className="p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 shadow-inner">
                  {slides[currentSlide].icon}
                </div>
                <div>
                  <span className="text-xs uppercase tracking-[0.3em] font-bold text-cyan-500/60">
                    {slides[currentSlide].concept}
                  </span>
                  <h2 className="text-3xl font-serif italic text-white mt-1">
                    {slides[currentSlide].title}
                  </h2>
                </div>
              </div>

              <p className="text-lg text-stone-300 leading-relaxed font-light">
                {slides[currentSlide].content}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-white/5">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="flex items-center gap-2 text-stone-500 hover:text-white disabled:opacity-0 transition-all"
            >
              <ChevronLeft size={20} />
              <span>Anterior</span>
            </button>

            <div className="flex gap-2">
              {slides.map((_, i) => (
                <div 
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === currentSlide ? 'w-8 bg-cyan-500' : 'w-2 bg-white/10'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] group"
            >
              <span>{currentSlide === slides.length - 1 ? "INICIAR CURSO" : "Siguiente"}</span>
              {currentSlide === slides.length - 1 ? (
                <Play size={18} fill="currentColor" />
              ) : (
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </motion.div>
      
      {/* Decorative text */}
      <div className="absolute bottom-8 left-8 text-[10px] font-mono text-white/20 tracking-widest uppercase">
        Fundamentos de Programación v1.0 // LabGIT Academy
      </div>
    </div>
  );
}
