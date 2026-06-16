import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useNavigate } from "react-router";
import { SavedOverlay } from "../../components/SavedOverlay";

const niveles = [
  { id: "sedentario", label: "Sedentario", descripcion: "Sin actividad física regular", calorias: "+0%" },
  { id: "ligero", label: "Ligero", descripcion: "1–2 días de ejercicio por semana", calorias: "+15%" },
  { id: "moderado", label: "Moderado", descripcion: "3–4 días de ejercicio por semana", calorias: "+25%" },
  { id: "activo", label: "Activo", descripcion: "5–6 días de ejercicio intenso", calorias: "+40%" },
  { id: "muy-activo", label: "Muy activo", descripcion: "Entrenamiento diario o trabajo físico", calorias: "+55%" },
];

const deportes = ["Running", "Natación", "Ciclismo", "Yoga", "Pilates", "Fútbol", "Gym", "CrossFit"];

export function ActividadDeportiva() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [nivelSeleccionado, setNivelSeleccionado] = useState("moderado");
  const [deportesSeleccionados, setDeportesSeleccionados] = useState<string[]>(["Running"]);
  const handleSave = () => { setSaved(true); setTimeout(() => navigate(-1), 1500); };

  const toggleDeporte = (d: string) => {
    setDeportesSeleccionados((prev) => prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]);
  };

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Actividad deportiva</span>
      </div>

      <div className="px-[16px] pt-[24px]">
        {/* Nivel */}
        <h2 className="text-[17px] font-medium text-[#212121] mb-[16px]">Nivel de actividad</h2>
        <div className="space-y-[8px] mb-[32px]">
          {niveles.map((nivel) => {
            const isActive = nivelSeleccionado === nivel.id;
            return (
              <button
                key={nivel.id}
                onClick={() => setNivelSeleccionado(nivel.id)}
                className={`w-full flex items-center gap-[16px] p-[14px] rounded-[8px] border-2 transition-all ${
                  isActive ? "border-[#212121] bg-[#F5F5F5]" : "border-[#E0E0E0] bg-white"
                }`}
              >
                <div className="w-[40px] h-[40px] bg-[#E0E0E0] rounded-[8px] flex items-center justify-center shrink-0">
                  <span className="text-[20px]">{["🪑","🚶","🚴","🏋️","🏃"][niveles.indexOf(nivel)]}</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[14px] font-medium text-[#212121]">{nivel.label}</p>
                  <p className="text-[12px] text-[#9E9E9E]">{nivel.descripcion}</p>
                </div>
                <span className={`text-[12px] font-medium ${isActive ? "text-[#212121]" : "text-[#9E9E9E]"}`}>
                  {nivel.calorias}
                </span>
              </button>
            );
          })}
        </div>

        {/* Deportes */}
        <h2 className="text-[17px] font-medium text-[#212121] mb-[16px]">Deportes que practicas</h2>
        <div className="flex flex-wrap gap-[8px] mb-[32px]">
          {deportes.map((d) => {
            const isActive = deportesSeleccionados.includes(d);
            return (
              <button
                key={d}
                onClick={() => toggleDeporte(d)}
                className={`h-[40px] px-[16px] rounded-full border-2 text-[14px] transition-all ${
                  isActive ? "border-[#212121] bg-[#212121] text-white" : "border-[#E0E0E0] bg-white text-[#616161]"
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>

        <button onClick={handleSave} className="w-full h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center gap-[8px]">
          <Check className="w-[20px] h-[20px]" />
          Guardar actividad
        </button>
      </div>
      <SavedOverlay visible={saved} />
    </div>
  );
}
