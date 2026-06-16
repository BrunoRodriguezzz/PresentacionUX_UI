import { useState } from "react";
import { X, Check } from "lucide-react";

interface ReemplazarIngredienteProps {
  isOpen: boolean;
  ingrediente: { nombre: string; cantidad: string } | null;
  onClose: () => void;
  onConfirmar: (alternativa: string) => void;
}

const getAlternativas = (nombre: string): string[] => {
  const n = nombre.toLowerCase();
  if (n.includes("pollo")) return ["Atún", "Tofu firme", "Pavo", "Huevo duro", "Tempeh", "Seitán"];
  if (n.includes("lechuga") || n.includes("romana")) return ["Rúcula", "Espinaca baby", "Kale", "Canónigos", "Endivias"];
  if (n.includes("pan")) return ["Pan sin gluten", "Galletas de arroz", "Tostadas de maíz", "Sin crutones"];
  if (n.includes("queso")) return ["Levadura nutricional", "Queso de cabra", "Queso manchego", "Pecorino"];
  return ["Opción similar A", "Opción similar B", "Opción similar C", "Opción sin reemplazo"];
};

export function ReemplazarIngrediente({ isOpen, ingrediente, onClose, onConfirmar }: ReemplazarIngredienteProps) {
  const [seleccionada, setSeleccionada] = useState<string | null>(null);

  if (!isOpen || !ingrediente) return null;

  const alternativas = getAlternativas(ingrediente.nombre);

  const handleConfirmar = () => {
    if (seleccionada) {
      onConfirmar(seleccionada);
      setSeleccionada(null);
      onClose();
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />

      <div className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-[16px] max-w-[430px] mx-auto animate-slide-up">
        {/* Handle */}
        <div className="flex justify-center pt-[12px] pb-[8px]">
          <div className="w-[40px] h-[4px] bg-[#E0E0E0] rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-[16px] pb-[16px] border-b border-[#E0E0E0]">
          <div>
            <h2 className="text-[20px] font-semibold text-[#212121]">Reemplazar ingrediente</h2>
            <p className="text-[14px] text-[#9E9E9E] mt-[4px]">
              {ingrediente.nombre} · {ingrediente.cantidad}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-[44px] h-[44px] flex items-center justify-center bg-[#F5F5F5] rounded-[8px]"
          >
            <X className="w-[20px] h-[20px] text-[#616161]" />
          </button>
        </div>

        {/* Alternativas */}
        <div className="px-[16px] pt-[16px] pb-[8px]">
          <p className="text-[12px] text-[#9E9E9E] uppercase tracking-wide font-semibold mb-[12px]">
            Alternativas disponibles
          </p>
          <div className="space-y-[8px]">
            {alternativas.map((alt) => {
              const isActive = seleccionada === alt;
              return (
                <button
                  key={alt}
                  onClick={() => setSeleccionada(alt)}
                  className={`w-full flex items-center justify-between p-[16px] rounded-[8px] border-2 transition-all ${
                    isActive ? "border-[#212121] bg-[#F5F5F5]" : "border-[#E0E0E0] bg-white"
                  }`}
                >
                  <span className={`text-[14px] ${isActive ? "font-medium text-[#212121]" : "text-[#616161]"}`}>
                    {alt}
                  </span>
                  {isActive && (
                    <div className="w-[24px] h-[24px] bg-[#212121] rounded-full flex items-center justify-center">
                      <Check className="w-[14px] h-[14px] text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="px-[16px] py-[16px] border-t border-[#E0E0E0] mt-[8px]">
          <button
            onClick={handleConfirmar}
            disabled={!seleccionada}
            className={`w-full h-[56px] rounded-[8px] text-[16px] font-medium transition-all ${
              seleccionada ? "bg-[#212121] text-white" : "bg-[#F5F5F5] text-[#9E9E9E] cursor-not-allowed"
            }`}
          >
            {seleccionada ? `Usar ${seleccionada}` : "Selecciona una alternativa"}
          </button>
        </div>
      </div>
    </>
  );
}
