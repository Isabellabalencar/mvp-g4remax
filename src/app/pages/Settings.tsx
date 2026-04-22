import { 
  User, 
  Bell, 
  Lock, 
  Globe, 
  CreditCard, 
  Save, 
  Camera, 
  Check,
  Layout,
  Mail,
  Smartphone,
  ChevronRight
} from "lucide-react";
import { useState } from 'react';
import { toast } from 'sonner';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const sections = [
  { id: 'profile', label: 'Perfil', icon: User },
  { id: 'notifications', label: 'Notificações', icon: Bell },
  { id: 'security', label: 'Segurança', icon: Lock },
  { id: 'billing', label: 'Faturamento', icon: CreditCard },
  { id: 'integrations', label: 'Integrações', icon: Globe },
];

export function Settings() {
  const [activeSection, setActiveSection] = useState('profile');
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Configurações salvas com sucesso!");
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Configurações</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-medium">Gerencie sua conta e preferências do sistema.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? (
             <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
             <Save className="w-4 h-4" />
          )}
          Salvar Alterações
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 flex-1">
        {/* Sidebar */}
        <div className="w-full lg:w-64 space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all group",
                activeSection === section.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <div className="flex items-center gap-3">
                <section.icon className={cn("w-5 h-5", activeSection === section.id ? "text-indigo-200" : "text-slate-400 group-hover:text-slate-600")} />
                {section.label}
              </div>
              <ChevronRight className={cn("w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity", activeSection === section.id && "opacity-100")} />
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-8">
           {activeSection === 'profile' && (
             <div className="max-w-3xl space-y-8 animate-in fade-in duration-300">
                <div className="flex items-start gap-8">
                   <div className="relative group">
                      <div className="w-24 h-24 rounded-2xl bg-slate-100 flex items-center justify-center text-3xl font-bold text-slate-400 border-2 border-dashed border-slate-200 transition-colors group-hover:border-indigo-400">
                         JD
                      </div>
                      <button className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg border border-slate-100 text-slate-500 hover:text-indigo-600 transition-colors">
                         <Camera className="w-4 h-4" />
                      </button>
                   </div>
                   <div className="space-y-1">
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight">Foto de Perfil</h3>
                      <p className="text-sm text-slate-500 font-medium">Recomendado: JPG ou PNG de pelo menos 400x400px</p>
                      <div className="flex gap-2 mt-3">
                         <button className="text-xs font-bold text-indigo-600 px-3 py-1.5 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">Carregar nova</button>
                         <button className="text-xs font-bold text-rose-600 px-3 py-1.5 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors">Remover</button>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Nome Completo</label>
                      <input 
                        type="text" 
                        defaultValue="John Doe" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium" 
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">E-mail Profissional</label>
                      <input 
                        type="email" 
                        defaultValue="john@example.com" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium" 
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Cargo / Título</label>
                      <input 
                        type="text" 
                        defaultValue="Gerente Comercial" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium" 
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Telefone / WhatsApp</label>
                      <input 
                        type="text" 
                        defaultValue="+55 (11) 98765-4321" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium" 
                      />
                   </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                   <h4 className="font-bold text-slate-900 tracking-tight">Preferências de Visualização</h4>
                   <div className="grid grid-cols-2 gap-4">
                      <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-indigo-600 bg-indigo-50 transition-all">
                         <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                            <Layout className="w-5 h-5" />
                         </div>
                         <div className="text-left">
                            <p className="text-sm font-bold text-indigo-900">Modo Compacto</p>
                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Ativado</p>
                         </div>
                      </button>
                      <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-slate-100 hover:border-slate-200 transition-all">
                         <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center text-slate-500">
                            <Globe className="w-5 h-5" />
                         </div>
                         <div className="text-left">
                            <p className="text-sm font-bold text-slate-900">Modo Dark</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Desativado</p>
                         </div>
                      </button>
                   </div>
                </div>
             </div>
           )}

           {activeSection !== 'profile' && (
             <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 border border-slate-100">
                   {(() => { const s = sections.find(s => s.id === activeSection); return s ? <s.icon className="w-8 h-8" /> : null; })()}
                </div>
                <div>
                   <h3 className="text-lg font-bold text-slate-900">Seção {sections.find(s => s.id === activeSection)?.label}</h3>
                   <p className="text-slate-500 max-w-xs mx-auto">Esta seção está em desenvolvimento e estará disponível em breve na versão completa do G4Remax CRM.</p>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}