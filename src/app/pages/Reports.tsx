import { 
  BarChart as BarChartIcon, 
  TrendingUp, 
  Target, 
  Download, 
  ChevronDown, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Calendar
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const conversionData = [
  { name: 'Leads', value: 1000, fill: '#6366F1' },
  { name: 'Qualificados', value: 600, fill: '#4F46E5' },
  { name: 'Proposta', value: 300, fill: '#4338CA' },
  { name: 'Negociação', value: 150, fill: '#3730A3' },
  { name: 'Fechados', value: 80, fill: '#312E81' },
];

const revenueData = [
  { month: 'Jan', revenue: 45000, target: 40000 },
  { month: 'Fev', revenue: 52000, target: 40000 },
  { month: 'Mar', revenue: 38000, target: 45000 },
  { month: 'Abr', revenue: 65000, target: 50000 },
  { month: 'Mai', revenue: 48000, target: 50000 },
  { month: 'Jun', revenue: 72000, target: 55000 },
];

export function Reports() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Relatórios de Vendas</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-medium">Análise detalhada de performance e conversão.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <Calendar className="w-4 h-4" />
            Abril, 2026
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
            <Download className="w-4 h-4" />
            Exportar PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
               <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                 <TrendingUp className="w-5 h-5 text-indigo-600" />
                 Faturamento Mensal
               </h3>
               <p className="text-sm text-slate-500 mt-0.5 font-medium">Comparativo entre faturamento real e meta</p>
            </div>
          </div>
          <div className="h-[350px] w-full min-h-[350px]">
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenueReports" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid key="reports-grid" strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis key="reports-xaxis" dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                <YAxis key="reports-yaxis" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} tickFormatter={(value) => `R$ ${value/1000}k`} />
                <Tooltip key="reports-tooltip" />
                <Area 
                  key="revenue-area-reports"
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#4F46E5" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorRevenueReports)" 
                />
                <Line 
                  key="target-line-reports"
                  type="monotone" 
                  dataKey="target" 
                  stroke="#94A3B8" 
                  strokeWidth={2} 
                  strokeDasharray="5 5" 
                  dot={false} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" />
              Funil de Conversão
            </h3>
            <p className="text-sm text-slate-500 mt-0.5 font-medium">Taxa de perda por etapa</p>
          </div>
          <div className="space-y-6 flex-1 flex flex-col justify-center">
            {conversionData.map((step, index) => (
              <div key={`conversion-step-${step.name.replace(/\s+/g, '-')}`} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-700">{step.name}</span>
                  <span className="font-black text-slate-900">{step.value}</span>
                </div>
                <div className="h-3 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out" 
                    style={{ 
                      width: `${(step.value / conversionData[0].value) * 100}%`,
                      backgroundColor: step.fill
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Taxa Geral</p>
            <p className="text-2xl font-black text-indigo-900">8.0% <span className="text-sm font-bold text-indigo-500">Conversão Final</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}