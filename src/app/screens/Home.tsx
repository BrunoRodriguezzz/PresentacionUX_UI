import { Bell, ChefHat, Calendar, Book, TrendingUp, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { RecipeCard } from "../components/RecipeCard";

export function Home() {
  const sugerencias = [
    { id: 1, titulo: "Ensalada César con Pollo", tiempo: "25 min", dificultad: "Fácil", calorias: "450 kcal", rating: 4.5, match: "95%", guardada: false, precio: "$9" },
    { id: 2, titulo: "Pasta Integral con Verduras", tiempo: "30 min", dificultad: "Media", calorias: "520 kcal", rating: 4.8, match: "92%", guardada: true, precio: "$11" },
    { id: 3, titulo: "Salmón al Horno con Limón", tiempo: "35 min", dificultad: "Media", calorias: "380 kcal", rating: 4.7, match: "88%", guardada: false, precio: "$15" },
  ];

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Header - H1 24-28px Bold */}
      <div className="px-[16px] pt-[16px] pb-[16px] bg-white border-b border-[#E0E0E0]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[28px] font-bold text-[#212121]">Hola, Ana</h1>
            <p className="text-[14px] text-[#9E9E9E] mt-[4px]">¿Qué vamos a cocinar hoy?</p>
          </div>
          {/* Notificaciones - touch area 44x44 */}
          <Link
            to="/notificaciones"
            className="relative w-[44px] h-[44px] flex items-center justify-center bg-[#F5F5F5] rounded-[8px]"
          >
            <Bell className="w-[24px] h-[24px] text-[#616161]" />
            <span className="absolute top-[8px] right-[8px] w-[8px] h-[8px] bg-[#212121] rounded-full border-2 border-white" />
          </Link>
        </div>
      </div>

      {/* Stats Cards - sin gradiente, escala de grises */}
      <div className="px-[16px] pt-[16px] pb-[8px] bg-white border-b border-[#E0E0E0]">
        <div className="grid grid-cols-3 gap-[8px]">
          <div className="bg-[#F5F5F5] rounded-[8px] p-[16px]">
            <div className="flex items-center gap-[4px] mb-[4px]">
              <TrendingUp className="w-[14px] h-[14px] text-[#616161]" />
              <span className="text-[10px] text-[#9E9E9E]">Objetivo</span>
            </div>
            <p className="text-[20px] font-bold text-[#212121]">-2kg</p>
            <p className="text-[10px] text-[#9E9E9E] mt-[2px]">Este mes</p>
          </div>

          <div className="bg-[#F5F5F5] rounded-[8px] p-[16px]">
            <div className="flex items-center gap-[4px] mb-[4px]">
              <ChefHat className="w-[14px] h-[14px] text-[#616161]" />
              <span className="text-[10px] text-[#9E9E9E]">Recetas</span>
            </div>
            <p className="text-[20px] font-bold text-[#212121]">12</p>
            <p className="text-[10px] text-[#9E9E9E] mt-[2px]">Esta semana</p>
          </div>

          <div className="bg-[#F5F5F5] rounded-[8px] p-[16px]">
            <div className="flex items-center gap-[4px] mb-[4px]">
              <Calendar className="w-[14px] h-[14px] text-[#616161]" />
              <span className="text-[10px] text-[#9E9E9E]">Planificadas</span>
            </div>
            <p className="text-[20px] font-bold text-[#212121]">5</p>
            <p className="text-[10px] text-[#9E9E9E] mt-[2px]">Próximos días</p>
          </div>
        </div>
      </div>

      {/* Sugerencias según ingredientes */}
      <div className="px-[16px] pt-[24px]">
        <div className="flex items-center justify-between mb-[8px]">
          <div className="flex items-center gap-[8px]">
            <Sparkles className="w-[20px] h-[20px] text-[#616161]" />
            <h2 className="text-[20px] font-semibold text-[#212121]">Sugerencias para ti</h2>
          </div>
          <Link to="/recetas" className="text-[14px] text-[#616161]">Ver todas</Link>
        </div>
        <p className="text-[14px] text-[#9E9E9E] mb-[16px]">Basadas en tus ingredientes disponibles</p>

        <div className="space-y-[16px]">
          {sugerencias.map((receta) => (
            <div key={receta.id} className="relative">
              <div className="absolute top-[12px] left-[12px] z-10 bg-[#212121] text-white px-[12px] py-[4px] rounded-full text-[12px]">
                {receta.match} match
              </div>
              <RecipeCard {...receta} />
            </div>
          ))}
        </div>
      </div>

      {/* Acceso rápido */}
      <div className="px-[16px] pt-[32px]">
        <h2 className="text-[20px] font-semibold text-[#212121] mb-[16px]">Acceso rápido</h2>
        <div className="grid grid-cols-2 gap-[16px]">
          <Link
            to="/planificacion"
            className="h-[88px] bg-white border border-[#E0E0E0] rounded-[8px] flex flex-col items-center justify-center gap-[8px]"
          >
            <Calendar className="w-[24px] h-[24px] text-[#616161]" />
            <span className="text-[14px] text-[#212121]">Mi Planificación</span>
          </Link>
          <Link
            to="/recetas"
            className="h-[88px] bg-white border border-[#E0E0E0] rounded-[8px] flex flex-col items-center justify-center gap-[8px]"
          >
            <Book className="w-[24px] h-[24px] text-[#616161]" />
            <span className="text-[14px] text-[#212121]">Buscar Recetas</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
