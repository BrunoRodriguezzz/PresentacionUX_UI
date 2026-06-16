import { Bookmark, Clock, ChefHat, DollarSign } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

interface RecipeCardProps {
  id: number;
  titulo: string;
  tiempo: string;
  dificultad: string;
  rating: number;
  guardada: boolean;
  calorias?: string;
  precio?: string;
  onToggleGuardada?: (id: number) => void;
}

export function RecipeCard({
  id,
  titulo,
  tiempo,
  dificultad,
  rating,
  guardada,
  calorias,
  precio,
  onToggleGuardada,
}: RecipeCardProps) {
  const [isSaved, setIsSaved] = useState(guardada);

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    onToggleGuardada?.(id);
  };

  return (
    <Link to={`/recetas/${id}`} className="block">
      <div className="bg-white rounded-[8px] overflow-hidden border border-[#E0E0E0]">
        {/* Imagen — ratio 1:2 (alto:largo): card ~382px ancho → 192px alto */}
        <div className="relative w-full h-[192px] bg-[#F5F5F5] flex items-center justify-center">
          <ChefHat className="w-[48px] h-[48px] text-[#9E9E9E]" />

          {/* Botón guardar */}
          <button
            onClick={handleToggleSave}
            className="absolute top-[12px] right-[12px] w-[44px] h-[44px] bg-white rounded-full flex items-center justify-center border border-[#E0E0E0]"
          >
            <Bookmark
              className={`w-[20px] h-[20px] ${isSaved ? "fill-[#212121] text-[#212121]" : "text-[#616161]"}`}
            />
          </button>

          {/* Badge dificultad */}
          <div className="absolute bottom-[12px] left-[12px]">
            <span className="px-[12px] py-[4px] rounded-full text-[12px] bg-white border border-[#E0E0E0] text-[#616161]">
              {dificultad}
            </span>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-[16px]">
          {/* Título - H2: 20px SemiBold */}
          <h3 className="text-[20px] font-semibold mb-[8px] line-clamp-2 leading-tight text-[#212121]">
            {titulo}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-[4px] mb-[12px]">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-[14px] ${i < Math.floor(rating) ? "text-[#212121]" : "text-[#E0E0E0]"}`}>
                ★
              </span>
            ))}
            <span className="text-[12px] text-[#616161] ml-[4px]">{rating.toFixed(1)}</span>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-[8px] mb-[16px]">
            <div className="flex items-center gap-[4px]">
              <Clock className="w-[16px] h-[16px] text-[#9E9E9E]" />
              <span className="text-[14px] text-[#616161]">{tiempo}</span>
            </div>
            {calorias && (
              <div className="flex items-center gap-[4px]">
                <span className="text-[14px] text-[#9E9E9E]">kcal</span>
                <span className="text-[14px] text-[#616161]">{calorias}</span>
              </div>
            )}
            {precio && (
              <div className="flex items-center gap-[4px]">
                <DollarSign className="w-[16px] h-[16px] text-[#9E9E9E]" />
                <span className="text-[14px] text-[#616161]">{precio}</span>
              </div>
            )}
          </div>

          {/* CTA — h40 per spec, el Link padre maneja la navegación */}
          <div className="w-full h-[40px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center">
            Ver Receta
          </div>
        </div>
      </div>
    </Link>
  );
}
