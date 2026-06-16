import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useNavigate } from "react-router";

type TipoComida = "desayuno" | "almuerzo" | "merienda" | "cena";

interface DiaSeleccionado {
  dia: string;
  fecha: string;
  nombreDia: string;
}

export function AnadirAPlanificacion() {
  const navigate = useNavigate();
  const [diaSeleccionado, setDiaSeleccionado] = useState<DiaSeleccionado | null>(null);
  const [comidaSeleccionada, setComidaSeleccionada] = useState<TipoComida | null>(null);

  const dias: DiaSeleccionado[] = [
    { dia: "Lun", fecha: "3", nombreDia: "Lunes 3 Jun" },
    { dia: "Mar", fecha: "4", nombreDia: "Martes 4 Jun" },
    { dia: "Mié", fecha: "5", nombreDia: "Miércoles 5 Jun" },
    { dia: "Jue", fecha: "6", nombreDia: "Jueves 6 Jun" },
    { dia: "Vie", fecha: "7", nombreDia: "Viernes 7 Jun" },
    { dia: "Sáb", fecha: "8", nombreDia: "Sábado 8 Jun" },
    { dia: "Dom", fecha: "9", nombreDia: "Domingo 9 Jun" },
  ];

  const tiposComida: { id: TipoComida; nombre: string; horario: string }[] = [
    { id: "desayuno", nombre: "Desayuno", horario: "7:00 – 9:00" },
    { id: "almuerzo", nombre: "Almuerzo", horario: "12:00 – 14:00" },
    { id: "merienda", nombre: "Merienda", horario: "16:00 – 18:00" },
    { id: "cena", nombre: "Cena", horario: "20:00 – 22:00" },
  ];

  const receta = { titulo: "Ensalada César con Pollo", tiempo: "25 min", porciones: 4 };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center px-[16px] border-b border-[#E0E0E0] bg-white">
        <button
          onClick={() => navigate(-1)}
          className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]"
        >
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121] ml-[8px]">Añadir a Planificación</span>
      </div>

      {/* Receta info */}
      <div className="px-[16px] pt-[16px] pb-[16px] bg-white border-b border-[#E0E0E0]">
        <div className="bg-[#F5F5F5] rounded-[8px] p-[16px]">
          <h3 className="text-[14px] font-medium text-[#212121] mb-[4px]">{receta.titulo}</h3>
          <p className="text-[12px] text-[#9E9E9E]">{receta.tiempo} · {receta.porciones} porciones</p>
        </div>
      </div>

      {/* Barra de progreso - flujo de pasos */}
      <div className="h-[4px] bg-[#E0E0E0]">
        <div className="h-full bg-[#616161]" style={{ width: diaSeleccionado && comidaSeleccionada ? "100%" : diaSeleccionado ? "50%" : "0%" }} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto px-[16px] pt-[24px] pb-[24px]">
        {/* Paso 1: Día */}
        <div className="mb-[32px]">
          <h2 className="text-[20px] font-semibold text-[#212121] mb-[16px]">1. Selecciona el día</h2>
          <div className="grid grid-cols-7 gap-[8px]">
            {dias.map((dia) => (
              <button
                key={dia.fecha}
                onClick={() => setDiaSeleccionado(dia)}
                className={`flex flex-col items-center justify-center py-[12px] rounded-[8px] border-2 transition-all ${
                  diaSeleccionado?.fecha === dia.fecha
                    ? "border-[#212121] bg-[#212121] text-white"
                    : "border-[#E0E0E0] bg-[#F5F5F5] text-[#616161]"
                }`}
              >
                <span className="text-[10px] mb-[4px]">{dia.dia}</span>
                <span className="text-[16px] font-bold">{dia.fecha}</span>
              </button>
            ))}
          </div>
          {diaSeleccionado && (
            <p className="text-[14px] text-[#616161] mt-[8px] text-center">{diaSeleccionado.nombreDia}</p>
          )}
        </div>

        {/* Paso 2: Tipo de comida */}
        <div className="mb-[32px]">
          <h2 className="text-[20px] font-semibold text-[#212121] mb-[16px]">2. Tipo de comida</h2>
          <div className="space-y-[8px]">
            {tiposComida.map((tipo) => (
              <button
                key={tipo.id}
                onClick={() => setComidaSeleccionada(tipo.id)}
                disabled={!diaSeleccionado}
                className={`w-full flex items-center justify-between p-[16px] rounded-[8px] border-2 transition-all ${
                  !diaSeleccionado
                    ? "border-[#E0E0E0] bg-[#F5F5F5] opacity-50 cursor-not-allowed"
                    : comidaSeleccionada === tipo.id
                    ? "border-[#212121] bg-[#212121] text-white"
                    : "border-[#E0E0E0] bg-white text-[#212121]"
                }`}
              >
                <div className="text-left">
                  <p className="text-[16px] font-medium">{tipo.nombre}</p>
                  <p className={`text-[12px] ${comidaSeleccionada === tipo.id ? "text-[#E0E0E0]" : "text-[#9E9E9E]"}`}>
                    {tipo.horario}
                  </p>
                </div>
                {comidaSeleccionada === tipo.id && (
                  <div className="w-[24px] h-[24px] bg-white rounded-full flex items-center justify-center">
                    <Check className="w-[16px] h-[16px] text-[#212121]" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CTA - fijo en el fondo, por debajo de px 620 */}
      <div className="px-[16px] py-[16px] bg-white border-t border-[#E0E0E0]">
        <button
          onClick={() => diaSeleccionado && comidaSeleccionada && navigate("/planificacion")}
          disabled={!diaSeleccionado || !comidaSeleccionada}
          className={`w-full h-[56px] rounded-[8px] text-[16px] font-medium transition-all ${
            diaSeleccionado && comidaSeleccionada
              ? "bg-[#212121] text-white"
              : "bg-[#F5F5F5] text-[#9E9E9E] cursor-not-allowed"
          }`}
        >
          {diaSeleccionado && comidaSeleccionada
            ? `Añadir a ${diaSeleccionado.dia} – ${tiposComida.find((t) => t.id === comidaSeleccionada)?.nombre}`
            : "Selecciona día y comida"}
        </button>
      </div>
    </div>
  );
}
