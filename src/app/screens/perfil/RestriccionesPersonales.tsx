import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useNavigate } from "react-router";
import { SavedOverlay } from "../../components/SavedOverlay";

const categorias = [
  {
    titulo: "Dietas",
    items: [
      { id: "vegetariano", label: "Vegetariano" },
      { id: "vegano", label: "Vegano" },
      { id: "keto", label: "Keto" },
      { id: "paleo", label: "Paleo" },
      { id: "mediterranea", label: "Mediterránea" },
    ],
  },
  {
    titulo: "Alergias e intolerancias",
    items: [
      { id: "sin-gluten", label: "Sin gluten" },
      { id: "sin-lactosa", label: "Sin lactosa" },
      { id: "sin-mariscos", label: "Sin mariscos" },
      { id: "sin-frutos-secos", label: "Sin frutos secos" },
      { id: "sin-huevo", label: "Sin huevo" },
      { id: "sin-soja", label: "Sin soja" },
    ],
  },
  {
    titulo: "Preferencias religiosas",
    items: [
      { id: "halal", label: "Halal" },
      { id: "kosher", label: "Kosher" },
    ],
  },
  {
    titulo: "Salud",
    items: [
      { id: "bajo-sodio", label: "Bajo en sodio" },
      { id: "bajo-azucar", label: "Bajo en azúcar" },
      { id: "bajo-colesterol", label: "Bajo en colesterol" },
    ],
  },
];

export function RestriccionesPersonales() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [seleccionadas, setSeleccionadas] = useState<string[]>(["sin-lactosa"]);
  const handleSave = () => { setSaved(true); setTimeout(() => navigate(-1), 1500); };

  const toggle = (id: string) => {
    setSeleccionadas((prev) => prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]);
  };

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Restricciones personales</span>
      </div>

      <div className="px-[16px] pt-[24px]">
        {seleccionadas.length > 0 && (
          <div className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-[8px] p-[14px] mb-[24px]">
            <p className="text-[14px] text-[#616161]">
              Las recetas se filtrarán según tus restricciones activas ({seleccionadas.length}).
            </p>
          </div>
        )}

        <div className="space-y-[24px] mb-[32px]">
          {categorias.map((cat) => (
            <div key={cat.titulo}>
              <h2 className="text-[12px] font-semibold text-[#9E9E9E] uppercase tracking-wide mb-[12px]">
                {cat.titulo}
              </h2>
              <div className="flex flex-wrap gap-[8px]">
                {cat.items.map((item) => {
                  const isActive = seleccionadas.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggle(item.id)}
                      className={`h-[40px] px-[16px] rounded-full border-2 text-[14px] transition-all ${
                        isActive
                          ? "border-[#212121] bg-[#212121] text-white"
                          : "border-[#E0E0E0] bg-white text-[#616161]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <button onClick={handleSave} className="w-full h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center gap-[8px]">
          <Check className="w-[20px] h-[20px]" />
          Guardar restricciones
        </button>
      </div>
      <SavedOverlay visible={saved} />
    </div>
  );
}
