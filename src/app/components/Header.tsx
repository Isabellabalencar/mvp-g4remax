import { Bell, Calendar } from "lucide-react";
import { Link, useLocation } from "react-router";

const PAGE_TITLES: Record<string, string> = {
  "/":             "Dashboard",
  "/pipeline":     "Pipeline",
  "/mensagens":    "Mensagens",
  "/email":        "Email",
  "/leads":        "Leads & Clientes",
  "/imoveis":      "Imóveis",
  "/consultores":  "Consultores",
  "/tasks":        "Agenda",
  "/reports":      "Relatórios",
  "/notificacoes": "Notificações",
  "/settings":     "Configurações",
  "/integracoes":  "Integrações",
};

export function Header() {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] ?? "G4Remax";

  const today = new Date().toLocaleDateString('pt-PT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-3 text-slate-500 font-medium text-sm">
          <Calendar className="w-4 h-4" />
          <span>{today}</span>
        </div>

        <Link to="/notificacoes" className="p-2.5 rounded-xl hover:bg-slate-50 text-slate-500 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </Link>
      </div>
    </header>
  );
}