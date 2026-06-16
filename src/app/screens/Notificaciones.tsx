import { useState } from "react";
import { ArrowLeft, Bell, ShoppingCart, Clock } from "lucide-react";
import { useNavigate, Link } from "react-router";

type Notif = {
  id: number;
  tipo: "sugerencia" | "planificacion" | "ingrediente";
  titulo: string;
  mensaje: string;
  tiempo: string;
  leida: boolean;
  link: string;
  icono: React.ElementType;
};

export function Notificaciones() {
  const navigate = useNavigate();
  const [notificaciones, setNotificaciones] = useState<Notif[]>([
    { id: 1, tipo: "sugerencia", titulo: "Nueva receta sugerida", mensaje: "Tienes ingredientes para hacer Tacos de Pescado", tiempo: "Hace 5 min", leida: false, link: "/recetas/2", icono: Bell },
    { id: 2, tipo: "planificacion", titulo: "Recordatorio de comida", mensaje: "Hoy tienes planificada: Ensalada César para el almuerzo", tiempo: "Hace 2 horas", leida: false, link: "/planificacion", icono: Clock },
    { id: 3, tipo: "ingrediente", titulo: "Ingrediente por vencer", mensaje: "La lechuga vence en 2 días. Úsala pronto.", tiempo: "Hace 1 día", leida: true, link: "/ingredientes", icono: ShoppingCart },
    { id: 4, tipo: "sugerencia", titulo: "Lista de compras lista", mensaje: "Tu lista de compras semanal está disponible", tiempo: "Hace 2 días", leida: true, link: "/lista-compras", icono: ShoppingCart },
  ]);

  const marcarTodasLeidas = () => {
    setNotificaciones((prev) => prev.map((n) => ({ ...n, leida: true })));
  };

  const sinLeer = notificaciones.filter((n) => !n.leida).length;

  return (
    <div className="pb-[32px] bg-white min-h-full">
      {/* Nav bar - 44px */}
      <div className="h-[44px] flex items-center justify-between px-[16px] border-b border-[#E0E0E0] bg-white">
        <button onClick={() => navigate(-1)} className="w-[44px] h-[44px] flex items-center justify-center -ml-[8px]">
          <ArrowLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
        <span className="text-[17px] font-medium text-[#212121]">
          Notificaciones {sinLeer > 0 && `(${sinLeer})`}
        </span>
        {/* "Marcar todas" — funcional */}
        <button
          onClick={marcarTodasLeidas}
          className={`text-[14px] pr-[4px] ${sinLeer > 0 ? "text-[#212121]" : "text-[#9E9E9E]"}`}
        >
          Marcar todas
        </button>
      </div>

      {/* Lista — cada ítem navega */}
      <div className="px-[24px] pt-[16px]">
        <div className="space-y-[8px]">
          {notificaciones.map((notif) => (
            <Link
              key={notif.id}
              to={notif.link}
              className={`flex gap-[16px] p-[16px] rounded-[8px] border transition-all ${
                notif.leida ? "bg-white border-[#E0E0E0]" : "bg-[#F5F5F5] border-[#E0E0E0]"
              }`}
            >
              <div className={`w-[44px] h-[44px] rounded-full flex items-center justify-center flex-shrink-0 ${
                notif.leida ? "bg-[#E0E0E0]" : "bg-[#212121]"
              }`}>
                <notif.icono className={`w-[24px] h-[24px] ${notif.leida ? "text-[#9E9E9E]" : "text-white"}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-[8px] mb-[4px]">
                  <p className={`text-[14px] font-medium ${notif.leida ? "text-[#616161]" : "text-[#212121]"}`}>
                    {notif.titulo}
                  </p>
                  {!notif.leida && <div className="w-[8px] h-[8px] bg-[#212121] rounded-full shrink-0" />}
                </div>
                <p className="text-[14px] text-[#616161] mb-[8px]">{notif.mensaje}</p>
                <p className="text-[12px] text-[#9E9E9E]">{notif.tiempo}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
