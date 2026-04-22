import { useState } from "react";
import { Search, Plus, MapPin, Home, Filter, ChevronDown, BedDouble, Bath, Maximize } from "lucide-react";

const imoveis = [
  { id: 1, ref: "G4-001", tipo: "Apartamento T3", local: "Lisboa, Benfica", preco: "€285.000", area: 98, quartos: 3, casaBanho: 2, estado: "Disponível", estadoColor: "bg-green-100 text-green-700", foto: "bg-blue-100" },
  { id: 2, ref: "G4-002", tipo: "Moradia V4", local: "Sintra, Centro", preco: "€520.000", area: 210, quartos: 4, casaBanho: 3, estado: "Reservado", estadoColor: "bg-amber-100 text-amber-700", foto: "bg-amber-100" },
  { id: 3, ref: "G4-003", tipo: "Apartamento T2", local: "Porto, Foz", preco: "€195.000", area: 72, quartos: 2, casaBanho: 1, estado: "Disponível", estadoColor: "bg-green-100 text-green-700", foto: "bg-green-100" },
  { id: 4, ref: "G4-004", tipo: "Terreno", local: "Óbidos", preco: "€89.000", area: 1200, quartos: 0, casaBanho: 0, estado: "Disponível", estadoColor: "bg-green-100 text-green-700", foto: "bg-teal-100" },
  { id: 5, ref: "G4-005", tipo: "Apartamento T4", local: "Cascais, Centro", preco: "€640.000", area: 145, quartos: 4, casaBanho: 3, estado: "Vendido", estadoColor: "bg-slate-100 text-slate-500", foto: "bg-indigo-100" },
  { id: 6, ref: "G4-006", tipo: "Apartamento T2", local: "Oeiras", preco: "€210.000", area: 80, quartos: 2, casaBanho: 1, estado: "Disponível", estadoColor: "bg-green-100 text-green-700", foto: "bg-rose-100" },
];

export function Imoveis() {
  const [search, setSearch] = useState("");

  const filtered = imoveis.filter(i =>
    i.tipo.toLowerCase().includes(search.toLowerCase()) ||
    i.local.toLowerCase().includes(search.toLowerCase()) ||
    i.ref.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Imóveis</h2>
          <p className="text-slate-500 text-sm mt-0.5">Gestão de portfólio de imóveis</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
          <Plus className="w-4 h-4" /> Novo Imóvel
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total", value: "48", color: "text-slate-900" },
          { label: "Disponíveis", value: "31", color: "text-green-600" },
          { label: "Reservados", value: "9", color: "text-amber-600" },
          { label: "Vendidos", value: "8", color: "text-slate-400" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Pesquisar imóveis..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter className="w-4 h-4" /> Filtrar <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((im) => (
          <div key={im.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
            <div className={`h-40 ${im.foto} flex items-center justify-center relative`}>
              <Home className="w-12 h-12 text-white/40" />
              <span className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${im.estadoColor}`}>{im.estado}</span>
              <span className="absolute top-3 left-3 text-xs font-bold bg-black/20 text-white px-2 py-0.5 rounded-lg">{im.ref}</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{im.tipo}</h3>
              <div className="flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs text-slate-500 font-medium">{im.local}</span>
              </div>
              <p className="text-xl font-black text-indigo-600 mt-3">{im.preco}</p>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100">
                <span className="flex items-center gap-1 text-xs text-slate-500 font-semibold">
                  <Maximize className="w-3.5 h-3.5" /> {im.area}m²
                </span>
                {im.quartos > 0 && (
                  <span className="flex items-center gap-1 text-xs text-slate-500 font-semibold">
                    <BedDouble className="w-3.5 h-3.5" /> {im.quartos}
                  </span>
                )}
                {im.casaBanho > 0 && (
                  <span className="flex items-center gap-1 text-xs text-slate-500 font-semibold">
                    <Bath className="w-3.5 h-3.5" /> {im.casaBanho}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
