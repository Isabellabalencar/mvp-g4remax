import { useState } from "react";
import { Search, Plus, Mail, MessageSquare, Filter, ChevronDown, Calendar } from "lucide-react";
import { useNavigate } from "react-router";

const leads = [
  { id: 1, initials: "AC", name: "António Costa", email: "antonio@email.pt", phone: "+351 912 345 678", origem: "Meta Ads", status: "Novo", statusColor: "bg-blue-100 text-blue-700", consultor: "Mariana Santos", local: "T3 Lisboa", tempo: "há 12 min" },
  { id: 2, initials: "SF", name: "Sara Ferreira", email: "sara@email.pt", phone: "+351 934 567 890", origem: "Portal", status: "Contactado", statusColor: "bg-amber-100 text-amber-700", consultor: "Ana Pereira", local: "T2 Porto", tempo: "há 1h" },
  { id: 3, initials: "MB", name: "Miguel Baptista", email: "miguel@email.pt", phone: "+351 965 432 109", origem: "Referência", status: "Visita Agendada", statusColor: "bg-teal-100 text-teal-700", consultor: "Rui Carvalho", local: "Moradia Sintra", tempo: "há 3h" },
  { id: 4, initials: "LG", name: "Luísa Gomes", email: "luisa@email.pt", phone: "+351 923 456 789", origem: "Site", status: "Novo", statusColor: "bg-blue-100 text-blue-700", consultor: "João Mendes", local: "T4 Cascais", tempo: "há 5h" },
  { id: 5, initials: "PO", name: "Pedro Oliveira", email: "pedro@email.pt", phone: "+351 916 789 012", origem: "Meta Ads", status: "Contactado", statusColor: "bg-amber-100 text-amber-700", consultor: "Ana Pereira", local: "Terreno Óbidos", tempo: "há 6h" },
  { id: 6, initials: "CM", name: "Catarina Melo", email: "catarina@email.pt", phone: "+351 944 321 098", origem: "Google", status: "Proposta Enviada", statusColor: "bg-purple-100 text-purple-700", consultor: "Mariana Santos", local: "V3 Almada", tempo: "há 1 dia" },
  { id: 7, initials: "JR", name: "Jorge Rodrigues", email: "jorge@email.pt", phone: "+351 912 111 222", origem: "Referência", status: "Fechado", statusColor: "bg-green-100 text-green-700", consultor: "Rui Carvalho", local: "T2 Oeiras", tempo: "há 2 dias" },
];

export function LeadsClientes() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.local.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Leads & Clientes</h2>
          <p className="text-slate-500 text-sm mt-0.5">Gestão completa de leads e clientes ativos</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
          <Plus className="w-4 h-4" /> Novo Lead
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Pesquisar leads..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter className="w-4 h-4" /> Filtrar <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60">
              <th className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Lead</th>
              <th className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Origem</th>
              <th className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Imóvel</th>
              <th className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Consultor</th>
              <th className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Estado</th>
              <th className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((lead) => (
              <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors group cursor-pointer">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                      <span className="text-xs font-black text-indigo-700">{lead.initials}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{lead.name}</p>
                      <p className="text-xs text-slate-400">{lead.tempo}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="text-sm text-slate-600 font-medium">{lead.origem}</span>
                </td>
                <td className="px-5 py-4">
                  <span className="text-sm text-slate-700 font-semibold">{lead.local}</span>
                </td>
                <td className="px-5 py-4">
                  <span className="text-sm text-slate-600">{lead.consultor}</span>
                </td>
                <td className="px-5 py-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${lead.statusColor}`}>{lead.status}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate("/mensagens"); }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors"
                      title="Mensagem WhatsApp"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Mensagem
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate("/email"); }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors"
                      title="Email"
                    >
                      <Mail className="w-3.5 h-3.5" /> Email
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate("/tasks"); }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors"
                      title="Agendar visita"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Agendar visita
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}