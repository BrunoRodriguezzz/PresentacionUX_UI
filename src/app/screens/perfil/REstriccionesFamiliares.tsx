import { useState } from "react";
import { ArrowLeft, Check, ChevronDown, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router";
import { SavedOverlay } from "../../components/SavedOverlay";

const todasLasRestricciones = [
  { id: "vegetariano", label: "Vegetariano" },
  { id: "vegano", label: "Vegano" },
  { id: "sin-gluten", label: "Sin gluten" },
  { id: "sin-lactosa", label: "Sin lactosa" },
  { id: "sin-mariscos", label: "Sin mariscos" },
  { id: "sin-frutos-secos", label: "Sin frutos secos" },
  { id: "sin-huevo", label: "Sin huevo" },
  { id: "keto", label: "Keto" },
  { id: "bajo-azucar", label: "Bajo azúcar" },
];

type Miembro = { id: number; nombre: string; emoji: string; restricciones: string[]; expanded: boolean };

export function REstriccionesFamiliares() {
  const navigate = useNavigate();
  const [miembros, setMiembros] = useState<Miembro[]>([
    { id: 1, nombre: "Pareja", emoji: "🧑", restricciones: [], expanded: false },
    { id: 2, nombre: "Hijo/a", emoji: "👦", restricciones: ["vegetariano"], expanded: true },
  ]);

  const toggleExpand = (id: number) => {
    setMiembros((prev) => prev.map((m) => m.id === id ? { ...m, expanded: !m.expanded } : m));
  };

  const toggleRestriccion = (miembroId: number, restriccionId: string) => {
    setMiembros((prev) =>
      prev.map((m) => {
        if (m.id !== miembroId) return m;
        const ya = m.restricciones.includes(restriccionId);
        return { ...m, restricciones: ya ? m.restricciones.filter((r) => r !== restriccionId) : [...m.restricciones, restriccionId] };
      })
    );
  };

  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => navigate(-1), 1500); };
  const totalRestricciones = miembros.reduce((acc, m) => acc + m.restricciones.length, 0);

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Restricciones familiares</span>
      </div>

      <div className="px-[16px] pt-[24px]">
        {totalRestricciones > 0 && (
          <div className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-[8px] p-[14px] mb-[24px]">
            <p className="text-[14px] text-[#616161]">
              Las recetas familiares respetarán estas restricciones automáticamente.
            </p>
          </div>
        )}

        <p className="text-[14px] text-[#9E9E9E] mb-[24px]">
          Configura las restricciones de cada miembro del hogar.
        </p>

        <div className="space-y-[8px] mb-[32px]">
          {miembros.map((miembro) => (
            <div key={miembro.id} className="bg-white border border-[#E0E0E0] rounded-[8px] overflow-hidden">
              <button
                onClick={() => toggleExpand(miembro.id)}
                className="w-full flex items-center gap-[16px] p-[16px]"
              >
                <div className="w-[40px] h-[40px] rounded-full bg-[#E0E0E0] flex items-center justify-center text-[18px]">
                  {miembro.emoji}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[14px] font-medium text-[#212121]">{miembro.nombre}</p>
                  <p className="text-[12px] text-[#9E9E9E]">
                    {miembro.restricciones.length === 0 ? "Sin restricciones" : `${miembro.restricciones.length} restricción${miembro.restricciones.length > 1 ? "es" : ""}`}
                  </p>
                </div>
                {miembro.expanded
                  ? <ChevronUp className="w-[20px] h-[20px] text-[#9E9E9E]" />
                  : <ChevronDown className="w-[20px] h-[20px] text-[#9E9E9E]" />
                }
              </button>

              {miembro.expanded && (
                <div className="px-[16px] pb-[16px] border-t border-[#E0E0E0]">
                  <p className="text-[12px] text-[#9E9E9E] mt-[12px] mb-[12px]">
                    Restricciones de {miembro.nombre}
                  </p>
                  <div className="flex flex-wrap gap-[8px]">
                    {todasLasRestricciones.map((rest) => {
                      const isActive = miembro.restricciones.includes(rest.id);
                      return (
                        <button
                          key={rest.id}
                          onClick={() => toggleRestriccion(miembro.id, rest.id)}
                          className={`h-[36px] px-[12px] rounded-full border-2 text-[12px] transition-all ${
                            isActive
                              ? "border-[#212121] bg-[#212121] text-white"
                              : "border-[#E0E0E0] bg-[#F5F5F5] text-[#616161]"
                          }`}
                        >
                          {rest.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <button onClick={handleSave} className="w-full h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center gap-[8px]">
          <Check className="w-[20px] h-[20px]" />
          Guardar configuración familiar
        </button>
      </div>
      <SavedOverlay visible={saved} />
    </div>
  );
}
