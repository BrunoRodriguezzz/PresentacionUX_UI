import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useNavigate } from "react-router";
import { SavedOverlay } from "../../components/SavedOverlay";

export function PesoAltura() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [peso, setPeso] = useState("68");
  const [altura, setAltura] = useState("165");

  const handleSave = () => { setSaved(true); setTimeout(() => navigate(-1), 1500); };

  const pesoNum = parseFloat(peso) || 0;
  const alturaM = (parseFloat(altura) || 0) / 100;
  const imc = alturaM > 0 ? (pesoNum / (alturaM * alturaM)).toFixed(1) : "--";

  const getImcLabel = () => {
    const val = parseFloat(imc as string);
    if (isNaN(val)) return "--";
    if (val < 18.5) return "Bajo peso";
    if (val < 25) return "Normal";
    if (val < 30) return "Sobrepeso";
    return "Obesidad";
  };

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Peso y Altura</span>
      </div>

      <div className="px-[16px] pt-[32px]">
        {/* Inputs */}
        <div className="space-y-[24px] mb-[32px]">
          <div>
            <label className="block text-[14px] text-[#616161] mb-[8px]">Peso actual</label>
            <div className="flex items-center gap-[8px]">
              <input
                type="number"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
                className="flex-1 h-[56px] px-[16px] bg-[#F5F5F5] rounded-[8px] text-[20px] font-semibold text-center text-[#212121]"
              />
              <span className="text-[16px] text-[#9E9E9E] w-[32px]">kg</span>
            </div>
          </div>

          <div>
            <label className="block text-[14px] text-[#616161] mb-[8px]">Altura</label>
            <div className="flex items-center gap-[8px]">
              <input
                type="number"
                value={altura}
                onChange={(e) => setAltura(e.target.value)}
                className="flex-1 h-[56px] px-[16px] bg-[#F5F5F5] rounded-[8px] text-[20px] font-semibold text-center text-[#212121]"
              />
              <span className="text-[16px] text-[#9E9E9E] w-[32px]">cm</span>
            </div>
          </div>
        </div>

        {/* IMC Card */}
        <div className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-[8px] p-[24px] mb-[32px]">
          <p className="text-[12px] text-[#9E9E9E] mb-[8px]">Tu IMC estimado</p>
          <div className="flex items-end gap-[8px]">
            <span className="text-[40px] font-bold text-[#212121]">{imc}</span>
            <span className="text-[16px] text-[#616161] mb-[6px]">{getImcLabel()}</span>
          </div>
          {/* Barra IMC */}
          <div className="mt-[16px] h-[8px] rounded-full overflow-hidden flex gap-[2px]">
            <div className="flex-1 bg-[#E0E0E0]" />
            <div className="flex-1 bg-[#9E9E9E]" />
            <div className="flex-1 bg-[#616161]" />
            <div className="flex-1 bg-[#212121]" />
          </div>
          <div className="flex justify-between mt-[4px]">
            <span className="text-[10px] text-[#9E9E9E]">18.5</span>
            <span className="text-[10px] text-[#9E9E9E]">25</span>
            <span className="text-[10px] text-[#9E9E9E]">30</span>
          </div>
        </div>

        {/* CTA */}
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
