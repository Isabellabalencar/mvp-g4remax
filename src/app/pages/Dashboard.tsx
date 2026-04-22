import {
  Users,
  Home,
  CheckSquare,
  DollarSign,
  Filter,
  ArrowUpRight,
  ArrowRight,
  Phone,
  FileText,
  Calendar,
  ChevronRight,
} from "lucide-react";
import { Link, useNavigate } from "react-router";

// ─── Data ───────────────────────────────────────────────────────────────────

const summaryCards = [
  {
    id: "leads",
    label: "LEADS ESTE MÊS",
    value: "142",
    change: "+18% vs março (121)",
    trend: "up",
    link: "Ver em Leads",
    href: "/leads",
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    id: "visitas",
    label: "VISITAS REALIZADAS",
    value: "67",
    change: "+12% vs março (60)",
    trend: "up",
    link: "Ver em Agenda",
    href: "/tasks",
    icon: Home,
    iconBg: "bg-green-50",
    iconColor: "text-green-500",
  },
  {
    id: "fechos",
    label: "FECHOS ESTE MÊS",
    value: "23",
    change: "+5% vs março (22)",
    trend: "up",
    link: "Ver em Pipeline",
    href: "/pipeline",
    icon: CheckSquare,
    iconBg: "bg-teal-50",
    iconColor: "text-teal-500",
  },
  {
    id: "faturacao",
    label: "FATURAÇÃO DO MÊS",
    value: "€87k",
    change: "Meta: €72k — 121% atingido",
    trend: "up",
    link: "Ver em Consultores",
    href: "/consultores",
    icon: DollarSign,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
];

const pipelineStages = [
  { id: "novo", label: "Novo Lead", count: 12, sub: "entrada hoje: 3", subHighlight: false },
  { id: "contactado", label: "Contactado", count: 18, sub: "aguarda follow-up", subHighlight: false },
  { id: "visita-ag", label: "Visita Agendada", count: 14, sub: "2 visitas hoje", subHighlight: true },
  { id: "visita-re", label: "Visita Realizada", count: 21, sub: "aguarda proposta", subHighlight: false },
  { id: "proposta", label: "Proposta Enviada", count: 11, sub: "aguarda resposta", subHighlight: false },
  { id: "fechado", label: "Fechado", count: 23, sub: "este mês", subHighlight: false },
];

const consultores = [
  {
    id: 1,
    initials: "MS",
    name: "Mariana Santos",
    team: "Equipa Lisboa Norte",
    fechos: 9,
    value: "€24.2k",
    pct: 92,
    color: "bg-blue-600",
    alert: false,
  },
  {
    id: 2,
    initials: "RC",
    name: "Rui Carvalho",
    team: "Equipa Cascais",
    fechos: 7,
    value: "€19.8k",
    pct: 78,
    color: "bg-blue-600",
    alert: false,
  },
  {
    id: 3,
    initials: "AP",
    name: "Ana Pereira",
    team: "Equipa Sintra",
    fechos: 6,
    value: "€17.1k",
    pct: 71,
    color: "bg-blue-600",
    alert: false,
  },
  {
    id: 4,
    initials: "TN",
    name: "Tânia Neves",
    team: "Equipa Lisboa Sul",
    fechos: 2,
    value: "€5.6k",
    pct: 26,
    color: "bg-red-500",
    alert: true,
  },
];

const leadsRecentes = [
  {
    id: 1,
    initials: "AC",
    name: "António Costa",
    origem: "Meta Ads",
    local: "13 Lisboa",
    consultor: "Mariana Santos",
    tempo: "há 12 min",
    badge: "Novo",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    initials: "SF",
    name: "Sara Ferreira",
    origem: "Portal",
    local: "12 Porto",
    consultor: "Ana Pereira",
    tempo: "há 1h",
    badge: "Contactado",
    badgeColor: "bg-amber-100 text-amber-700",
  },
  {
    id: 3,
    initials: "MB",
    name: "Miguel Baptista",
    origem: "Referência",
    local: "Moradia Sintra",
    consultor: "Rui Carvalho",
    tempo: "há 3h",
    badge: "Visita agendada",
    badgeColor: "bg-teal-100 text-teal-700",
  },
  {
    id: 4,
    initials: "LG",
    name: "Luísa Gomes",
    origem: "Site",
    local: "14 Cascais",
    consultor: "João Mendes",
    tempo: "há 5h",
    badge: "Novo",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 5,
    initials: "PO",
    name: "Pedro Oliveira",
    origem: "Meta Ads",
    local: "Terreno Óbidos",
    consultor: "Ana Pereira",
    tempo: "há 6h",
    badge: "Contactado",
    badgeColor: "bg-amber-100 text-amber-700",
  },
];

const agendaItems = [
  {
    id: 1,
    time: "09:00",
    isNow: false,
    title: "Ligar — António Costa",
    sub1: "Lead Meta Ads",
    sub2: "Mariana Santos",
    badge: "Urgente",
    badgeColor: "bg-red-100 text-red-700",
    icon: Phone,
  },
  {
    id: 2,
    time: "11:00",
    isNow: false,
    title: "Proposta — Isabel Martins",
    sub1: "13 Lisboa",
    sub2: "Mariana Santos",
    badge: "Follow-up",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: FileText,
  },
  {
    id: 3,
    time: "14:30",
    isNow: true,
    title: "Visita — T3 Benfica",
    sub1: "Miguel Baptista",
    sub2: "Rui Carvalho",
    badge: "Visita",
    badgeColor: "bg-teal-100 text-teal-700",
    icon: Home,
  },
  {
    id: 4,
    time: "17:00",
    isNow: false,
    title: "Follow-up — Sara Ferreira",
    sub1: "Proposta 12 Porto",
    sub2: "Ana Pereira",
    badge: "Follow-up",
    badgeColor: "bg-blue-100 text-blue-700",
    icon: Phone,
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Bom dia, Grupo G4</h2>
      </div>

      {/* Summary Cards */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Resumo do mês — clique em cada cartão para ver o detalhe
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {summaryCards.map((card) => (
            <div
              key={card.id}
              onClick={() => navigate(card.href)}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{card.label}</p>
                <div className={`p-2 rounded-lg ${card.iconBg}`}>
                  <card.icon className={`w-4 h-4 ${card.iconColor}`} />
                </div>
              </div>
              <p className="text-3xl font-black text-slate-900">{card.value}</p>
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <p className="text-xs text-emerald-600 font-semibold">{card.change}</p>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 hover:text-slate-700 transition-colors">
                  {card.link} <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline State */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <h3 className="font-bold text-slate-900">Estado do Pipeline — hoje</h3>
          </div>
          <Link to="/pipeline" className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors">
            Abrir Pipeline completo <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-slate-100">
          {pipelineStages.map((stage) => (
            <Link
              key={stage.id}
              to="/pipeline"
              className="text-center px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
            >
              <p className="text-3xl font-black text-indigo-600">{stage.count}</p>
              <p className="text-xs font-bold text-slate-700 mt-1 leading-tight">{stage.label}</p>
              <p className={`text-[11px] mt-0.5 ${stage.subHighlight ? "text-indigo-500 font-bold" : "text-slate-400 font-medium"}`}>
                {stage.sub}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Top Consultores + Leads Recentes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Top Consultores */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-500" />
              <h3 className="font-bold text-slate-900">Top Consultores — Abril</h3>
            </div>
            <Link to="/consultores" className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors">
              Ver todos <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <p className="text-xs text-slate-400 font-medium mb-4">
            Meta mensal individual: <span className="font-bold text-slate-600">€26,000</span> · Barra = % da meta atingida
          </p>
          <div className="space-y-4">
            {consultores.map((c) => (
              <Link key={c.id} to="/consultores" className="flex items-center gap-3 hover:bg-slate-50 rounded-lg p-1 -mx-1 transition-colors">
                <span className="text-xs font-bold text-slate-400 w-4">{c.id}</span>
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                  <span className="text-[11px] font-black text-indigo-700">{c.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-slate-900 truncate">{c.name}</p>
                    {c.alert && (
                      <span className="text-[10px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">atenção</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium">{c.team} · {c.fechos} fechos</p>
                  <div className="mt-1.5 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${c.color} transition-all duration-700`}
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black text-slate-900">{c.value}</p>
                  <p className={`text-[11px] font-bold ${c.alert ? "text-red-500" : "text-slate-400"}`}>{c.pct}% meta</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Leads Recentes */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-500" />
              <h3 className="font-bold text-slate-900">Leads Recentes</h3>
            </div>
            <Link to="/leads" className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors">
              Ver todos em Leads <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <p className="text-xs text-slate-400 font-medium mb-4">
            Clique num lead para abrir a ficha completa
          </p>
          <div className="space-y-1">
            {leadsRecentes.map((lead) => (
              <Link
                key={lead.id}
                to="/leads"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                  <span className="text-[11px] font-black text-slate-600">{lead.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{lead.name}</p>
                  <p className="text-[11px] text-slate-400 font-medium truncate">
                    {lead.origem} · {lead.local} · Consultor: {lead.consultor} · {lead.tempo}
                  </p>
                </div>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${lead.badgeColor}`}>
                  {lead.badge}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Agenda de hoje */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            <h3 className="font-bold text-slate-900">Agenda de hoje — Segunda, 14 de Abril</h3>
          </div>
          <Link to="/tasks" className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors">
            Ver agenda completa <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <p className="text-xs text-slate-400 font-medium mb-4">
          Eventos e tarefas do dia — clique para abrir na Agenda
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {agendaItems.map((item) => (
            <Link
              key={item.id}
              to="/tasks"
              className={`border rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all ${
                item.isNow
                  ? "border-indigo-300 bg-indigo-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-black ${item.isNow ? "text-indigo-600" : "text-slate-400"}`}>
                  {item.time}{item.isNow && <span className="ml-1 text-[10px] font-bold bg-indigo-600 text-white px-1.5 py-0.5 rounded">HOJE</span>}
                </span>
                <item.icon className={`w-3.5 h-3.5 ${item.isNow ? "text-indigo-500" : "text-slate-400"}`} />
              </div>
              <p className="text-sm font-bold text-slate-900 leading-tight">{item.title}</p>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">{item.sub1} · {item.sub2}</p>
              <div className="mt-3">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                  {item.badge}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}