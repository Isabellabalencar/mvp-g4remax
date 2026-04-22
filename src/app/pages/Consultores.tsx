import { Phone, Mail, MessageSquare, TrendingUp, Award } from "lucide-react";

const consultores = [
  { id: 1, initials: "MS", name: "Mariana Santos", equipa: "Equipa Lisboa Norte", email: "mariana@g4remax.pt", phone: "+351 912 000 001", fechos: 9, valor: "€24.200", leads: 38, pct: 92, rank: 1, badge: "Top Performer" },
  { id: 2, initials: "RC", name: "Rui Carvalho", equipa: "Equipa Cascais", email: "rui@g4remax.pt", phone: "+351 912 000 002", fechos: 7, valor: "€19.800", leads: 29, pct: 78, rank: 2, badge: null },
  { id: 3, initials: "AP", name: "Ana Pereira", equipa: "Equipa Sintra", email: "ana@g4remax.pt", phone: "+351 912 000 003", fechos: 6, valor: "€17.100", leads: 25, pct: 71, rank: 3, badge: null },
  { id: 4, initials: "JM", name: "João Mendes", equipa: "Equipa Lisboa Centro", email: "joao@g4remax.pt", phone: "+351 912 000 004", fechos: 4, valor: "€11.200", leads: 19, pct: 52, rank: 4, badge: null },
  { id: 5, initials: "TN", name: "Tânia Neves", equipa: "Equipa Lisboa Sul", email: "tania@g4remax.pt", phone: "+351 912 000 005", fechos: 2, valor: "€5.600", leads: 12, pct: 26, rank: 5, badge: "Atenção" },
];

const meta = 26000;

export function Consultores() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Consultores</h2>
          <p className="text-slate-500 text-sm mt-0.5">Performance e gestão da equipa — Abril 2025</p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-2.5">
          <TrendingUp className="w-4 h-4 text-indigo-600" />
          <span className="text-sm font-bold text-indigo-700">Meta individual: €26.000/mês</span>
        </div>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Consultores", value: "5" },
          { label: "Fechos este mês", value: "28" },
          { label: "Faturação total", value: "€87k" },
          { label: "Taxa média meta", value: "64%" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-black text-slate-900">{s.value}</p>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Consultores List */}
      <div className="space-y-4">
        {consultores.map((c) => (
          <div key={c.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-sm font-black text-indigo-700">{c.initials}</span>
                </div>
                {c.rank === 1 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center">
                    <Award className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-black text-slate-300">#{c.rank}</span>
                  <h3 className="font-bold text-slate-900">{c.name}</h3>
                  {c.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.badge === "Top Performer" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-600"}`}>
                      {c.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 font-medium mt-0.5">{c.equipa}</p>

                <div className="mt-3 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Fechos</p>
                    <p className="text-lg font-black text-slate-900">{c.fechos}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Valor</p>
                    <p className="text-lg font-black text-indigo-600">{c.valor}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Leads</p>
                    <p className="text-lg font-black text-slate-900">{c.leads}</p>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-slate-400">Meta atingida</span>
                    <span className={`text-[11px] font-black ${c.pct >= 70 ? "text-indigo-600" : "text-red-500"}`}>{c.pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${c.pct >= 70 ? "bg-indigo-500" : "bg-red-400"}`}
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button className="p-2 bg-green-50 rounded-lg hover:bg-green-100 transition-colors" title="WhatsApp">
                  <MessageSquare className="w-4 h-4 text-green-600" />
                </button>
                <button className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors" title="Email">
                  <Mail className="w-4 h-4 text-blue-600" />
                </button>
                <button className="p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors" title="Ligar">
                  <Phone className="w-4 h-4 text-slate-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
