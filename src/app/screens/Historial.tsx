import { ArrowLeft, Clock, Star } from "lucide-react";
import { useNavigate, Link } from "react-router";

export function Historial() {
  const navigate = useNavigate();

  const historialCompleto = [
    { id: 1, titulo: "Ensalada César con Pollo", fecha: "3 Jun 2026", rating: 5, tiempo: "25 min", calorias: "450 kcal" },
    { id: 5, titulo: "Pasta Carbonara", fecha: "29 May 2026", rating: 4, tiempo: "30 min", calorias: "580 kcal" },
    { id: 7, titulo: "Salmón al Horno con Limón", fecha: "27 May 2026", rating: 5, tiempo: "35 min", calorias: "420 kcal" },
    { id: 3, titulo: "Pollo al Curry", fecha: "24 May 2026", rating: 4, tiempo: "40 min", calorias: "450 kcal" },
    { id: 9, titulo: "Lasaña de Verduras", fecha: "20 May 2026", rating: 5, tiempo: "60 min", calorias: "480 kcal" },
    { id: 11, titulo: "Hamburguesa Casera", fecha: "18 May 2026", rating: 4, tiempo: "30 min", calorias: "620 kcal" },
    { id: 6, titulo: "Pasta Integral con Verduras", fecha: "15 May 2026", rating: 5, tiempo: "30 min", calorias: "520 kcal" },
  ];

  const totalRecetas = historialCompleto.length;
  const promedioRating = (historialCompleto.reduce((acc, r) => acc + r.rating, 0) / totalRecetas).toFixed(1);

  return (
    <div className="pb-[32px] min-h-full bg-[#FFFFFF]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]"
        >
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Historial de Recetas</span>
      </div>

      {/* Stats */}
      <div className="px-[16px] pt-[16px] pb-[16px] bg-white border-b border-[#E0E0E0]">
        <div className="grid grid-cols-2 gap-[16px]">
          <div className="bg-[#F5F5F5] rounded-[8px] p-[16px]">
            <p className="text-[12px] text-[#9E9E9E] mb-[4px]">Total cocinadas</p>
            <p className="text-[24px] font-bold text-[#212121]">{totalRecetas}</p>
          </div>
          <div className="bg-[#F5F5F5] rounded-[8px] p-[16px]">
            <p className="text-[12px] text-[#9E9E9E] mb-[4px]">Rating promedio</p>
            <div className="flex items-center gap-[8px]">
              <p className="text-[24px] font-bold text-[#212121]">{promedioRating}</p>
              <Star className="w-[18px] h-[18px] fill-[#616161] text-[#616161]" />
            </div>
          </div>
        </div>
      </div>

      {/* Lista - Card horizontal: 88px, thumbnail 64x64 */}
      <div className="px-[16px] pt-[16px]">
        <div className="space-y-[8px]">
          {historialCompleto.map((receta) => (
            <Link
              key={receta.id}
              to={`/recetas/${receta.id}`}
              className="flex items-center gap-[16px] h-[88px] bg-white rounded-[8px] border border-[#E0E0E0] px-[16px]"
            >
              {/* Thumbnail - 64x64 */}
              <div className="w-[64px] h-[64px] bg-[#F5F5F5] rounded-[8px] flex items-center justify-center flex-shrink-0">
                <span className="text-[24px]">🍽️</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-[14px] font-medium text-[#212121] mb-[4px] truncate">{receta.titulo}</h3>
                <div className="flex gap-[2px] mb-[4px]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-[12px] h-[12px] ${i < receta.rating ? "fill-[#616161] text-[#616161]" : "text-[#E0E0E0]"}`} />
                  ))}
                </div>
                <div className="flex items-center gap-[8px] text-[12px] text-[#9E9E9E]">
                  <Clock className="w-[12px] h-[12px]" />
                  <span>{receta.fecha}</span>
                  <span>·</span>
                  <span>{receta.tiempo}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
