import { useState } from "react";
import { ArrowLeft, Check, TrendingDown, Minus, TrendingUp, Heart, Zap } from "lucide-react";
import { useNavigate } from "react-router";
import { SavedOverlay } from "../../components/SavedOverlay";

const objetivos = [
  { id: "perder-peso", label: "Perder peso", descripcion: "Reducir grasa corporal de forma saludable", icon: TrendingDown },
  { id: "mantenimiento", label: "Mantenimiento", descripcion: "Mantener mi peso y composición actual", icon: Minus },
  { id: "ganar-musculo", label: "Ganar músculo", descripcion: "Aumentar masa muscular y fuerza", icon: TrendingUp },
  { id: "mejorar-salud", label: "Mejorar salud", descripcion: "Alimentación equilibrada y nutritiva", icon: Heart },
  { id: "mas-energia", label: "Más energía", descripcion: "Optimizar energía y rendimiento diario", icon: Zap },
];

export function ObjetivoNutricional() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [seleccionado, setSeleccionado] = useState("perder-peso");
  const handleSave = () => { setSaved(true); setTimeout(() => navigate(-1), 1500); };

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Objetivo nutricional</span>
      </div>

      <div className="px-[16px] pt-[24px]">
        <p className="text-[14px] text-[#9E9E9E] mb-[24px]">
          Selecciona tu objetivo principal. Ajustará las recomendaciones de recetas y calorías.
        </p>

        <div className="space-y-[8px] mb-[32px]">
          {objetivos.map((obj) => {
            const Icon = obj.icon;
            const isActive = seleccionado === obj.id;
            return (
              <button
                key={obj.id}
                onClick={() => setSeleccionado(obj.id)}
                className={`w-full flex items-center gap-[16px] p-[16px] rounded-[8px] border-2 transition-all ${
                  isActive ? "border-[#212121] bg-[#F5F5F5]" : "border-[#E0E0E0] bg-white"
                }`}
              >
                <div className="w-[44px] h-[44px] bg-[#E0E0E0] rounded-[8px] flex items-center justify-center shrink-0">
                  <Icon className="w-[24px] h-[24px] text-[#616161]" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[14px] font-medium text-[#212121]">{obj.label}</p>
                  <p className="text-[12px] text-[#9E9E9E] mt-[2px]">{obj.descripcion}</p>
                </div>
                <div className={`w-[24px] h-[24px] rounded-full border-2 flex items-center justify-center shrink-0 ${isActive ? "border-[#212121]" : "border-[#E0E0E0]"}`}>
                  {isActive && <div className="w-[10px] h-[10px] rounded-full bg-[#212121]" />}
                </div>
              </button>
            );
          })}
        </div>

        <button onClick={handleSave} className="w-full h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center gap-[8px]">
          <Check className="w-[20px] h-[20px]" />
          Guardar objetivo
        </button>
      </div>
      <SavedOverlay visible={saved} />
    </div>
  );
}
