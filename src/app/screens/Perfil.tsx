import { ChevronRight, User as UserIcon, Target, Users, TrendingDown, Activity, AlertCircle } from "lucide-react";
import { Link } from "react-router";

function PerfilItem({
  to,
  icon: Icon,
  label,
  valor,
}: {
  to: string;
  icon: React.ElementType;
  label: string;
  valor: string;
}) {
  return (
    <Link
      to={to}
      className="w-full flex items-center justify-between p-[16px] bg-white rounded-[8px] border border-[#E0E0E0]"
    >
      <div className="flex items-center gap-[16px]">
        <div className="w-[44px] h-[44px] bg-[#F5F5F5] rounded-[8px] flex items-center justify-center">
          <Icon className="w-[24px] h-[24px] text-[#616161]" />
        </div>
        <div className="text-left">
          <p className="text-[14px] font-medium text-[#212121]">{label}</p>
          <p className="text-[12px] text-[#9E9E9E]">{valor}</p>
        </div>
      </div>
      <ChevronRight className="w-[24px] h-[24px] text-[#9E9E9E]" />
    </Link>
  );
}

export function Perfil() {
  return (
    <div className="pb-[32px] min-h-full bg-[#F5F5F5]">
      {/* Header */}
      <div className="px-[16px] pt-[16px] pb-[16px] bg-white border-b border-[#E0E0E0]">
        <h1 className="text-[28px] font-bold text-[#212121]">Mi Perfil</h1>
        <p className="text-[14px] text-[#9E9E9E] mt-[4px]">Información personal y preferencias</p>
      </div>

      {/* Avatar */}
      <div className="px-[16px] pt-[16px]">
        <div className="bg-white rounded-[8px] p-[16px] border border-[#E0E0E0] mb-[24px]">
          <div className="flex items-center gap-[16px]">
            <div className="w-[72px] h-[72px] bg-[#E0E0E0] rounded-full flex items-center justify-center">
              <UserIcon className="w-[36px] h-[36px] text-[#9E9E9E]" />
            </div>
            <div>
              <h2 className="text-[20px] font-semibold text-[#212121]">Ana García</h2>
              <p className="text-[14px] text-[#9E9E9E]">ana.garcia@email.com</p>
            </div>
          </div>
        </div>

        {/* Información Personal */}
        <p className="text-[12px] font-semibold text-[#9E9E9E] uppercase tracking-wide mb-[8px] px-[4px]">
          Información Personal
        </p>
        <div className="space-y-[8px] mb-[24px]">
          <PerfilItem to="/perfil/peso-altura" icon={TrendingDown} label="Peso y altura" valor="68 kg · 165 cm" />
        </div>

        {/* Objetivos */}
        <p className="text-[12px] font-semibold text-[#9E9E9E] uppercase tracking-wide mb-[8px] px-[4px]">
          Objetivos y Preferencias
        </p>
        <div className="space-y-[8px] mb-[24px]">
          <PerfilItem to="/perfil/objetivo-nutricional" icon={Target} label="Objetivo nutricional" valor="Pérdida de peso" />
          <PerfilItem to="/perfil/actividad-deportiva" icon={Activity} label="Actividad deportiva" valor="Running 3x semana" />
          <PerfilItem to="/perfil/personas-en-casa" icon={Users} label="Personas en casa" valor="3 personas" />
        </div>

        {/* Restricciones */}
        <p className="text-[12px] font-semibold text-[#9E9E9E] uppercase tracking-wide mb-[8px] px-[4px]">
          Restricciones
        </p>
        <div className="space-y-[8px]">
          <PerfilItem to="/perfil/restricciones-personales" icon={AlertCircle} label="Restricciones personales" valor="Intolerancia lactosa" />
          <PerfilItem to="/perfil/restricciones-familiares" icon={Users} label="Restricciones familiares" valor="Hijo vegetariano" />
        </div>
      </div>
    </div>
  );
}
