import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Presentation } from "./screens/Presentation";

export default function App() {
  // Si estamos en la ruta de presentación, renderizamos directamente 
  // para evitar conflictos de Routers anidados (MemoryRouter vs RouterProvider)
  if (window.location.pathname.startsWith("/presentacion")) {
    return <Presentation />;
  }

  return <RouterProvider router={router} />;
}