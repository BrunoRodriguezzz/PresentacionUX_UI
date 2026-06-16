import { useState } from "react";
import { X, Check, Clock, ChefHat } from "lucide-react";

type TipoComida = "desayuno" | "almuerzo" | "merienda" | "cena";

interface AgregarRecetaSheetProps {
  isOpen: boolean;
  dia: { dia: string; nombreDia: string } | null;
  onClose: () => void;
  onAgregar: (nombreDia: string, receta: { id: number; nombre: string }, tipo: TipoComida) => void;
}

const recetasGuardadas = [
  { id: 1, nombre: "Ensalada César con Pollo", tiempo: "25 min", dificultad: "Fácil" },
  { id: 6, nombre: "Pasta Carbonara", tiempo: "30 min", dificultad: "Media" },
  { id: 7, nombre: "Salmón al Horno", tiempo: "35 min", dificultad: "Media" },
  { id: 3, nombre: "Pollo al Curry", tiempo: "40 min", dificultad: "Media" },
  { id: 9, nombre: "Lasaña de Verduras", tiempo: "60 min", dificultad: "Difícil" },
  { id: 2, nombre: "Tacos de Pescado", tiempo: "20 min", dificultad: "Fácil" },
];

const recetasHistorial = [
  { id: 1, nombre: "Ensalada César con Pollo", tiempo: "25 min", dificultad: "Fácil" },
  { id: 5, nombre: "Pasta Carbonara", tiempo: "30 min", dificultad: "Media" },
  { id: 7, nombre: "Salmón al Horno con Limón", tiempo: "35 min", dificultad: "Media" },
  { id: 3, nombre: "Pollo al Curry", tiempo: "40 min", dificultad: "Media" },
  { id: 11, nombre: "Hamburguesa Casera", tiempo: "30 min", dificultad: "Media" },
];

const tiposComida: { id: TipoComida; label: string; horario: string }[] = [
  { id: "desayuno", label: "Desayuno", horario: "7:00–9:00" },
  { id: "almuerzo", label: "Almuerzo", horario: "12:00–14:00" },
  { id: "merienda", label: "Merienda", horario: "16:00–18:00" },
  { id: "cena", label: "Cena", horario: "20:00–22:00" },
];

export function AgregarRecetaSheet({ isOpen, dia, onClose, onAgregar }: AgregarRecetaSheetProps) {
  const [tab, setTab] = useState<"guardadas" | "historial">("guardadas");
  const [recetaSeleccionada, setRecetaSeleccionada] = useState<{ id: number; nombre: string } | null>(null);
  const [tipoSeleccionado, setTipoSeleccionado] = useState<TipoComida | null>(null);

  if (!isOpen || !dia) return null;

  const recetas = tab === "guardadas" ? recetasGuardadas : recetasHistorial;

  const handleConfirmar = () => {
    if (recetaSeleccionada && tipoSeleccionado) {
      onAgregar(dia.nombreDia, recetaSeleccionada, tipoSeleccionado);
      setRecetaSeleccionada(null);
      setTipoSeleccionado(null);
      onClose();
    }
  };

  const puedeConfirmar = !!recetaSeleccionada && !!tipoSeleccionado;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />

      <div className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-[16px] max-h-[85vh] flex flex-col max-w-[430px] mx-auto animate-slide-up">
        {/* Handle */}
        <div className="flex justify-center pt-[12px] pb-[8px] shrink-0">
          <div className="w-[40px] h-[4px] bg-[#E0E0E0] rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-[24px] pb-[16px] border-b border-[#E0E0E0] shrink-0">
          <div>
            <h2 className="text-[20px] font-semibold text-[#212121]">Añadir receta</h2>
            <p className="text-[14px] text-[#9E9E9E] mt-[2px]">{dia.nombreDia}</p>
          </div>
          <button onClick={onClose} className="w-[44px] h-[44px] flex items-center justify-center bg-[#F5F5F5] rounded-[8px]">
            <X className="w-[24px] h-[24px] text-[#616161]" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex px-[24px] pt-[16px] pb-[8px] gap-[8px] shrink-0">
          {(["guardadas", "historial"] as const).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setRecetaSeleccionada(null); }}
              className={`flex-1 h-[40px] rounded-[8px] text-[14px] font-medium border-2 transition-all ${
                tab === t ? "border-[#212121] bg-[#212121] text-white" : "border-[#E0E0E0] text-[#616161]"
              }`}
            >
              {t === "guardadas" ? "Guardadas" : "Historial"}
            </button>
          ))}
        </div>

        {/* Lista de recetas */}
        <div className="flex-1 overflow-y-auto px-[24px] py-[8px]">
          <div className="space-y-[8px]">
            {recetas.map((r) => {
              const isSelected = recetaSeleccionada?.id === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRecetaSeleccionada(isSelected ? null : { id: r.id, nombre: r.nombre })}
                  className={`w-full flex items-center gap-[16px] p-[16px] rounded-[8px] border-2 text-left transition-all ${
                    isSelected ? "border-[#212121] bg-[#F5F5F5]" : "border-[#E0E0E0] bg-white"
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="w-[48px] h-[48px] bg-[#E0E0E0] rounded-[8px] flex items-center justify-center shrink-0">
                    <ChefHat className="w-[24px] h-[24px] text-[#9E9E9E]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-[14px] font-medium truncate ${isSelected ? "text-[#212121]" : "text-[#212121]"}`}>
                      {r.nombre}
                    </p>
                    <div className="flex items-center gap-[8px] mt-[4px]">
                      <Clock className="w-[12px] h-[12px] text-[#9E9E9E]" />
                      <span className="text-[12px] text-[#9E9E9E]">{r.tiempo}</span>
                      <span className="text-[12px] text-[#9E9E9E]">· {r.dificultad}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-[24px] h-[24px] bg-[#212121] rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-[14px] h-[14px] text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selector de tipo de comida — aparece al seleccionar receta */}
        {recetaSeleccionada && (
          <div className="px-[24px] pt-[16px] pb-[8px] border-t border-[#E0E0E0] shrink-0">
            <p className="text-[12px] text-[#9E9E9E] uppercase tracking-wide font-semibold mb-[12px]">
              ¿Para qué comida?
            </p>
            <div className="grid grid-cols-4 gap-[8px]">
              {tiposComida.map((t) => {
                const isActive = tipoSeleccionado === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTipoSeleccionado(isActive ? null : t.id)}
                    className={`flex flex-col items-center py-[12px] rounded-[8px] border-2 transition-all ${
                      isActive ? "border-[#212121] bg-[#212121] text-white" : "border-[#E0E0E0] text-[#616161]"
                    }`}
                  >
                    <span className="text-[12px] font-medium">{t.label}</span>
                    <span className={`text-[10px] mt-[2px] ${isActive ? "text-[#E0E0E0]" : "text-[#9E9E9E]"}`}>
                      {t.horario}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="px-[24px] py-[16px] border-t border-[#E0E0E0] shrink-0">
          <button
            onClick={handleConfirmar}
            disabled={!puedeConfirmar}
            className={`w-full h-[56px] rounded-[8px] text-[16px] font-medium transition-all ${
              puedeConfirmar ? "bg-[#212121] text-white" : "bg-[#F5F5F5] text-[#9E9E9E] cursor-not-allowed"
            }`}
          >
            {puedeConfirmar
              ? `Añadir ${recetaSeleccionada?.nombre.split(" ").slice(0, 2).join(" ")}...`
              : "Selecciona una receta"}
          </button>
        </div>
      </div>
    </>
  );
}
