import { Outlet, NavLink } from "react-router";
import { Home, Book, ShoppingBasket, Calendar, User } from "lucide-react";

export function Layout() {
  return (
    // Fondo neutro que enmarca el dispositivo
    <div className="min-h-screen bg-[#D0D0D0] flex items-center justify-center overflow-auto py-[16px]">
      {/* Frame iPhone 15 Pro Max — 430 × 932 px */}
      <div className="flex flex-col w-[430px] h-[932px] bg-white overflow-hidden shadow-2xl rounded-[48px] border-[2px] border-[#9E9E9E] relative">

        {/* Status Bar — 44px: hora, wifi, batería. SIN CONTENIDO DE LA APP */}
        <div className="h-[44px] bg-white flex items-center justify-between px-[24px] shrink-0 relative z-10">
          <span className="text-[14px] font-semibold text-[#212121]">9:41</span>
          {/* Dynamic Island */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[10px] w-[120px] h-[34px] bg-[#212121] rounded-full" />
          <div className="flex gap-[6px] items-center">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect x="0" y="4" width="3" height="8" rx="1" fill="#212121"/>
              <rect x="4" y="2" width="3" height="10" rx="1" fill="#212121"/>
              <rect x="8" y="0" width="3" height="12" rx="1" fill="#212121"/>
              <rect x="12" y="0" width="3" height="12" rx="1" fill="#E0E0E0"/>
            </svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M8 1.5C10.5 1.5 12.8 2.7 14.3 4.6L15.5 3.3C13.7 1.2 11 0 8 0C5 0 2.3 1.2 0.5 3.3L1.7 4.6C3.2 2.7 5.5 1.5 8 1.5Z" fill="#212121"/>
              <path d="M8 4C9.9 4 11.6 4.8 12.8 6.1L14 4.8C12.5 3.3 10.4 2.5 8 2.5C5.6 2.5 3.5 3.3 2 4.8L3.2 6.1C4.4 4.8 6.1 4 8 4Z" fill="#212121"/>
              <circle cx="8" cy="9" r="2" fill="#212121"/>
            </svg>
            <div className="flex items-center gap-[2px]">
              <div className="w-[22px] h-[12px] rounded-[3px] border border-[#212121] p-[1px]">
                <div className="h-full w-[75%] bg-[#212121] rounded-[2px]" />
              </div>
              <div className="w-[2px] h-[6px] bg-[#212121] rounded-full" />
            </div>
          </div>
        </div>

        {/* Main Content — scrollable */}
        <div className="flex-1 overflow-auto bg-white">
          <Outlet />
        </div>

        {/* Tab Bar — 56px + 34px safe area (home indicator) */}
        <nav className="border-t border-[#E0E0E0] bg-white shrink-0" style={{ paddingBottom: "34px" }}>
          <div className="h-[56px] flex items-center justify-around px-[0px]">
            {[
              { to: "/", label: "Home", Icon: Home, end: true },
              { to: "/recetas", label: "Recetas", Icon: Book, end: false },
              { to: "/ingredientes", label: "Ingredientes", Icon: ShoppingBasket, end: false },
              { to: "/planificacion", label: "Planificar", Icon: Calendar, end: false },
              { to: "/perfil", label: "Perfil", Icon: User, end: false },
            ].map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-[4px] w-[72px] h-[56px] transition-all ${
                    isActive ? "text-[#212121]" : "text-[#9E9E9E]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className="w-[24px] h-[24px]" />
                    <span className={`text-[10px] leading-none ${isActive ? "font-semibold" : ""}`}>{label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
