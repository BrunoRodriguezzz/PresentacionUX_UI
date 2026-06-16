import { Check } from "lucide-react";

export function SavedOverlay({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center max-w-[430px] mx-auto pointer-events-none">
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative w-full bg-white rounded-t-[16px] px-[24px] py-[40px] flex flex-col items-center gap-[16px]">
        <div className="w-[64px] h-[64px] bg-[#212121] rounded-full flex items-center justify-center">
          <Check className="w-[32px] h-[32px] text-white" />
        </div>
        <p className="text-[20px] font-semibold text-[#212121]">¡Guardado con éxito!</p>
        <p className="text-[14px] text-[#9E9E9E]">Volviendo a tu perfil...</p>
      </div>
    </div>
  );
}
