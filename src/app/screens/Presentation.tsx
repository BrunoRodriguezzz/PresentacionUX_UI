import React, { useState, useEffect, useCallback } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Layout as LayoutIcon, 
  Utensils, 
  Smartphone, 
  Home as HomeIcon, 
  Book, 
  ShoppingBasket, 
  Calendar, 
  User 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MemoryRouter, Routes, Route, useLocation, useNavigate } from "react-router";
import { Home } from "./Home";
import { Recetas } from "./Recetas";
import { DetalleReceta } from "./DetalleReceta";
import { Planificacion } from "./Planificacion";
import { Ingredientes } from "./Ingredientes";
import { Perfil } from "./Perfil";
import { Notificaciones } from "./Notificaciones";
import { Historial } from "./Historial";
import { ListaCompras } from "./ListaCompras";
import { AnadirAPlanificacion } from "./AnadirAPlanificacion";
import { PesoAltura } from "./perfil/PesoAltura";
import { ObjetivoNutricional } from "./perfil/ObjetivoNutricional";
import { ActividadDeportiva } from "./perfil/ActividadDeportiva";
import { PersonasEnCasa } from "./perfil/PersonasEnCasa";
import { RestriccionesPersonales } from "./perfil/RestriccionesPersonales";
import { RestriccionesFamiliares } from "./perfil/RestriccionesFamiliares";

// Simulación de un marco de teléfono móvil más grande
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto border-gray-900 bg-gray-900 border-[14px] rounded-[3.5rem] h-[780px] w-[380px] shadow-2xl transition-all duration-300">
      <div className="w-[140px] h-[25px] bg-gray-900 top-0 left-1/2 -translate-x-1/2 rounded-b-[1.2rem] absolute z-20"></div>
      <div className="rounded-[2.8rem] overflow-hidden w-full h-full bg-white relative">
        <div className="absolute inset-0 overflow-y-auto overflow-x-hidden hide-scrollbar scroll-smooth">
          {children}
        </div>
      </div>
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-gray-400 text-xs font-bold uppercase tracking-widest whitespace-nowrap">
        Demo Interactiva
      </div>
    </div>
  );
}

function MockAppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  return (
    <div className="presentation-mock-container h-full flex flex-col bg-white overflow-hidden">
      {/* Status Bar */}
      <div className="h-[44px] bg-white flex items-center justify-between px-[24px] shrink-0 relative z-10 border-b border-gray-50">
        <span className="text-[14px] font-semibold text-[#212121]">9:41</span>
        <div className="absolute left-1/2 -translate-x-1/2 top-[10px] w-[100px] h-[28px] bg-[#212121] rounded-full" />
        <div className="flex gap-[6px] items-center">
          <div className="flex items-center gap-[2px]">
            <div className="w-[20px] h-[10px] rounded-[2px] border border-[#212121] p-[1px]">
              <div className="h-full w-[75%] bg-[#212121] rounded-[1px]" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-white relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recetas" element={<Recetas />} />
          <Route path="/recetas/:id" element={<DetalleReceta />} />
          <Route path="/recetas/:id/anadir-planificacion" element={<AnadirAPlanificacion />} />
          <Route path="/planificacion" element={<Planificacion />} />
          <Route path="/ingredientes" element={<Ingredientes />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/notificaciones" element={<Notificaciones />} />
          <Route path="/historial" element={<Historial />} />
          <Route path="/lista-compras" element={<ListaCompras />} />
          <Route path="/perfil/peso-altura" element={<PesoAltura />} />
          <Route path="/perfil/objetivo-nutricional" element={<ObjetivoNutricional />} />
          <Route path="/perfil/actividad-deportiva" element={<ActividadDeportiva />} />
          <Route path="/perfil/personas-en-casa" element={<PersonasEnCasa />} />
          <Route path="/perfil/restricciones-personales" element={<RestriccionesPersonales />} />
          <Route path="/perfil/restricciones-familiares" element={<RestriccionesFamiliares />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>

      {/* Tab Bar */}
      <nav className="border-t border-[#E0E0E0] bg-white shrink-0 pb-[34px]">
        <div className="h-[56px] flex items-center justify-around px-2">
          {[
            { path: "/", label: "Home", Icon: HomeIcon },
            { path: "/recetas", label: "Recetas", Icon: Book },
            { path: "/ingredientes", label: "Ingredientes", Icon: ShoppingBasket },
            { path: "/planificacion", label: "Planificar", Icon: Calendar },
            { path: "/perfil", label: "Perfil", Icon: User },
          ].map(({ path, label, Icon }) => {
            const isActive = path === "/" ? currentPath === "/" : currentPath.startsWith(path);
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex flex-col items-center justify-center gap-[4px] min-w-[60px] h-[56px] transition-colors ${
                  isActive ? "text-[#212121]" : "text-[#9E9E9E]"
                }`}
              >
                <Icon className="w-[22px] h-[22px]" />
                <span className={`text-[9px] leading-none ${isActive ? "font-bold" : ""}`}>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function MockApp({ initialEntry }: { initialEntry: string }) {
  return (
    <MemoryRouter key={initialEntry} initialEntries={[initialEntry]}>
      <MockAppContent />
    </MemoryRouter>
  );
}

const slides = [
  {
    title: "Bienvenido a NutriPlan",
    description: "Una experiencia culinaria personalizada y eficiente para mejorar tu estilo de vida.",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white border border-gray-100 rounded-[2rem] shadow-sm">
        <div className="w-24 h-24 bg-black rounded-[2rem] flex items-center justify-center mb-8 shadow-xl rotate-3">
          <Utensils className="text-white w-12 h-12" />
        </div>
        <h2 className="text-5xl font-black text-gray-900 mb-6 tracking-tight">NutriPlan</h2>
        <div className="h-1 w-12 bg-gray-200 mb-6 rounded-full" />
        <p className="text-xl text-gray-500 max-w-sm leading-relaxed">
          Gestión inteligente de recetas y planificación nutricional simplificada.
        </p>
      </div>
    ),
  },
  {
    title: "Panel Principal",
    description: "Vista intuitiva con sugerencias personalizadas basadas en tus ingredientes y objetivos.",
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/" />
      </PhoneFrame>
    ),
  },
  {
    eyebrow: "Sistema Visual",
    title: "Paleta Bosque & Tierra",
    description: (
      <div className="space-y-4">
        <p className="text-xl text-gray-400 font-semibold leading-relaxed">
          Propuesta cromática orgánica que evoca naturaleza, alimentación saludable y calma:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-gray-400 font-medium">
          <li>
            <strong className="text-gray-900">Crema de Lino (#FAF9F5):</strong> Fondo cálido principal. Reduce drásticamente la fatiga visual frente al blanco puro.
          </li>
          <li>
            <strong className="text-gray-900">Cacao Espresso (#2A1B0E):</strong> Reemplaza al negro puro para textos, brindando una lectura de aspecto orgánico y premium.
          </li>
          <li>
            <strong className="text-gray-900">Pino Silvestre (#2C5E43):</strong> Verde bosque de acento principal. Señaliza botones interactivos clave.
          </li>
          <li>
            <strong className="text-gray-900">Hoja de Otoño (#A86D43):</strong> Marrón arcilla secundario para resaltar notificaciones y alertas.
          </li>
        </ul>
      </div>
    ),
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/" />
      </PhoneFrame>
    ),
  },
  {
    eyebrow: "Sistema Visual",
    title: "Tipografía y Lectura",
    description: (
      <div className="space-y-4">
        <p className="text-xl text-gray-400 font-semibold leading-relaxed">
          Diseño tipográfico optimizado para el contexto dinámico y rápido de la cocina:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-gray-400 font-medium">
          <li>
            <strong className="text-gray-900">Familia Inter (Sans-Serif):</strong> Tipografía neutra elegida por su alta claridad de lectura en pantallas pequeñas de dispositivos móviles.
          </li>
          <li>
            <strong className="text-gray-900">Jerarquía Visual de Títulos:</strong> Tamaño destacado de 28px para títulos de sección frente a 14px de cuerpo de texto para facilitar el escaneo visual rápido.
          </li>
          <li>
            <strong className="text-gray-900">Pesos Estructurados:</strong> Uso de peso semi-negrita para recetas y peso medio para metadata (ej. tiempo, calorías).
          </li>
        </ul>
      </div>
    ),
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/recetas/1" />
      </PhoneFrame>
    ),
  },
  {
    eyebrow: "Sistema Visual",
    title: "Controles y Margen",
    description: (
      <div className="space-y-4">
        <p className="text-xl text-gray-400 font-semibold leading-relaxed">
          Decisiones de maquetación móvil orientadas a la usabilidad táctil y accesibilidad física:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-base text-gray-400 font-medium">
          <li>
            <strong className="text-gray-900">Áreas de Contacto Seguro (44px):</strong> Todos los botones interactivos e íconos (ej. menú inferior, campana) respetan la pauta física de 44x44px.
          </li>
          <li>
            <strong className="text-gray-900">Esquinas Suaves (8px):</strong> El radio de bordes `rounded-[8px]` suaviza las tarjetas de recetas y botones, comunicando amigabilidad.
          </li>
          <li>
            <strong className="text-gray-900">Filtros Deslizables horizontales:</strong> Facilitan el acceso rápido a categorías sin sobrecargar el largo de la pantalla vertical.
          </li>
        </ul>
      </div>
    ),
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/ingredientes" />
      </PhoneFrame>
    ),
  },
  {
    title: "Búsqueda de Recetas",
    description: "Explora cientos de recetas con filtros inteligentes y porcentajes de coincidencia.",
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/recetas" />
      </PhoneFrame>
    ),
  },
  {
    title: "Gestión de Ingredientes",
    description: "Añade ingredientes mediante voz, fotos de tickets o escaneo de códigos de barras.",
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/ingredientes" />
      </PhoneFrame>
    ),
  },
  {
    title: "Planificación Intuitiva",
    description: "Organiza tu semana visualmente y genera listas de compras automáticamente.",
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/planificacion" />
      </PhoneFrame>
    ),
  },
  {
    title: "Perfil y Objetivos",
    description: "Personaliza tu experiencia configurando tus metas nutricionales y restricciones.",
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/perfil" />
      </PhoneFrame>
    ),
  },
  {
    title: "Notificaciones",
    description: "Mantente al día con recordatorios de comidas y alertas de ingredientes por vencer.",
    content: (
      <PhoneFrame>
        <MockApp initialEntry="/notificaciones" />
      </PhoneFrame>
    ),
  },
];


export function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95,
    }),
  };

  // Hide body scrollbar when presentation is active
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col font-sans text-gray-900 overflow-hidden select-none">
      {/* Header */}
      <header className="p-6 flex justify-between items-center bg-white border-b border-gray-100 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-black p-2 rounded-xl">
            <LayoutIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight block leading-none">NutriPlan</span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Showcase v1.0</span>
          </div>
        </div>
        <div className="text-xs font-bold text-gray-400 border border-gray-100 px-4 py-2 rounded-full">
          DIAPOSITIVA {currentSlide + 1} / {slides.length}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center relative max-w-7xl mx-auto w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="flex flex-col md:flex-row items-center justify-between gap-16 w-full absolute inset-0 px-12"
          >
            {/* Text Area */}
            <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-block px-3 py-1 bg-gray-100 rounded text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">
                  {slides[currentSlide].eyebrow || "Funcionalidad Principal"}
                </span>
                <h2 className="text-6xl md:text-7xl font-black text-gray-900 leading-[0.95] tracking-tighter mb-6">
                  {slides[currentSlide].title}
                </h2>
                <div className="text-xl text-gray-400 font-medium leading-relaxed max-w-lg space-y-4">
                  {slides[currentSlide].description}
                </div>
              </motion.div>
            </div>

            {/* Preview Area */}
            <div className="w-full md:w-1/2 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 25 }}
                className="relative"
              >
                <div className="absolute -inset-10 bg-gray-50 rounded-full blur-3xl -z-10 opacity-50" />
                {slides[currentSlide].content}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <footer className="p-8 flex items-center justify-between bg-white border-t border-gray-100">
        <div className="hidden md:block text-sm text-gray-400 font-medium">
          Usa las flechas para navegar
        </div>

        <div className="flex gap-4 items-center">
          <button
            onClick={prevSlide}
            className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:bg-gray-50 transition-all group"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6 group-active:scale-90 transition-transform" />
          </button>
          
          <div className="flex gap-3 items-center px-4">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentSlide ? 1 : -1);
                  setCurrentSlide(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === currentSlide ? "w-10 bg-black" : "w-2 bg-gray-200 hover:bg-gray-300"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-4 rounded-2xl bg-black text-white shadow-xl hover:bg-gray-800 hover:shadow-2xl transition-all group"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6 group-active:scale-90 transition-transform" />
          </button>
        </div>

        <div className="hidden md:block">
           <Smartphone className="w-5 h-5 text-gray-300" />
        </div>
      </footer>
      
      <style>{`
        /* Hide global scrollbars */
        html, body {
          overflow: hidden !important;
          height: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        /* Hide scrollbars inside the simulated mobile app */
        .presentation-mock-container *::-webkit-scrollbar {
          display: none !important;
        }
        .presentation-mock-container * {
          -ms-overflow-style: none !important;
          scrollbar-width: none !important;
        }
        @media (min-width: 768px) {
          .perspective-1000 {
            perspective: 1000px;
          }
        }
      `}</style>
    </div>
  );
}
