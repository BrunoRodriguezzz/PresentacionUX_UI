import { useState } from "react";
import { SlidersHorizontal, History } from "lucide-react";
import { Link } from "react-router";
import { RecipeCard } from "../components/RecipeCard";
import { SearchBar } from "../components/SearchBar";
import { FilterChip } from "../components/FilterChip";
import { FiltrosAvanzados } from "../components/FiltrosAvanzados";

export function Recetas() {
  const [filtroActivo, setFiltroActivo] = useState<string>("todas");
  const [searchQuery, setSearchQuery] = useState("");
  const [mostrarFiltrosAvanzados, setMostrarFiltrosAvanzados] = useState(false);
  const [ingredientesFiltrados, setIngredientesFiltrados] = useState<string[]>([]);
  const [restriccionesFiltradas, setRestriccionesFiltradas] = useState<string[]>([]);

  const recetas = [
    { id: 1, titulo: "Tacos de Pescado", tiempo: "20 min", dificultad: "Fácil", rating: 4.6, guardada: true, calorias: "380 kcal", precio: "$8", ingredientes: ["pescado", "verduras"], restricciones: ["sin-lactosa"] },
    { id: 2, titulo: "Risotto de Hongos", tiempo: "45 min", dificultad: "Media", rating: 4.8, guardada: false, calorias: "520 kcal", precio: "$12", ingredientes: ["arroz", "verduras", "lacteos"], restricciones: ["vegetariano"] },
    { id: 3, titulo: "Pollo al Curry", tiempo: "40 min", dificultad: "Media", rating: 4.5, guardada: true, calorias: "450 kcal", precio: "$10", ingredientes: ["pollo", "verduras", "arroz"], restricciones: ["sin-gluten", "sin-lactosa"] },
    { id: 4, titulo: "Brownie de Chocolate", tiempo: "35 min", dificultad: "Fácil", rating: 4.9, guardada: false, calorias: "380 kcal", precio: "$6", ingredientes: ["huevos", "lacteos"], restricciones: ["vegetariano"] },
    { id: 5, titulo: "Ensalada César", tiempo: "25 min", dificultad: "Fácil", rating: 4.5, guardada: true, calorias: "320 kcal", precio: "$9", ingredientes: ["pollo", "verduras", "lacteos"], restricciones: [] },
    { id: 6, titulo: "Pasta Carbonara", tiempo: "30 min", dificultad: "Media", rating: 4.7, guardada: true, calorias: "580 kcal", precio: "$11", ingredientes: ["pasta", "huevos", "lacteos"], restricciones: [] },
    { id: 7, titulo: "Salmón al Horno", tiempo: "35 min", dificultad: "Media", rating: 4.8, guardada: true, calorias: "420 kcal", precio: "$15", ingredientes: ["pescado", "verduras"], restricciones: ["sin-gluten", "sin-lactosa", "paleo", "keto"] },
  ];

  const recetasGuardadas = recetas.filter((r) => r.guardada).length;

  const recetasFiltradas = recetas.filter((receta) => {
    if (searchQuery && !receta.titulo.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filtroActivo === "guardadas") return receta.guardada;
    if (filtroActivo === "facil") return receta.dificultad === "Fácil";
    if (filtroActivo === "rapido") return parseInt(receta.tiempo) <= 30;
    if (ingredientesFiltrados.length > 0) {
      if (!ingredientesFiltrados.some((ing) => receta.ingredientes.includes(ing))) return false;
    }
    if (restriccionesFiltradas.length > 0) {
      if (!restriccionesFiltradas.every((rest) => receta.restricciones.includes(rest))) return false;
    }
    return true;
  });

  const totalFiltrosAvanzados = ingredientesFiltrados.length + restriccionesFiltradas.length;

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Header - Nav bar 44px */}
      <div className="px-[16px] pt-[16px] pb-[16px] bg-white sticky top-0 z-10 border-b border-[#E0E0E0]">
        <div className="flex items-center justify-between mb-[16px]">
          <div>
            <h1 className="text-[28px] font-bold text-[#212121]">Recetas</h1>
            <p className="text-[14px] text-[#9E9E9E] mt-[2px]">{recetasFiltradas.length} resultados</p>
          </div>
          <div className="flex items-center gap-[8px]">
            {/* Historial - touch area 44x44 */}
            <Link
              to="/historial"
              className="w-[44px] h-[44px] flex items-center justify-center bg-[#F5F5F5] rounded-[8px]"
            >
              <History className="w-[24px] h-[24px] text-[#616161]" />
            </Link>
            {/* Filtros avanzados - touch area 44x44 */}
            <button
              onClick={() => setMostrarFiltrosAvanzados(true)}
              className="relative w-[44px] h-[44px] flex items-center justify-center bg-[#F5F5F5] rounded-[8px]"
            >
              <SlidersHorizontal className="w-[24px] h-[24px] text-[#616161]" />
              {totalFiltrosAvanzados > 0 && (
                <span className="absolute -top-[4px] -right-[4px] w-[20px] h-[20px] bg-[#212121] text-white text-[11px] rounded-full flex items-center justify-center">
                  {totalFiltrosAvanzados}
                </span>
              )}
            </button>
          </div>
        </div>

        <SearchBar placeholder="Buscar recetas..." onSearch={setSearchQuery} />
      </div>

      {/* Filtros - scroll horizontal */}
      <div className="relative bg-white border-b border-[#E0E0E0]">
        <div className="overflow-x-auto scrollbar-hide py-[16px]">
          <div className="flex items-center gap-[8px] px-[16px] min-w-min">
            <FilterChip label="Todas" isActive={filtroActivo === "todas"} onClick={() => setFiltroActivo("todas")} />
            <FilterChip label="Fácil" isActive={filtroActivo === "facil"} onClick={() => setFiltroActivo("facil")} />
            <FilterChip label="Rápido" isActive={filtroActivo === "rapido"} onClick={() => setFiltroActivo("rapido")} />
            <FilterChip label="Guardadas" isActive={filtroActivo === "guardadas"} onClick={() => setFiltroActivo("guardadas")} count={recetasGuardadas} />
            <FilterChip label="Vegetariano" isActive={filtroActivo === "vegetariano"} onClick={() => setFiltroActivo("vegetariano")} />
            <FilterChip label="Sin gluten" isActive={filtroActivo === "sin-gluten"} onClick={() => setFiltroActivo("sin-gluten")} />
          </div>
        </div>
      </div>

      {/* Lista */}
      <div className="px-[16px] pt-[16px]">
        {recetasFiltradas.length === 0 ? (
          <div className="text-center py-[64px]">
            <div className="w-[80px] h-[80px] bg-[#F5F5F5] rounded-full flex items-center justify-center mx-auto mb-[16px]">
              <SlidersHorizontal className="w-[32px] h-[32px] text-[#9E9E9E]" />
            </div>
            <h3 className="text-[17px] font-medium text-[#212121] mb-[8px]">No se encontraron recetas</h3>
            <p className="text-[14px] text-[#9E9E9E]">Intenta con otros filtros</p>
          </div>
        ) : (
          <div className="space-y-[16px]">
            {recetasFiltradas.map((receta) => (
              <RecipeCard key={receta.id} {...receta} />
            ))}
          </div>
        )}
      </div>

      <FiltrosAvanzados
        isOpen={mostrarFiltrosAvanzados}
        onClose={() => setMostrarFiltrosAvanzados(false)}
        onApplyFilters={(ing, rest) => { setIngredientesFiltrados(ing); setRestriccionesFiltradas(rest); }}
        ingredientesIniciales={ingredientesFiltrados}
        restriccionesIniciales={restriccionesFiltradas}
      />
    </div>
  );
}
