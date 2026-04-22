import { 
  MoreVertical, 
  Search, 
  Filter, 
  ChevronDown, 
  Download, 
  Plus, 
  ArrowUpDown,
  Phone,
  Mail,
  MoreHorizontal
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const contacts = [
  { id: 1, name: "Ana Clara Silva", email: "ana.clara@tech.com", phone: "(11) 98765-4321", company: "Tech Solutions", source: "Google Ads", stage: "Negociação", value: "R$ 15.000" },
  { id: 2, name: "Marcus Vinícius", email: "marcus.v@inova.io", phone: "(21) 99887-7665", company: "Inova Digital", source: "Indicação", stage: "Novo lead", value: "R$ 8.500" },
  { id: 3, name: "Beatriz Lima", email: "bia@studiocriativo.com", phone: "(31) 91234-5678", company: "Studio Criativo", source: "LinkedIn", stage: "Qualificação", value: "R$ 12.000" },
  { id: 4, name: "Ricardo Santos", email: "ricardo@globallog.com.br", phone: "(11) 94433-2211", company: "Global Logistics", source: "Direto", stage: "Proposta", value: "R$ 45.000" },
  { id: 5, name: "Carla Dias", email: "carla.dias@retail.com", phone: "(41) 95566-7788", company: "Retail Tech", source: "Social", stage: "Negociação", value: "R$ 22.000" },
  { id: 6, name: "João Pedro Costa", email: "joao.costa@megastore.com", phone: "(11) 91122-3344", company: "Mega Store", source: "E-mail", stage: "Novo lead", value: "R$ 5.400" },
  { id: 7, name: "Fernanda Rocha", email: "fer.rocha@cloud.net", phone: "(19) 97766-5544", company: "Cloud Net", source: "Evento", stage: "Fechado", value: "R$ 18.200" },
];

const stageColors: Record<string, string> = {
  "Novo lead": "bg-blue-50 text-blue-700 border-blue-100",
  "Qualificação": "bg-amber-50 text-amber-700 border-amber-100",
  "Proposta": "bg-indigo-50 text-indigo-700 border-indigo-100",
  "Negociação": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Fechado": "bg-slate-50 text-slate-700 border-slate-100",
};

export function Contacts() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Base de Contatos</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-medium flex items-center gap-2">
            Gerencie todos os seus leads e clientes em um só lugar
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            Exportar CSV
          </button>
          <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
            <Plus className="w-4 h-4 inline-block mr-2" />
            Adicionar Contato
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Pesquisar por nome, empresa ou e-mail..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
            <Filter className="w-4 h-4" />
            Filtrar por:
            <select className="bg-transparent border-none focus:ring-0 cursor-pointer font-bold text-slate-900 outline-hidden">
              <option>Todos os estágios</option>
              <option>Novo lead</option>
              <option>Em negociação</option>
              <option>Ganhos</option>
            </select>
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 border border-transparent hover:border-slate-200 transition-all">
            <ArrowUpDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4">
                   <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nome / Contato</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Empresa</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Origem</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estágio</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Valor</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {contacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{contact.name}</p>
                        <p className="text-xs text-slate-500">{contact.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-600">{contact.company}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight bg-slate-100 text-slate-600 border border-slate-200">
                      {contact.source}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border",
                      stageColors[contact.stage] || "bg-slate-50 text-slate-700 border-slate-100"
                    )}>
                      {contact.stage}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-black text-slate-900">{contact.value}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors">
                        <Phone className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors">
                        <Mail className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-500">Mostrando <span className="font-bold">7</span> de <span className="font-bold">248</span> contatos</p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50" disabled>Anterior</button>
            <div className="flex items-center gap-1">
               <button className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm">1</button>
               <button className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-200 text-slate-600 font-bold text-sm transition-all">2</button>
               <button className="w-8 h-8 rounded-lg hover:bg-white border border-transparent hover:border-slate-200 text-slate-600 font-bold text-sm transition-all">3</button>
            </div>
            <button className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Próximo</button>
          </div>
        </div>
      </div>
    </div>
  );
}
