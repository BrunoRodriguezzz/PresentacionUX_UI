import { useState } from "react";
import { Camera, Mic, Plus, Barcode, Check } from "lucide-react";
import { SwipeableRow } from "../components/SwipeableRow";

type IngredienteItem = { id: number; nombre: string; cantidad: string; categoria: string; expira: string };

export function Ingredientes() {
  const [metodoIngreso, setMetodoIngreso] = useState<"manual" | "voz" | "foto" | "codigo">("manual");
  const [misIngredientes, setMisIngredientes] = useState<IngredienteItem[]>([
    { id: 1, nombre: "Pechuga de pollo", cantidad: "500g", categoria: "Proteína", expira: "3 días" },
    { id: 2, nombre: "Lechuga", cantidad: "1 unidad", categoria: "Verdura", expira: "5 días" },
    { id: 3, nombre: "Tomate", cantidad: "4 unidades", categoria: "Verdura", expira: "4 días" },
    { id: 4, nombre: "Queso parmesano", cantidad: "200g", categoria: "Lácteo", expira: "10 días" },
    { id: 5, nombre: "Pasta integral", cantidad: "500g", categoria: "Carbohidrato", expira: "30 días" },
  ]);

  // Form state (manual)
  const [nombreForm, setNombreForm] = useState("");
  const [cantidadForm, setCantidadForm] = useState("");
  const [categoriaForm, setCategoriaForm] = useState("Proteína");
  const [agregado, setAgregado] = useState(false);

  // Camera mock state
  const [escaneando, setEscaneando] = useState(false);

  const eliminar = (id: number) => {
    setMisIngredientes((prev) => prev.filter((i) => i.id !== id));
  };

  const handleAgregar = () => {
    if (!nombreForm.trim()) return;
    setMisIngredientes((prev) => [
      ...prev,
      { id: Date.now(), nombre: nombreForm.trim(), cantidad: cantidadForm || "—", categoria: categoriaForm, expira: "—" },
    ]);
    setNombreForm("");
    setCantidadForm("");
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1500);
  };

  const handleEscanear = () => {
    setEscaneando(true);
    // Simula scan y agrega un ingrediente mockeado
    setTimeout(() => {
      setMisIngredientes((prev) => [
        ...prev,
        { id: Date.now(), nombre: "Leche entera", cantidad: "1L", categoria: "Lácteo", expira: "7 días" },
      ]);
      setEscaneando(false);
    }, 2000);
  };

  return (
    <div className="pb-[32px] bg-white min-h-full">
      {/* Header */}
      <div className="px-[24px] pt-[16px] pb-[16px] border-b border-[#E0E0E0] bg-white">
        <h1 className="text-[28px] font-bold text-[#212121] mb-[16px]">Mis Ingredientes</h1>

        <div className="grid grid-cols-4 gap-[8px]">
          {[
            { id: "manual" as const, label: "Manual", Icon: Plus },
            { id: "voz" as const, label: "Voz", Icon: Mic },
            { id: "foto" as const, label: "Ticket", Icon: Camera },
            { id: "codigo" as const, label: "Código", Icon: Barcode },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => { setMetodoIngreso(id); setEscaneando(false); }}
              className={`h-[72px] rounded-[8px] flex flex-col items-center justify-center gap-[4px] border-2 transition-all ${
                metodoIngreso === id ? "border-[#212121] bg-[#212121] text-white" : "border-[#E0E0E0] bg-[#F5F5F5] text-[#616161]"
              }`}
            >
              <Icon className="w-[24px] h-[24px]" />
              <span className="text-[10px]">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-[24px] pt-[24px]">
        {/* Manual */}
        {metodoIngreso === "manual" && (
          <div className="mb-[24px] space-y-[16px]">
            {agregado && (
              <div className="flex items-center gap-[8px] p-[12px] bg-[#212121] text-white rounded-[8px]">
                <Check className="w-[16px] h-[16px]" />
                <span className="text-[14px]">Ingrediente agregado</span>
              </div>
            )}
            <div>
              <label className="block text-[14px] text-[#616161] mb-[8px]">Nombre del ingrediente</label>
              <input
                type="text"
                value={nombreForm}
                onChange={(e) => setNombreForm(e.target.value)}
                placeholder="Ej: Tomate"
                className="w-full h-[56px] px-[16px] bg-[#F5F5F5] rounded-[8px] text-[16px] text-[#212121] placeholder:text-[#9E9E9E]"
              />
            </div>
            <div className="grid grid-cols-2 gap-[16px]">
              <div>
                <label className="block text-[14px] text-[#616161] mb-[8px]">Cantidad</label>
                <input
                  type="text"
                  value={cantidadForm}
                  onChange={(e) => setCantidadForm(e.target.value)}
                  placeholder="Ej: 500g"
                  className="w-full h-[56px] px-[16px] bg-[#F5F5F5] rounded-[8px] text-[16px] text-[#212121] placeholder:text-[#9E9E9E]"
                />
              </div>
              <div>
                <label className="block text-[14px] text-[#616161] mb-[8px]">Categoría</label>
                <select
                  value={categoriaForm}
                  onChange={(e) => setCategoriaForm(e.target.value)}
                  className="w-full h-[56px] px-[16px] bg-[#F5F5F5] rounded-[8px] text-[16px] text-[#212121]"
                >
                  <option>Proteína</option>
                  <option>Verdura</option>
                  <option>Lácteo</option>
                  <option>Carbohidrato</option>
                  <option>Varios</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleAgregar}
              disabled={!nombreForm.trim()}
              className={`w-full h-[56px] rounded-[8px] text-[16px] transition-all ${
                nombreForm.trim() ? "bg-[#212121] text-white" : "bg-[#F5F5F5] text-[#9E9E9E] cursor-not-allowed"
              }`}
            >
              Agregar Ingrediente
            </button>
          </div>
        )}

        {/* Voz */}
        {metodoIngreso === "voz" && (
          <div className="mb-[24px]">
            <div className="h-[200px] flex flex-col items-center justify-center bg-[#F5F5F5] rounded-[8px]">
              <div className="w-[80px] h-[80px] bg-[#212121] rounded-full flex items-center justify-center mb-[16px]">
                <Mic className="w-[40px] h-[40px] text-white" />
              </div>
              <p className="text-[14px] text-[#616161]">Presiona para hablar</p>
              <p className="text-[12px] text-[#9E9E9E] mt-[8px]">Di: "Agrega 500g de pollo"</p>
            </div>
          </div>
        )}

        {/* Foto */}
        {metodoIngreso === "foto" && (
          <div className="mb-[24px]">
            <div className="h-[200px] flex flex-col items-center justify-center bg-[#F5F5F5] rounded-[8px]">
              <Camera className="w-[48px] h-[48px] text-[#9E9E9E] mb-[16px]" />
              <p className="text-[14px] text-[#616161]">Toma foto del ticket de compra</p>
              <button
                onClick={handleEscanear}
                className="mt-[16px] h-[56px] px-[24px] bg-[#212121] text-white rounded-[8px] text-[16px]"
              >
                {escaneando ? "Procesando..." : "Abrir Cámara"}
              </button>
            </div>
          </div>
        )}

        {/* Código de barras */}
        {metodoIngreso === "codigo" && (
          <div className="mb-[24px]">
            <div className="h-[200px] flex flex-col items-center justify-center bg-[#F5F5F5] rounded-[8px]">
              <Barcode className="w-[48px] h-[48px] text-[#9E9E9E] mb-[16px]" />
              <p className="text-[14px] text-[#616161]">Escanea el código de barras</p>
              <button
                onClick={handleEscanear}
                className="mt-[16px] h-[56px] px-[24px] bg-[#212121] text-white rounded-[8px] text-[16px]"
              >
                {escaneando ? "Escaneando..." : "Abrir Cámara"}
              </button>
            </div>
            {escaneando && (
              <div className="mt-[12px] p-[12px] bg-[#F5F5F5] border border-[#E0E0E0] rounded-[8px] text-center">
                <p className="text-[14px] text-[#616161]">Detectando producto...</p>
              </div>
            )}
          </div>
        )}

        {/* Lista con swipe */}
        <div>
          <div className="flex items-center justify-between mb-[8px]">
            <h2 className="text-[20px] font-semibold text-[#212121]">En tu cocina</h2>
            <span className="text-[14px] text-[#9E9E9E]">{misIngredientes.length} items</span>
          </div>
          <p className="text-[12px] text-[#9E9E9E] mb-[12px]">Desliza → para eliminar</p>
          <div className="space-y-[8px]">
            {misIngredientes.map((ing) => (
              <SwipeableRow key={ing.id} onDelete={() => eliminar(ing.id)}>
                <div className="flex items-center gap-[16px] p-[16px] bg-[#F5F5F5]">
                  <div className="flex-1">
                    <p className="text-[14px] text-[#212121]">{ing.nombre}</p>
                    <p className="text-[12px] text-[#9E9E9E]">
                      {ing.cantidad} · {ing.categoria} · Vence en {ing.expira}
                    </p>
                  </div>
                </div>
              </SwipeableRow>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
