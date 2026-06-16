import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "react-router";
import { AgregarRecetaSheet } from "../components/AgregarRecetaSheet";

type TipoComida = "desayuno" | "almuerzo" | "merienda" | "cena";
type PlanReceta = { nombre: string; tipo: string; id: number };
type Dia = { dia: string; fecha: number; nombreDia: string; recetas: PlanReceta[] };

const baseDias: Dia[] = [
  { dia: "Lun", fecha: 3, nombreDia: "Lunes 3 Jun", recetas: [{ id: 1, nombre: "Ensalada César", tipo: "Almuerzo" }] },
  { dia: "Mar", fecha: 4, nombreDia: "Martes 4 Jun", recetas: [{ id: 6, nombre: "Pasta Carbonara", tipo: "Cena" }] },
  { dia: "Mié", fecha: 5, nombreDia: "Miércoles 5 Jun", recetas: [] },
  { dia: "Jue", fecha: 6, nombreDia: "Jueves 6 Jun", recetas: [{ id: 7, nombre: "Salmón al Horno", tipo: "Cena" }] },
  { dia: "Vie", fecha: 7, nombreDia: "Viernes 7 Jun", recetas: [] },
  { dia: "Sáb", fecha: 8, nombreDia: "Sábado 8 Jun", recetas: [{ id: 2, nombre: "Tacos de Pescado", tipo: "Almuerzo" }] },
  { dia: "Dom", fecha: 9, nombreDia: "Domingo 9 Jun", recetas: [{ id: 3, nombre: "Pollo al Curry", tipo: "Cena" }] },
];

export function Planificacion() {
  const [dias, setDias] = useState<Dia[]>(baseDias);
  const [semanaOffset, setSemanaOffset] = useState(0);
  const [diaActivo, setDiaActivo] = useState<Dia | null>(null);

  const totalRecetas = dias.reduce((acc, d) => acc + d.recetas.length, 0);

  const semanaLabel = semanaOffset === 0
    ? "3 – 9 Jun 2026"
    : semanaOffset === 1
    ? "10 – 16 Jun 2026"
    : semanaOffset === -1
    ? "27 May – 2 Jun 2026"
    : `Semana ${semanaOffset > 0 ? "+" : ""}${semanaOffset}`;

  const handleAgregar = (nombreDia: string, receta: { id: number; nombre: string }, tipo: TipoComida) => {
    setDias((prev) =>
      prev.map((d) =>
        d.nombreDia === nombreDia
          ? { ...d, recetas: [...d.recetas, { id: receta.id, nombre: receta.nombre, tipo: tipo.charAt(0).toUpperCase() + tipo.slice(1) }] }
          : d
      )
    );
  };

  return (
    <div className="pb-[32px] bg-white min-h-full">
      {/* Header */}
      <div className="px-[24px] pt-[16px] pb-[16px] border-b border-[#E0E0E0] bg-white">
        <h1 className="text-[28px] font-bold text-[#212121] mb-[16px]">Planificación</h1>

        {/* Selector semana — botones funcionales */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSemanaOffset((o) => o - 1)}
            className="w-[44px] h-[44px] flex items-center justify-center bg-[#F5F5F5] rounded-[8px]"
          >
            <ChevronLeft className="w-[24px] h-[24px] text-[#616161]" />
          </button>
          <span className="text-[16px] text-[#212121]">{semanaLabel}</span>
          <button
            onClick={() => setSemanaOffset((o) => o + 1)}
            className="w-[44px] h-[44px] flex items-center justify-center bg-[#F5F5F5] rounded-[8px]"
          >
            <ChevronRight className="w-[24px] h-[24px] text-[#616161]" />
          </button>
        </div>
      </div>

      {/* Resumen semanal */}
      <div className="px-[24px] pt-[16px] pb-[16px] bg-white border-b border-[#E0E0E0]">
        <div className="grid grid-cols-3 gap-[8px]">
          <div className="p-[16px] bg-[#F5F5F5] rounded-[8px] text-center">
            <p className="text-[10px] text-[#9E9E9E] mb-[4px]">Recetas</p>
            <p className="text-[24px] font-bold text-[#212121]">{totalRecetas}</p>
          </div>
          <div className="p-[16px] bg-[#F5F5F5] rounded-[8px] text-center">
            <p className="text-[10px] text-[#9E9E9E] mb-[4px]">Cal/día</p>
            <p className="text-[24px] font-bold text-[#212121]">1850</p>
          </div>
          <div className="p-[16px] bg-[#F5F5F5] rounded-[8px] text-center">
            <p className="text-[10px] text-[#9E9E9E] mb-[4px]">Compras</p>
            <p className="text-[24px] font-bold text-[#212121]">12</p>
          </div>
        </div>
      </div>

      {/* Calendario semanal */}
      <div className="px-[24px] pt-[16px]">
        <div className="space-y-[8px]">
          {dias.map((dia) => (
            <div key={dia.nombreDia} className="border border-[#E0E0E0] rounded-[8px] overflow-hidden">
              <div className="flex items-center justify-between px-[16px] py-[12px] bg-[#F5F5F5]">
                <div>
                  <p className="text-[12px] text-[#9E9E9E]">{dia.dia}</p>
                  <p className="text-[20px] font-bold text-[#212121]">{dia.fecha + semanaOffset * 7}</p>
                </div>
                {/* "+" funcional — abre sheet */}
                <button
                  onClick={() => setDiaActivo(dia)}
                  className="w-[40px] h-[40px] bg-[#212121] text-white rounded-full flex items-center justify-center"
                >
                  <Plus className="w-[20px] h-[20px]" />
                </button>
              </div>

              {dia.recetas.length > 0 ? (
                <div className="px-[16px] py-[12px] space-y-[8px]">
                  {dia.recetas.map((receta, rIdx) => (
                    <div key={rIdx} className="flex items-center justify-between p-[12px] bg-white border border-[#E0E0E0] rounded-[8px]">
                      <div>
                        <p className="text-[14px] text-[#212121]">{receta.nombre}</p>
                        <p className="text-[12px] text-[#9E9E9E]">{receta.tipo}</p>
                      </div>
                      {/* "Ver" → navega a detalle de receta */}
                      <Link to={`/recetas/${receta.id}`} className="text-[12px] text-[#616161] border border-[#E0E0E0] rounded-[8px] px-[8px] py-[4px]">
                        Ver
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-[16px] py-[12px] text-center">
                  <p className="text-[14px] text-[#9E9E9E]">Sin recetas planificadas</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Lista de compras — navega a /lista-compras */}
      <div className="px-[24px] mt-[24px]">
        <Link
          to="/lista-compras"
          className="block w-full h-[56px] bg-[#212121] text-white rounded-[8px] text-[16px] flex items-center justify-center gap-[8px]"
        >
          Ver Lista de Compras
          <span className="w-[24px] h-[24px] bg-white text-[#212121] rounded-full flex items-center justify-center text-[12px] font-semibold">
            12
          </span>
        </Link>
      </div>

      {/* Sheet para agregar receta al día */}
      <AgregarRecetaSheet
        isOpen={!!diaActivo}
        dia={diaActivo}
        onClose={() => setDiaActivo(null)}
        onAgregar={handleAgregar}
      />
    </div>
  );
}
