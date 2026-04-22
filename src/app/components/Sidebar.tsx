import {
  LayoutDashboard,
  GitMerge,
  Users,
  Home,
  UserCheck,
  Calendar,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  MessageSquare,
  Mail,
  Plug,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import logoG4 from "../../imports/LOGOS_G4_MarcaG4SemAssinatura-Branco.png";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const menu = [
  {
    section: "PRINCIPAL",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/" },
      { icon: GitMerge, label: "Pipeline", href: "/pipeline" },
      { icon: MessageSquare, label: "Mensagens", href: "/mensagens" },
      { icon: Mail, label: "Email", href: "/email" },
    ],
  },
  {
    section: "GESTÃO",
    items: [
      { icon: Users, label: "Leads & Clientes", href: "/leads" },
      { icon: Home, label: "Imóveis", href: "/imoveis" },
      { icon: UserCheck, label: "Consultores", href: "/consultores" },
      { icon: Calendar, label: "Agenda", href: "/tasks" },
    ],
  },
  {
    section: "ANÁLISE",
    items: [
      { icon: BarChart3, label: "Relatórios", href: "/reports" },
    ],
  },
  {
    section: "SISTEMA",
    items: [
      { icon: Plug, label: "Integrações", href: "/integracoes" },
      { icon: Bell, label: "Notificações", href: "/notificacoes", badge: 5 },
      { icon: Settings, label: "Configurações", href: "/settings" },
    ],
  },
];

export function Sidebar() {
  const location = useLocation();

  const isActive = (href: string) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  return (
    <aside className="w-64 bg-[#1C2341] flex flex-col h-full shrink-0">
      {/* Logo */}
      <div className="px-5 pt-6 pb-4 flex items-center justify-center border-b border-white/10">
        <img src={logoG4} alt="G4Remax" className="max-h-14 w-full object-contain" />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {menu.map((group) => (
          <div key={group.section}>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest px-3 mb-2">
              {group.section}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all group",
                      active
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/40"
                        : "text-white hover:bg-white/8 hover:text-white"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "w-[18px] h-[18px] shrink-0",
                        active ? "text-white" : "text-white/70 group-hover:text-white"
                      )}
                    />
                    <span className="flex-1">{item.label}</span>
                    {"badge" in item && item.badge ? (
                      <span className="bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[20px] text-center leading-none">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-black shrink-0">
            GG
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">Grupo G4</p>
            <p className="text-xs text-white/40 font-medium truncate">admin@g4remax.pt</p>
          </div>
          <button className="text-white/30 hover:text-white/70 transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}