import { createBrowserRouter, Outlet, useLocation } from "react-router";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { Dashboard } from "./pages/Dashboard";
import { Pipeline } from "./pages/Pipeline";
import { Mensagens } from "./pages/Mensagens";
import { Email } from "./pages/Email";
import { LeadsClientes } from "./pages/LeadsClientes";
import { Imoveis } from "./pages/Imoveis";
import { Consultores } from "./pages/Consultores";
import { Tasks } from "./pages/Tasks";
import { Reports } from "./pages/Reports";
import { Notificacoes } from "./pages/Notificacoes";
import { Settings } from "./pages/Settings";
import { Integracoes } from "./pages/Integracoes";
import { Toaster } from "sonner";

function Root() {
  const location = useLocation();
  const fullscreen = ["/mensagens"].includes(location.pathname);

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className={fullscreen ? "flex-1 overflow-hidden flex flex-col" : "flex-1 overflow-y-auto p-6"}>
          <Outlet />
        </main>
      </div>
      <Toaster position="top-right" />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "pipeline", Component: Pipeline },
      { path: "mensagens", Component: Mensagens },
      { path: "email", Component: Email },
      { path: "leads", Component: LeadsClientes },
      { path: "imoveis", Component: Imoveis },
      { path: "consultores", Component: Consultores },
      { path: "tasks", Component: Tasks },
      { path: "reports", Component: Reports },
      { path: "notificacoes", Component: Notificacoes },
      { path: "settings", Component: Settings },
      { path: "integracoes", Component: Integracoes },
    ],
  },
]);