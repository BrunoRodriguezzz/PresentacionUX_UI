import { useState } from "react";
import { X, Check, Plus } from "lucide-react";

interface FiltrosAvanzadosProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (ingredientes: string[], restricciones: string[]) => void;
  ingredientesIniciales?: string[];
  restriccionesIniciales?: string[];
}

export function FiltrosAvanzados({
  isOpen,
  onClose,
  onApplyFilters,
  ingredientesIniciales = [],
  restriccionesIniciales = [],
}: FiltrosAvanzadosProps) {
  const [ingredientesSeleccionados, setIngredientesSeleccionados] = useState<string[]>(ingredientesIniciales);
  const [restriccionesSeleccionadas, setRestriccionesSeleccionadas] = useState<string[]>(restriccionesIniciales);
  const [nuevoIngrediente, setNuevoIngrediente] = useState("");
  const [ingredientesPersonalizados, setIngredientesPersonalizados] = useState<Array<{ id: string; nombre: string }>>([]);

  const ingredientesDisponibles = [
    { id: "pollo", nombre: "Pollo" },
    { id: "pescado", nombre: "Pescado" },
    { id: "carne", nombre: "Carne" },
    { id: "pasta", nombre: "Pasta" },
    { id: "arroz", nombre: "Arroz" },
    { id: "verduras", nombre: "Verduras" },
    { id: "huevos", nombre: "Huevos" },
    { id: "lacteos", nombre: "Lácteos" },
    { id: "legumbres", nombre: "Legumbres" },
    { id: "frutos-secos", nombre: "Frutos secos" },
  ];

  const restricciones = [
    { id: "vegetariano", nombre: "Vegetariano" },
    { id: "vegano", nombre: "Vegano" },
    { id: "sin-gluten", nombre: "Sin gluten" },
    { id: "sin-lactosa", nombre: "Sin lactosa" },
    { id: "keto", nombre: "Keto" },
    { id: "paleo", nombre: "Paleo" },
    { id: "bajo-sodio", nombre: "Bajo en sodio" },
    { id: "diabetico", nombre: "Diabético" },
  ];

  const toggleIngrediente = (id: string) => {
    setIngredientesSeleccionados((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleRestriccion = (id: string) => {
    setRestriccionesSeleccionadas((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleAgregarIngrediente = () => {
    if (nuevoIngrediente.trim()) {
      const id = `custom-${Date.now()}`;
      const nombre = nuevoIngrediente.trim();
      setIngredientesPersonalizados((prev) => [...prev, { id, nombre }]);
      setIngredientesSeleccionados((prev) => [...prev, id]);
      setNuevoIngrediente("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAgregarIngrediente();
    }
  };

  const handleLimpiar = () => {
    setIngredientesSeleccionados([]);
    setRestriccionesSeleccionadas([]);
    setIngredientesPersonalizados([]);
    setNuevoIngrediente("");
  };

  const handleAplicar = () => {
    onApplyFilters(ingredientesSeleccionados, restriccionesSeleccionadas);
    onClose();
  };

  const totalFiltros = ingredientesSeleccionados.length + restriccionesSeleccionadas.length;

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />

      <div className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-[16px] shadow-2xl max-h-[80vh] flex flex-col animate-slide-up max-w-[430px] mx-auto">
        {/* Handle */}
        <div className="flex justify-center pt-[12px] pb-[8px]">
          <div className="w-[40px] h-[4px] bg-[#E0E0E0] rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-[16px] pb-[16px] border-b border-[#E0E0E0]">
          <div>
            <h2 className="text-[20px] font-semibold text-[#212121]">Filtros Avanzados</h2>
            {totalFiltros > 0 && (
              <p className="text-[12px] text-[#9E9E9E] mt-[2px]">
                {totalFiltros} filtro{totalFiltros !== 1 ? "s" : ""} seleccionado{totalFiltros !== 1 ? "s" : ""}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-[44px] h-[44px] flex items-center justify-center rounded-[8px] bg-[#F5F5F5]"
          >
            <X className="w-[20px] h-[20px] text-[#616161]" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-[16px] py-[16px]">
          {/* Ingredientes */}
          <div className="mb-[24px]">
            <h3 className="text-[17px] font-medium text-[#212121] mb-[8px]">Ingredientes principales</h3>
            <p className="text-[14px] text-[#9E9E9E] mb-[12px]">Selecciona o agrega ingredientes</p>

            {/* Input personalizado */}
            <div className="flex gap-[8px] mb-[12px]">
              <input
                type="text"
                value={nuevoIngrediente}
                onChange={(e) => setNuevoIngrediente(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Agregar ingrediente..."
                className="flex-1 h-[56px] px-[16px] bg-[#F5F5F5] rounded-[8px] text-[14px] text-[#212121] placeholder:text-[#9E9E9E]"
              />
              <button
                onClick={handleAgregarIngrediente}
                disabled={!nuevoIngrediente.trim()}
                className={`w-[56px] h-[56px] rounded-[8px] flex items-center justify-center ${
                  nuevoIngrediente.trim() ? "bg-[#212121] text-white" : "bg-[#F5F5F5] text-[#9E9E9E]"
                }`}
              >
                <Plus className="w-[24px] h-[24px]" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-[8px]">
              {[...ingredientesDisponibles, ...ingredientesPersonalizados].map((ingrediente) => {
                const isSelected = ingredientesSeleccionados.includes(ingrediente.id);
                return (
                  <button
                    key={ingrediente.id}
                    onClick={() => toggleIngrediente(ingrediente.id)}
                    className={`flex items-center justify-between p-[12px] rounded-[8px] border-2 transition-all ${
                      isSelected ? "border-[#212121] bg-[#F5F5F5]" : "border-[#E0E0E0] bg-white"
                    }`}
                  >
                    <span className={`text-[14px] ${isSelected ? "text-[#212121] font-medium" : "text-[#616161]"}`}>
                      {ingrediente.nombre}
                    </span>
                    {isSelected && (
                      <div className="w-[20px] h-[20px] bg-[#212121] rounded-full flex items-center justify-center">
                        <Check className="w-[12px] h-[12px] text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Restricciones */}
          <div>
            <h3 className="text-[17px] font-medium text-[#212121] mb-[8px]">Restricciones alimenticias</h3>
            <p className="text-[14px] text-[#9E9E9E] mb-[12px]">Filtra por tus necesidades dietéticas</p>

            <div className="flex flex-wrap gap-[8px]">
              {restricciones.map((restriccion) => {
                const isSelected = restriccionesSeleccionadas.includes(restriccion.id);
                return (
                  <button
                    key={restriccion.id}
                    onClick={() => toggleRestriccion(restriccion.id)}
                    className={`h-[40px] px-[16px] rounded-[8px] border-2 text-[14px] transition-all ${
                      isSelected
                        ? "border-[#212121] bg-[#212121] text-white"
                        : "border-[#E0E0E0] bg-white text-[#616161]"
                    }`}
                  >
                    {restriccion.nombre}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="px-[16px] py-[16px] border-t border-[#E0E0E0] bg-white">
          <div className="flex gap-[8px]">
            <button
              onClick={handleLimpiar}
              disabled={totalFiltros === 0}
              className={`flex-1 h-[56px] rounded-[8px] text-[16px] border-2 border-[#E0E0E0] ${
                totalFiltros > 0 ? "text-[#212121]" : "text-[#9E9E9E] opacity-50"
              }`}
            >
              Limpiar
            </button>
            <button
              onClick={handleAplicar}
              className="flex-[2] h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px]"
            >
              {totalFiltros > 0 ? `Aplicar (${totalFiltros})` : "Aplicar filtros"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
