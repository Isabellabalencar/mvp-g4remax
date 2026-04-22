import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Clock, 
  CheckCircle2, 
  Circle,
  MoreVertical,
  Users,
  Video
} from "lucide-react";
import { useState } from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const tasks = [
  { id: 1, time: "09:00", title: "Follow-up Tech Solutions", description: "Ligar para Ana e discutir proposta de € 15k", completed: true, type: "call" },
  { id: 2, time: "10:30", title: "Reunião de Alinhamento", description: "Projeto Phoenix - Equipe Inova Digital", completed: false, type: "meeting" },
  { id: 3, time: "14:00", title: "Demonstração CRM", description: "Apresentar pipeline para Studio Criativo", completed: false, type: "demo" },
  { id: 4, time: "16:30", title: "Envio de Contrato", description: "Preparar documentação para Global Logistics", completed: false, type: "task" },
];

export function Tasks() {
  const [selectedDay, setSelectedDay] = useState(20);

  const days = Array.from({ length: 7 }, (_, i) => ({
    dayName: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][i],
    date: 18 + i,
    isCurrent: 18 + i === 20
  }));

  return (
    <div className="h-full flex flex-col space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Agenda e Compromissos</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-medium">Você tem 4 compromissos agendados para hoje.</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
          <Plus className="w-4 h-4 inline-block mr-2" />
          Novo Evento
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        {/* Left: Tasks List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600" />
                Tarefas do Dia
              </h3>
              <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg">
                <button className="px-3 py-1 text-xs font-bold text-indigo-600 bg-white shadow-sm rounded-md">Hoje</button>
                <button className="px-3 py-1 text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors">Semana</button>
                <button className="px-3 py-1 text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors">Mês</button>
              </div>
            </div>

            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all group">
                  <div className="mt-1">
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 transition-colors cursor-pointer" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400 font-mono tracking-tighter uppercase">{task.time}</span>
                      <h4 className={cn(
                        "font-bold text-slate-900 truncate",
                        task.completed && "text-slate-400 line-through decoration-indigo-200"
                      )}>{task.title}</h4>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{task.description}</p>
                    
                    <div className="flex items-center gap-3 mt-3">
                      {task.type === 'meeting' && (
                        <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-lg uppercase tracking-tight">
                           <Video className="w-3 h-3" /> Reunião Online
                        </span>
                      )}
                      {task.type === 'call' && (
                        <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg uppercase tracking-tight">
                           Ligação
                        </span>
                      )}
                      <div className="flex -space-x-2">
                        {[1, 2].map(i => (
                          <div key={i} className="w-5 h-5 rounded-full border border-white bg-slate-100 flex items-center justify-center text-[8px] font-bold text-slate-500">JD</div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button className="p-1.5 hover:bg-white rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm border border-slate-200">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Small Calendar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900 tracking-tight">Abril 2026</h3>
              <div className="flex items-center gap-1">
                <button className="p-1 hover:bg-slate-50 rounded-lg text-slate-400 border border-slate-100"><ChevronLeft className="w-4 h-4" /></button>
                <button className="p-1 hover:bg-slate-50 rounded-lg text-slate-400 border border-slate-100"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
                <span key={`weekday-${i}`} className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{d}</span>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 30 }, (_, i) => {
                const day = i + 1;
                const isSelected = day === selectedDay;
                const isToday = day === 20;
                const hasTask = [19, 21, 22, 25].includes(day);

                return (
                  <button 
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={cn(
                      "aspect-square flex flex-col items-center justify-center rounded-xl text-sm font-bold relative transition-all group",
                      isSelected ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "hover:bg-slate-50 text-slate-600",
                      isToday && !isSelected && "text-indigo-600"
                    )}
                  >
                    {day}
                    {hasTask && (
                      <div className={cn(
                        "absolute bottom-1 w-1 h-1 rounded-full",
                        isSelected ? "bg-white/50" : "bg-indigo-400"
                      )}></div>
                    )}
                    {isToday && !isSelected && (
                      <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-rose-500 border border-white"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-indigo-900 rounded-2xl p-6 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
               <CalendarIcon className="w-24 h-24" />
            </div>
            <h4 className="font-bold text-indigo-200 text-sm uppercase tracking-wider mb-2">Meta do Mês</h4>
            <p className="text-3xl font-black mb-1">€ 150.000</p>
            <p className="text-sm font-medium text-indigo-300">Você está a 75% da sua meta mensal!</p>
            <div className="mt-6 h-2 bg-indigo-950 rounded-full overflow-hidden">
               <div className="h-full bg-indigo-400 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}