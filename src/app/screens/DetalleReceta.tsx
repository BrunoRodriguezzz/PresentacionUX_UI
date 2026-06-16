import { useState } from "react";
import { ArrowLeft, Bookmark, Share2, Plus, Minus, DollarSign, Clock, ChefHat } from "lucide-react";
import { useNavigate, useParams, Link } from "react-router";
import { SwipeableRow } from "../components/SwipeableRow";
import { ReemplazarIngrediente } from "../components/ReemplazarIngrediente";

type Ingrediente = { nombre: string; cantidad: string; calorias: number; reemplazable: boolean };

export function DetalleReceta() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [porciones, setPorciones] = useState(4);
  const [vistaActiva, setVistaActiva] = useState<"ingredientes" | "preparacion" | "nutricional">("ingredientes");
  const [guardada, setGuardada] = useState(false);
  const [compartido, setCompartido] = useState(false);
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([
    { nombre: "Pechuga de pollo", cantidad: "500g", calorias: 165, reemplazable: true },
    { nombre: "Lechuga romana", cantidad: "1 unidad", calorias: 15, reemplazable: false },
    { nombre: "Pan tostado", cantidad: "4 rebanadas", calorias: 280, reemplazable: true },
    { nombre: "Queso parmesano", cantidad: "50g", calorias: 195, reemplazable: true },
  ]);
  const [reemplazando, setReemplazando] = useState<Ingrediente | null>(null);

  const pasos = [
    "Cortar la pechuga de pollo en tiras medianas y sazonar con sal y pimienta.",
    "Calentar una sartén con aceite de oliva a fuego medio-alto.",
    "Cocinar el pollo hasta que esté dorado por ambos lados (8–10 min).",
    "Lavar y picar la lechuga romana en trozos grandes.",
    "Preparar el aderezo César mezclando mayonesa, ajo, limón y anchoas.",
    "Tostar el pan y cortarlo en cubos pequeños.",
    "Mezclar todos los ingredientes en un bowl grande y servir.",
  ];

  const eliminarIngrediente = (nombre: string) => {
    setIngredientes((prev) => prev.filter((i) => i.nombre !== nombre));
  };

  const reemplazarIngrediente = (nombreOriginal: string, alternativa: string) => {
    setIngredientes((prev) =>
      prev.map((i) => (i.nombre === nombreOriginal ? { ...i, nombre: alternativa } : i))
    );
  };

  const handleCompartir = () => {
    setCompartido(true);
    setTimeout(() => setCompartido(false), 2000);
  };

  return (
    <div className="pb-[32px] bg-white">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center justify-between px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <div className="flex">
          {/* Compartir — funcional */}
          <button onClick={handleCompartir} className="w-[44px] h-[44px] flex items-center justify-center">
            <Share2 className="w-[24px] h-[24px] text-[#616161]" />
          </button>
          {/* Guardar — toggle */}
          <button onClick={() => setGuardada(!guardada)} className="w-[44px] h-[44px] flex items-center justify-center">
            <Bookmark className={`w-[24px] h-[24px] transition-all ${guardada ? "fill-[#212121] text-[#212121]" : "text-[#616161]"}`} />
          </button>
        </div>
      </div>

      {/* Toast compartir */}
      {compartido && (
        <div className="mx-[24px] mt-[8px] p-[12px] bg-[#212121] text-white rounded-[8px] text-[14px] text-center">
          ✓ Enlace copiado al portapapeles
        </div>
      )}

      {/* Imagen placeholder — ratio 1:2 (alto:largo) */}
      <div className="w-full bg-[#F5F5F5] flex flex-col items-center justify-center border-b border-[#E0E0E0]" style={{ height: "192px" }}>
        <ChefHat className="w-[48px] h-[48px] text-[#9E9E9E] mb-[8px]" />
        <span className="text-[12px] text-[#9E9E9E]">Ensalada César con Pollo</span>
      </div>

      <div className="px-[24px] pt-[24px]">
        <h1 className="text-[24px] font-bold text-[#212121] mb-[8px]">Ensalada César con Pollo</h1>
        <p className="text-[12px] text-[#9E9E9E] mb-[16px]">★ 4.5 · 234 valoraciones</p>

        <div className="flex items-center gap-[24px] mb-[16px]">
          <div className="flex items-center gap-[4px]">
            <Clock className="w-[16px] h-[16px] text-[#9E9E9E]" />
            <span className="text-[14px] text-[#616161]">25 min</span>
          </div>
          <div className="flex items-center gap-[4px]">
            <ChefHat className="w-[16px] h-[16px] text-[#9E9E9E]" />
            <span className="text-[14px] text-[#616161]">Fácil</span>
          </div>
          <div className="flex items-center gap-[4px]">
            <DollarSign className="w-[16px] h-[16px] text-[#9E9E9E]" />
            <span className="text-[14px] text-[#616161]">$12.50</span>
          </div>
        </div>

        {/* Porciones */}
        <div className="flex items-center justify-between p-[16px] bg-[#F5F5F5] rounded-[8px] border border-[#E0E0E0] mb-[24px]">
          <span className="text-[14px] text-[#212121]">Porciones</span>
          <div className="flex items-center gap-[16px]">
            <button onClick={() => setPorciones(Math.max(1, porciones - 1))} className="w-[40px] h-[40px] bg-white border border-[#E0E0E0] rounded-full flex items-center justify-center">
              <Minus className="w-[16px] h-[16px] text-[#616161]" />
            </button>
            <span className="text-[16px] font-semibold text-[#212121] w-[24px] text-center">{porciones}</span>
            <button onClick={() => setPorciones(porciones + 1)} className="w-[40px] h-[40px] bg-white border border-[#E0E0E0] rounded-full flex items-center justify-center">
              <Plus className="w-[16px] h-[16px] text-[#616161]" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex mb-[24px] border-b border-[#E0E0E0]">
          {(["ingredientes", "preparacion", "nutricional"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setVistaActiva(tab)}
              className={`flex-1 py-[12px] text-[14px] border-b-2 transition-all ${
                vistaActiva === tab ? "border-[#212121] text-[#212121] font-medium" : "border-transparent text-[#9E9E9E]"
              }`}
            >
              {tab === "ingredientes" ? "Ingredientes" : tab === "preparacion" ? "Preparación" : "Nutricional"}
            </button>
          ))}
        </div>

        {/* Ingredientes con swipe */}
        {vistaActiva === "ingredientes" && (
          <div className="mb-[24px]">
            <p className="text-[12px] text-[#9E9E9E] mb-[12px]">
              ← Desliza para reemplazar · → Desliza para eliminar
            </p>
            <div className="space-y-[8px]">
              {ingredientes.map((ing) => (
                <SwipeableRow
                  key={ing.nombre}
                  leftAction={ing.reemplazable}
                  onDelete={() => eliminarIngrediente(ing.nombre)}
                  onSwipeLeft={() => setReemplazando(ing)}
                >
                  <div className="flex items-center justify-between p-[16px] bg-[#F5F5F5]">
                    <div className="flex-1">
                      <p className="text-[14px] text-[#212121]">{ing.nombre}</p>
                      <p className="text-[12px] text-[#9E9E9E]">{ing.cantidad} · {ing.calorias} kcal</p>
                    </div>
                    {ing.reemplazable && (
                      <span className="text-[11px] text-[#9E9E9E] border border-[#E0E0E0] rounded-full px-[8px] py-[2px]">
                        reemplazable
                      </span>
                    )}
                  </div>
                </SwipeableRow>
              ))}
            </div>
          </div>
        )}

        {/* Preparación */}
        {vistaActiva === "preparacion" && (
          <div className="space-y-[16px] mb-[24px]">
            {pasos.map((paso, idx) => (
              <div key={idx} className="flex gap-[16px]">
                <div className="w-[32px] h-[32px] bg-[#212121] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[14px]">
                  {idx + 1}
                </div>
                <p className="text-[14px] text-[#616161] flex-1 pt-[4px] leading-relaxed">{paso}</p>
              </div>
            ))}
          </div>
        )}

        {/* Nutricional */}
        {vistaActiva === "nutricional" && (
          <div className="mb-[24px]">
            <div className="p-[16px] bg-[#F5F5F5] rounded-[8px] border border-[#E0E0E0]">
              <h3 className="text-[17px] font-medium text-[#212121] mb-[16px]">Por porción</h3>
              <div className="grid grid-cols-2 gap-[16px]">
                {[
                  { label: "Calorías", valor: "450 kcal" },
                  { label: "Proteínas", valor: "35g" },
                  { label: "Carbohidratos", valor: "28g" },
                  { label: "Grasas", valor: "18g" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-[12px] text-[#9E9E9E] mb-[4px]">{item.label}</p>
                    <p className="text-[20px] font-bold text-[#212121]">{item.valor}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <Link
          to={`/recetas/${id}/anadir-planificacion`}
          className="block w-full h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center font-medium"
        >
          Añadir a Planificación
        </Link>
      </div>

      <ReemplazarIngrediente
        isOpen={!!reemplazando}
        ingrediente={reemplazando}
        onClose={() => setReemplazando(null)}
        onConfirmar={(alt) => {
          if (reemplazando) reemplazarIngrediente(reemplazando.nombre, alt);
          setReemplazando(null);
        }}
      />
    </div>
  );
}
