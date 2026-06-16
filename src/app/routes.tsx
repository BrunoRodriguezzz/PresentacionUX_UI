import { createBrowserRouter } from "react-router";
import { Home } from "./screens/Home";
import { Recetas } from "./screens/Recetas";
import { DetalleReceta } from "./screens/DetalleReceta";
import { Ingredientes } from "./screens/Ingredientes";
import { Planificacion } from "./screens/Planificacion";
import { Perfil } from "./screens/Perfil";
import { Notificaciones } from "./screens/Notificaciones";
import { Historial } from "./screens/Historial";
import { AnadirAPlanificacion } from "./screens/AnadirAPlanificacion";
import { ListaCompras } from "./screens/ListaCompras";
import { PesoAltura } from "./screens/perfil/PesoAltura";
import { ObjetivoNutricional } from "./screens/perfil/ObjetivoNutricional";
import { ActividadDeportiva } from "./screens/perfil/ActividadDeportiva";
import { PersonasEnCasa } from "./screens/perfil/PersonasEnCasa";
import { RestriccionesPersonales } from "./screens/perfil/RestriccionesPersonales";
import { REstriccionesFamiliares } from "./screens/perfil/REstriccionesFamiliares";
import { Layout } from "./components/Layout";

import { Presentation } from "./screens/Presentation";

export const router = createBrowserRouter([
  {
    path: "/presentacion",
    Component: Presentation,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "recetas", Component: Recetas },
      { path: "recetas/:id", Component: DetalleReceta },
      { path: "recetas/:id/anadir-planificacion", Component: AnadirAPlanificacion },
      { path: "ingredientes", Component: Ingredientes },
      { path: "planificacion", Component: Planificacion },
      { path: "notificaciones", Component: Notificaciones },
      { path: "historial", Component: Historial },
      { path: "lista-compras", Component: ListaCompras },
      // Perfil y sub-pantallas
      { path: "perfil", Component: Perfil },
      { path: "perfil/peso-altura", Component: PesoAltura },
      { path: "perfil/objetivo-nutricional", Component: ObjetivoNutricional },
      { path: "perfil/actividad-deportiva", Component: ActividadDeportiva },
      { path: "perfil/personas-en-casa", Component: PersonasEnCasa },
      { path: "perfil/restricciones-personales", Component: RestriccionesPersonales },
      { path: "perfil/restricciones-familiares", Component: REstriccionesFamiliares },
    ],
  },
]);
