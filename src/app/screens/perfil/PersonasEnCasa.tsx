import { useState } from "react";
import { ArrowLeft, Check, Plus, Minus } from "lucide-react";
import { useNavigate } from "react-router";
import { SwipeableRow } from "../../components/SwipeableRow";
import { SavedOverlay } from "../../components/SavedOverlay";

type Miembro = { id: number; nombre: string; tipo: "adulto" | "niño" };

export function PersonasEnCasa() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [miembros, setMiembros] = useState<Miembro[]>([
    { id: 1, nombre: "Tú", tipo: "adulto" },
    { id: 2, nombre: "Pareja", tipo: "adulto" },
    { id: 3, nombre: "Hijo/a", tipo: "niño" },
  ]);
  const [porcionesExtra, setPorcionesExtra] = useState(0);

  const totalAdultos = miembros.filter((m) => m.tipo === "adulto").length;
  const totalNiños = miembros.filter((m) => m.tipo === "niño").length;

  const agregarMiembro = (tipo: "adulto" | "niño") => {
    const count = tipo === "adulto" ? totalAdultos + 1 : totalNiños + 1;
    setMiembros((prev) => [
      ...prev,
      { id: Date.now(), nombre: tipo === "adulto" ? `Adulto ${count}` : `Niño/a ${count}`, tipo },
    ]);
  };

  const eliminarMiembro = (id: number) => {
    setMiembros((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => navigate(-1), 1500);
  };

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Personas en casa</span>
      </div>

      <div className="px-[16px] pt-[24px]">
        {/* Resumen */}
        <div className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-[8px] p-[16px] mb-[24px]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12px] text-[#9E9E9E]">Total en casa</p>
              <p className="text-[32px] font-bold text-[#212121]">{miembros.length}</p>
              <p className="text-[12px] text-[#9E9E9E]">{totalAdultos} adultos · {totalNiños} niños</p>
            </div>
            <span className="text-[48px]">🏠</span>
          </div>
        </div>

        {/* Lista de miembros con swipe */}
        <h2 className="text-[17px] font-medium text-[#212121] mb-[8px]">Miembros del hogar</h2>
        <p className="text-[12px] text-[#9E9E9E] mb-[12px]">Desliza → para eliminar un miembro</p>
        <div className="space-y-[8px] mb-[16px]">
          {miembros.map((m) => (
            <SwipeableRow
              key={m.id}
              onDelete={m.nombre === "Tú" ? undefined : () => eliminarMiembro(m.id)}
            >
              <div className="flex items-center gap-[16px] p-[16px] bg-[#F5F5F5]">
                <div className="w-[40px] h-[40px] rounded-full bg-[#E0E0E0] flex items-center justify-center text-[18px]">
                  {m.tipo === "adulto" ? "🧑" : "👦"}
                </div>
                <div className="flex-1">
                  <p className="text-[14px] font-medium text-[#212121]">{m.nombre}</p>
                  <p className="text-[12px] text-[#9E9E9E] capitalize">{m.tipo}</p>
                </div>
                {m.nombre === "Tú" && (
                  <span className="text-[11px] text-[#9E9E9E] border border-[#E0E0E0] rounded-full px-[8px] py-[2px]">tú</span>
                )}
              </div>
            </SwipeableRow>
          ))}
        </div>

        {/* Agregar */}
        <div className="flex gap-[8px] mb-[32px]">
          <button
            onClick={() => agregarMiembro("adulto")}
            className="flex-1 h-[48px] border-2 border-dashed border-[#E0E0E0] rounded-[8px] flex items-center justify-center gap-[8px] text-[14px] text-[#9E9E9E]"
          >
            <Plus className="w-[18px] h-[18px]" /> Adulto
          </button>
          <button
            onClick={() => agregarMiembro("niño")}
            className="flex-1 h-[48px] border-2 border-dashed border-[#E0E0E0] rounded-[8px] flex items-center justify-center gap-[8px] text-[14px] text-[#9E9E9E]"
          >
            <Plus className="w-[18px] h-[18px]" /> Niño/a
          </button>
        </div>

        {/* Porciones extra */}
        <div className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-[8px] p-[16px] mb-[32px]">
          <p className="text-[14px] font-medium text-[#212121] mb-[4px]">Porciones extra habituales</p>
          <p className="text-[12px] text-[#9E9E9E] mb-[16px]">Para invitados frecuentes o tuppers</p>
          <div className="flex items-center gap-[16px]">
            <button
              onClick={() => setPorcionesExtra((p) => Math.max(0, p - 1))}
              className="w-[48px] h-[48px] rounded-full border-2 border-[#E0E0E0] flex items-center justify-center"
            >
              <Minus className="w-[20px] h-[20px] text-[#616161]" />
            </button>
            <span className="text-[28px] font-bold text-[#212121] flex-1 text-center">{porcionesExtra}</span>
            <button
              onClick={() => setPorcionesExtra((p) => p + 1)}
              className="w-[48px] h-[48px] rounded-full border-2 border-[#E0E0E0] flex items-center justify-center"
            >
              <Plus className="w-[20px] h-[20px] text-[#616161]" />
            </button>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center gap-[8px]"
        >
          <Check className="w-[20px] h-[20px]" />
          Guardar cambios
        </button>
      </div>

      <SavedOverlay visible={saved} />
    </div>
  );
}
