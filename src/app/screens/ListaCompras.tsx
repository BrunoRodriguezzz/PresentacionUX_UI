import { useState } from "react";
import { ArrowLeft, Share2, Check } from "lucide-react";
import { useNavigate } from "react-router";

type ItemCompra = { id: number; nombre: string; cantidad: string; categoria: string; comprado: boolean };

const itemsIniciales: ItemCompra[] = [
  { id: 1, nombre: "Pechuga de pollo", cantidad: "800g", categoria: "Proteínas", comprado: false },
  { id: 2, nombre: "Salmón", cantidad: "400g", categoria: "Proteínas", comprado: true },
  { id: 3, nombre: "Lechuga romana", cantidad: "2 unidades", categoria: "Verduras", comprado: false },
  { id: 4, nombre: "Tomate cherry", cantidad: "300g", categoria: "Verduras", comprado: false },
  { id: 5, nombre: "Espinaca", cantidad: "150g", categoria: "Verduras", comprado: true },
  { id: 6, nombre: "Pasta integral", cantidad: "500g", categoria: "Carbohidratos", comprado: false },
  { id: 7, nombre: "Arroz integral", cantidad: "400g", categoria: "Carbohidratos", comprado: false },
  { id: 8, nombre: "Queso parmesano", cantidad: "100g", categoria: "Lácteos", comprado: false },
  { id: 9, nombre: "Yogur natural", cantidad: "4 unidades", categoria: "Lácteos", comprado: true },
  { id: 10, nombre: "Aceite de oliva", cantidad: "1 botella", categoria: "Varios", comprado: false },
  { id: 11, nombre: "Ajo", cantidad: "1 cabeza", categoria: "Varios", comprado: false },
  { id: 12, nombre: "Limón", cantidad: "4 unidades", categoria: "Varios", comprado: false },
];

export function ListaCompras() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemCompra[]>(itemsIniciales);
  const [compartido, setCompartido] = useState(false);

  const toggleItem = (id: number) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, comprado: !i.comprado } : i)));
  };

  const totalComprados = items.filter((i) => i.comprado).length;
  const total = items.length;

  // Agrupar por categoría
  const categorias = [...new Set(items.map((i) => i.categoria))];

  const handleCompartir = () => {
    setCompartido(true);
    setTimeout(() => setCompartido(false), 2000);
  };

  return (
    <div className="pb-[32px] min-h-full bg-[#F5F5F5]">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center justify-between px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121]">Lista de Compras</span>
        <button onClick={handleCompartir} className="w-[44px] h-[44px] flex items-center justify-center">
          <Share2 className="w-[24px] h-[24px] text-[#616161]" />
        </button>
      </div>

      {/* Toast compartir */}
      {compartido && (
        <div className="mx-[24px] mt-[16px] p-[16px] bg-[#212121] text-white rounded-[8px] text-[14px] text-center">
          ✓ Lista copiada al portapapeles
        </div>
      )}

      {/* Progreso */}
      <div className="px-[24px] pt-[16px] pb-[16px] bg-white border-b border-[#E0E0E0]">
        <div className="flex items-center justify-between mb-[8px]">
          <p className="text-[14px] text-[#616161]">Semana 3–9 Jun</p>
          <p className="text-[14px] font-semibold text-[#212121]">{totalComprados}/{total}</p>
        </div>
        <div className="h-[8px] bg-[#E0E0E0] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#212121] rounded-full transition-all"
            style={{ width: `${(totalComprados / total) * 100}%` }}
          />
        </div>
        <p className="text-[12px] text-[#9E9E9E] mt-[8px]">
          {total - totalComprados} productos por comprar
        </p>
      </div>

      {/* Lista agrupada por categoría */}
      <div className="px-[24px] pt-[24px]">
        <div className="space-y-[24px]">
          {categorias.map((cat) => {
            const catItems = items.filter((i) => i.categoria === cat);
            return (
              <div key={cat}>
                <p className="text-[12px] font-semibold text-[#9E9E9E] uppercase tracking-wide mb-[8px]">
                  {cat}
                </p>
                <div className="space-y-[8px]">
                  {catItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className={`w-full flex items-center gap-[16px] p-[16px] rounded-[8px] border border-[#E0E0E0] text-left transition-all ${
                        item.comprado ? "bg-[#F5F5F5]" : "bg-white"
                      }`}
                    >
                      {/* Checkbox */}
                      <div className={`w-[24px] h-[24px] rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        item.comprado ? "border-[#212121] bg-[#212121]" : "border-[#E0E0E0]"
                      }`}>
                        {item.comprado && <Check className="w-[14px] h-[14px] text-white" />}
                      </div>
                      <div className="flex-1">
                        <p className={`text-[14px] transition-all ${item.comprado ? "line-through text-[#9E9E9E]" : "text-[#212121]"}`}>
                          {item.nombre}
                        </p>
                        <p className="text-[12px] text-[#9E9E9E]">{item.cantidad}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
