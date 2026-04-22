import { Bell, Check, CheckCheck, Users, Home, Phone, FileText, Calendar } from "lucide-react";

const notificacoes = [
  { id: 1, tipo: "lead", icon: Users, iconBg: "bg-blue-50", iconColor: "text-blue-500", titulo: "Novo lead recebido", descricao: "António Costa — Meta Ads · T3 Lisboa", tempo: "há 12 min", lida: false },
  { id: 2, tipo: "visita", icon: Home, iconBg: "bg-teal-50", iconColor: "text-teal-500", titulo: "Visita confirmada", descricao: "Miguel Baptista confirmou visita para hoje 14:30", tempo: "há 45 min", lida: false },
  { id: 3, tipo: "call", icon: Phone, iconBg: "bg-amber-50", iconColor: "text-amber-500", titulo: "Follow-up pendente", descricao: "Ligar para Sara Ferreira — proposta T2 Porto", tempo: "há 1h", lida: false },
  { id: 4, tipo: "proposta", icon: FileText, iconBg: "bg-purple-50", iconColor: "text-purple-500", titulo: "Proposta aceite", descricao: "Catarina Melo aceitou proposta V3 Almada €210k", tempo: "há 2h", lida: false },
  { id: 5, tipo: "agenda", icon: Calendar, iconBg: "bg-indigo-50", iconColor: "text-indigo-500", titulo: "Reunião de equipa", descricao: "Reunião semanal de equipa amanhã às 09:00", tempo: "há 3h", lida: true },
  { id: 6, tipo: "lead", icon: Users, iconBg: "bg-blue-50", iconColor: "text-blue-500", titulo: "Lead sem contacto há 48h", descricao: "Pedro Oliveira — sem follow-up desde quinta", tempo: "há 5h", lida: true },
  { id: 7, tipo: "proposta", icon: FileText, iconBg: "bg-green-50", iconColor: "text-green-500", titulo: "Negócio fechado", descricao: "Jorge Rodrigues — T2 Oeiras €195k — FECHADO", tempo: "há 1 dia", lida: true },
];

export function Notificacoes() {
  const naoLidas = notificacoes.filter(n => !n.lida).length;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Notificações</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            {naoLidas > 0 ? <><span className="font-bold text-indigo-600">{naoLidas} não lidas</span> · </> : null}
            {notificacoes.length} notificações no total
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
          <CheckCheck className="w-4 h-4" /> Marcar todas como lidas
        </button>
      </div>

      <div className="space-y-2">
        {notificacoes.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-4 p-4 rounded-xl border transition-colors cursor-pointer ${
              n.lida
                ? "bg-white border-slate-200 hover:bg-slate-50"
                : "bg-indigo-50/40 border-indigo-200 hover:bg-indigo-50"
            }`}
          >
            <div className={`p-2.5 rounded-xl ${n.iconBg} shrink-0 mt-0.5`}>
              <n.icon className={`w-5 h-5 ${n.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className={`text-sm font-bold ${n.lida ? "text-slate-600" : "text-slate-900"}`}>{n.titulo}</p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{n.descricao}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap">{n.tempo}</span>
                  {!n.lida && <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
