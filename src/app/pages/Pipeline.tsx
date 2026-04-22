import { useState, useRef, useEffect } from 'react';
import {
  Plus,
  Search,
  ChevronDown,
  Mail,
  DollarSign,
  MessageSquare,
  Users,
  Activity,
  TrendingUp,
  Target,
  GitMerge,
  X,
  Check,
  ChevronRight,
  Trash2,
  Edit2,
  SlidersHorizontal,
  GripVertical,
  Circle,
  Calendar,
} from "lucide-react";
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { LeadDetails } from "../components/LeadDetails";
import { useNavigate } from 'react-router';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface Column {
  id: string;
  title: string;
  color: string;
  accent: string;
}

interface Task {
  id: string;
  columnId: string;
  title: string;
  value: string;
  contact: string;
  date: string;
  source: string;
  consultor: string;
}

interface PipelineData {
  id: string;
  name: string;
  columns: Column[];
  tasks: Task[];
}

// ─── Color palette ─────────────────────────────────────────────────────────────
const COLOR_OPTIONS = [
  { label: 'Azul',     border: 'border-blue-500',    accent: 'text-blue-500',    bg: 'bg-blue-500' },
  { label: 'Âmbar',   border: 'border-amber-500',   accent: 'text-amber-500',   bg: 'bg-amber-500' },
  { label: 'Índigo',  border: 'border-indigo-500',  accent: 'text-indigo-500',  bg: 'bg-indigo-500' },
  { label: 'Verde',   border: 'border-emerald-500', accent: 'text-emerald-500', bg: 'bg-emerald-500' },
  { label: 'Rosa',    border: 'border-rose-500',    accent: 'text-rose-500',    bg: 'bg-rose-500' },
  { label: 'Roxo',    border: 'border-purple-500',  accent: 'text-purple-500',  bg: 'bg-purple-500' },
  { label: 'Laranja', border: 'border-orange-500',  accent: 'text-orange-500',  bg: 'bg-orange-500' },
  { label: 'Ciano',   border: 'border-cyan-500',    accent: 'text-cyan-500',    bg: 'bg-cyan-500' },
];

// ─── Helper: icon per column ──────────────────────────────────────────────────
function getIconForColumn(col: Column) {
  const a = col?.accent ?? '';
  if (!a) return <Circle className="w-4 h-4 text-slate-400" />;
  if (a.includes('blue'))    return <Users className={`w-4 h-4 ${a}`} />;
  if (a.includes('amber'))   return <Activity className={`w-4 h-4 ${a}`} />;
  if (a.includes('indigo'))  return <DollarSign className={`w-4 h-4 ${a}`} />;
  if (a.includes('emerald')) return <TrendingUp className={`w-4 h-4 ${a}`} />;
  if (a.includes('rose'))    return <Target className={`w-4 h-4 ${a}`} />;
  if (a.includes('purple'))  return <GitMerge className={`w-4 h-4 ${a}`} />;
  if (a.includes('orange'))  return <Circle className={`w-4 h-4 ${a}`} />;
  if (a.includes('cyan'))    return <Activity className={`w-4 h-4 ${a}`} />;
  return <Circle className="w-4 h-4 text-slate-400" />;
}

// ─── Static data ──────────────────────────────────────────────────────────────
const DEFAULT_COLUMNS: Column[] = [
  { id: 'leads',       title: 'Novos Leads',  color: 'border-blue-500',    accent: 'text-blue-500' },
  { id: 'qualify',     title: 'Qualificação', color: 'border-amber-500',   accent: 'text-amber-500' },
  { id: 'proposal',    title: 'Proposta',     color: 'border-indigo-500',  accent: 'text-indigo-500' },
  { id: 'negotiation', title: 'Negociação',   color: 'border-emerald-500', accent: 'text-emerald-500' },
  { id: 'closing',     title: 'Fechamento',   color: 'border-rose-500',    accent: 'text-rose-500' },
];

const INITIAL_PIPELINES: PipelineData[] = [
  {
    id: 'pipeline-1',
    name: 'Residencial Lisboa',
    columns: DEFAULT_COLUMNS,
    tasks: [
      { id: '1', columnId: 'leads',       title: 'Tech Solutions Corp', value: '€ 15.000', contact: 'Ana Clara',   date: '20 Abr', source: 'Google Ads', consultor: 'Carlos Lima' },
      { id: '2', columnId: 'leads',       title: 'Inova Digital',       value: '€ 8.500',  contact: 'Marcus V.',  date: '21 Abr', source: 'Indicação',  consultor: 'Ana Silva' },
      { id: '3', columnId: 'qualify',     title: 'Studio Criativo',     value: '€ 12.000', contact: 'Bia Lima',   date: '19 Abr', source: 'LinkedIn',   consultor: 'Carlos Lima' },
      { id: '4', columnId: 'proposal',    title: 'Global Logistics',    value: '€ 45.000', contact: 'Ricardo S.', date: '18 Abr', source: 'Direto',     consultor: 'João Pereira' },
      { id: '5', columnId: 'negotiation', title: 'Retail Tech',         value: '€ 22.000', contact: 'Carla Dias', date: '15 Abr', source: 'Social',     consultor: 'Ana Silva' },
      { id: '6', columnId: 'leads',       title: 'Mega Store',          value: '€ 5.400',  contact: 'João P.',    date: '22 Abr', source: 'E-mail',     consultor: 'João Pereira' },
    ],
  },
  {
    id: 'pipeline-2',
    name: 'Comercial Porto',
    columns: DEFAULT_COLUMNS,
    tasks: [
      { id: '7', columnId: 'leads',   title: 'MedTech Inovação',   value: '€ 30.000', contact: 'Sofia R.', date: '17 Abr', source: 'Direto',    consultor: 'Carlos Lima' },
      { id: '8', columnId: 'qualify', title: 'EduSoft Plataforma', value: '€ 18.000', contact: 'Pedro M.', date: '16 Abr', source: 'Indicação', consultor: 'Ana Silva' },
      { id: '9', columnId: 'closing', title: 'FinTech Capital',    value: '€ 90.000', contact: 'Luisa T.', date: '14 Abr', source: 'LinkedIn',  consultor: 'João Pereira' },
    ],
  },
];

const ALL_CONSULTORES = ['Carlos Lima', 'Ana Silva', 'João Pereira'];
const ALL_ORIGENS = ['Google Ads', 'Indicação', 'LinkedIn', 'Direto', 'Social', 'E-mail'];

// ─── Draggable Card ───────────────────────────────────────────────────────────
function DraggableCard({ task, moveTask, onClick }: { task: Task; moveTask: (id: string, col: string) => void; onClick: () => void }) {
  const [{ isDragging }, drag] = useDrag({
    type: 'TASK',
    item: { id: task.id },
    collect: (monitor) => ({ isDragging: !!monitor.isDragging() }),
  });
  const navigate = useNavigate();

  return (
    <div
      ref={drag as any}
      onClick={onClick}
      className={cn(
        "bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group",
        isDragging && "opacity-40 grayscale blur-[1px]"
      )}
    >
      {/* Lead name as primary */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-[11px] font-bold text-slate-600 border border-slate-200 shrink-0">
          {task.contact.split(' ').map((n: string) => n[0]).join('')}
        </div>
        <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight text-sm">{task.contact}</h4>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm font-black text-slate-900">{task.value}</span>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{task.source}</span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-[9px] font-bold text-indigo-600 border border-indigo-100">
            {task.consultor.split(' ').map(n => n[0]).join('')}
          </div>
          <span className="text-[11px] font-medium text-slate-500">{task.consultor}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); navigate('/mensagens'); }}
            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 transition-colors"
            title="Mensagem WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate('/email'); }}
            className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
            title="Email"
          >
            <Mail className="w-3.5 h-3.5 text-blue-600" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate('/tasks'); }}
            className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
            title="Agendar visita"
          >
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Droppable Column ─────────────────────────────────────────────────────────
function DroppableColumn({ column, tasks, moveTask, onCardClick }: { column: Column; tasks: Task[]; moveTask: any; onCardClick: any }) {
  const [{ isOver }, drop] = useDrop({
    accept: 'TASK',
    drop: (item: { id: string }) => moveTask(item.id, column.id),
    collect: (monitor) => ({ isOver: !!monitor.isOver() }),
  });
  const total = tasks.reduce((acc, t) => acc + parseInt(t.value.replace(/\D/g, '')), 0);

  return (
    <div
      ref={drop as any}
      className={cn(
        "flex flex-col w-[280px] shrink-0 h-full rounded-2xl bg-slate-50/60 border border-transparent transition-all",
        isOver && "bg-indigo-50/60 border-indigo-200 shadow-inner"
      )}
    >
      <div className={cn("px-4 pt-4 pb-3 border-t-4 rounded-t-2xl", column.color)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getIconForColumn(column)}
            <h3 className="font-bold text-slate-800 text-sm">{column.title}</h3>
            <span className="bg-white px-2 py-0.5 rounded-lg text-xs font-bold text-slate-500 border border-slate-200 shadow-sm">{tasks.length}</span>
          </div>
          <button className="p-1.5 hover:bg-white rounded-lg text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs font-bold text-slate-400 mt-1">€ {total.toLocaleString('pt-PT')}</p>
      </div>

      <div className="flex-1 space-y-3 p-3 overflow-y-auto custom-scrollbar">
        {tasks.map((task) => (
          <DraggableCard key={task.id} task={task} moveTask={moveTask} onClick={() => onCardClick(task)} />
        ))}
        {tasks.length === 0 && !isOver && (
          <div className="h-28 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 p-4 text-center gap-2">
            <Plus className="w-5 h-5" />
            <p className="text-xs font-medium">Arraste ou adicione lead</p>
          </div>
        )}
        {isOver && (
          <div className="h-28 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50 flex items-center justify-center">
            <p className="text-xs font-bold text-indigo-500">Soltar aqui</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Stage row editor (inside modal) ─────────────────────────────────────────
interface StageRow { id: string; title: string; color: string; accent: string; }

function StageItem({
  stage, index, total, onChange, onRemove, onMove,
}: {
  stage: StageRow; index: number; total: number;
  onChange: (idOrSpecial: string, value: string) => void;
  onRemove: (id: string) => void;
  onMove: (from: number, to: number) => void;
}) {
  const [showColors, setShowColors] = useState(false);
  const colorRef = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag, dragPreview] = useDrag({
    type: 'STAGE_ROW',
    item: { index },
    collect: m => ({ isDragging: !!m.isDragging() }),
  });
  const [, drop] = useDrop({
    accept: 'STAGE_ROW',
    hover: (item: { index: number }) => {
      if (item.index !== index) { onMove(item.index, index); item.index = index; }
    },
  });

  useEffect(() => {
    function handleOut(e: MouseEvent) {
      if (colorRef.current && !colorRef.current.contains(e.target as Node)) setShowColors(false);
    }
    document.addEventListener('mousedown', handleOut);
    return () => document.removeEventListener('mousedown', handleOut);
  }, []);

  const colorOpt = COLOR_OPTIONS.find(c => c.border === stage.color) ?? COLOR_OPTIONS[0];

  return (
    <div ref={drop as any} className={cn("transition-opacity", isDragging && "opacity-30")}>
      <div ref={dragPreview as any} className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2.5 group hover:border-slate-300 transition-colors">
        <button ref={drag as any} className="text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing shrink-0 touch-none">
          <GripVertical className="w-4 h-4" />
        </button>
        <div ref={colorRef} className="relative shrink-0">
          <button
            onClick={() => setShowColors(v => !v)}
            title={colorOpt.label}
            className={cn("w-6 h-6 rounded-full border-2 border-white shadow ring-2 ring-slate-200 transition-transform hover:scale-110", colorOpt.bg)}
          />
          {showColors && (
            <div className="absolute left-0 top-full mt-1.5 z-50 bg-white border border-slate-200 rounded-2xl shadow-xl p-2.5 grid grid-cols-4 gap-1.5 w-[148px]">
              {COLOR_OPTIONS.map(c => (
                <button
                  key={c.border}
                  title={c.label}
                  onClick={() => { onChange(stage.id + '__color', c.border + '||' + c.accent); setShowColors(false); }}
                  className={cn("w-7 h-7 rounded-full border-2 transition-transform hover:scale-110", c.bg, stage.color === c.border ? "border-slate-800 scale-110" : "border-white shadow")}
                />
              ))}
            </div>
          )}
        </div>
        <input
          value={stage.title}
          onChange={e => onChange(stage.id, e.target.value)}
          placeholder="Nome da etapa..."
          className="flex-1 text-sm font-semibold text-slate-700 bg-transparent focus:outline-none placeholder:text-slate-300"
        />
        <span className="text-[10px] font-black text-slate-300 w-5 text-center shrink-0">{index + 1}</span>
        {total > 1 && (
          <button onClick={() => onRemove(stage.id)} className="p-1 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-colors shrink-0">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

// ─── New Pipeline Modal ───────────────────────────────────────────────────────
function NewPipelineModal({ onClose, onCreate }: {
  onClose: () => void;
  onCreate: (name: string, columns: Column[]) => void;
}) {
  const [name, setName] = useState('');
  const [useDefault, setUseDefault] = useState(true);
  const [stages, setStages] = useState<StageRow[]>([
    { id: 's1', title: 'Novos Leads',  color: 'border-blue-500',    accent: 'text-blue-500' },
    { id: 's2', title: 'Qualificação', color: 'border-amber-500',   accent: 'text-amber-500' },
    { id: 's3', title: 'Proposta',     color: 'border-indigo-500',  accent: 'text-indigo-500' },
    { id: 's4', title: 'Negociação',   color: 'border-emerald-500', accent: 'text-emerald-500' },
    { id: 's5', title: 'Fechamento',   color: 'border-rose-500',    accent: 'text-rose-500' },
  ]);

  const handleChange = (idOrSpecial: string, value: string) => {
    if (idOrSpecial.endsWith('__color')) {
      const stageId = idOrSpecial.replace('__color', '');
      const [border, accent] = value.split('||');
      setStages(prev => prev.map(s => s.id === stageId ? { ...s, color: border, accent } : s));
    } else {
      setStages(prev => prev.map(s => s.id === idOrSpecial ? { ...s, title: value } : s));
    }
  };

  const handleRemove = (id: string) => setStages(prev => prev.filter(s => s.id !== id));

  const handleMove = (from: number, to: number) => {
    setStages(prev => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const handleAddStage = () => {
    const nextColor = COLOR_OPTIONS[stages.length % COLOR_OPTIONS.length];
    setStages(prev => [...prev, { id: `s${Date.now()}`, title: '', color: nextColor.border, accent: nextColor.accent }]);
  };

  const handleCreate = () => {
    if (!name.trim()) return;
    const cols: Column[] = useDefault
      ? DEFAULT_COLUMNS
      : stages.filter(s => s.title.trim()).map(s => ({
          id: s.id,
          title: s.title.trim(),
          color: s.color,
          accent: s.accent,
        }));
    onCreate(name.trim(), cols);
  };

  const canCreate = name.trim() && (useDefault || stages.some(s => s.title.trim()));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
              <GitMerge className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Nova Pipeline</h3>
              <p className="text-xs text-slate-500">Configure o nome e as etapas do funil</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-7 py-5 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Nome da Pipeline</label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ex: Residencial Cascais, Comercial Lisboa..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">Etapas do Funil</label>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setUseDefault(true)}
                className={cn(
                  "flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all",
                  useDefault ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                )}
              >
                Etapas padrão
              </button>
              <button
                onClick={() => setUseDefault(false)}
                className={cn(
                  "flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all",
                  !useDefault ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                )}
              >
                Personalizar etapas
              </button>
            </div>

            {useDefault ? (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2.5">
                {DEFAULT_COLUMNS.map((col, i) => {
                  const opt = COLOR_OPTIONS.find(c => c.border === col.color) ?? COLOR_OPTIONS[0];
                  return (
                    <div key={col.id} className="flex items-center gap-3">
                      <div className={cn("w-2.5 h-2.5 rounded-full shrink-0", opt.bg)} />
                      <span className="text-sm font-semibold text-slate-700">{col.title}</span>
                      <span className="text-[11px] text-slate-400 ml-auto">Etapa {i + 1}</span>
                    </div>
                  );
                })}
                <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-100 mt-2">
                  Selecione "Personalizar etapas" para criar etapas diferentes.
                </p>
              </div>
            ) : (
              <DndProvider backend={HTML5Backend}>
                <div className="space-y-2">
                  {stages.map((stage, index) => (
                    <StageItem
                      key={stage.id}
                      stage={stage}
                      index={index}
                      total={stages.length}
                      onChange={handleChange}
                      onRemove={handleRemove}
                      onMove={handleMove}
                    />
                  ))}
                  <button
                    onClick={handleAddStage}
                    className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-slate-200 rounded-xl text-sm font-bold text-slate-400 hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50/40 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar etapa
                  </button>
                  <p className="text-[11px] text-slate-400 text-center">
                    Arraste para reordenar · Clique na bolinha para mudar a cor
                  </p>
                </div>
              </DndProvider>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-7 py-5 border-t border-slate-100 shrink-0">
          <button onClick={onClose} className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            Cancelar
          </button>
          <button
            onClick={handleCreate}
            disabled={!canCreate}
            className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-100"
          >
            Criar Pipeline
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Filter Panel ─────────────────────────────────────────────────────────────
function FilterPanel({
  open, onClose, filterConsultor, setFilterConsultor, filterOrigem, setFilterOrigem, onClear,
}: {
  open: boolean; onClose: () => void;
  filterConsultor: string; setFilterConsultor: (v: string) => void;
  filterOrigem: string; setFilterOrigem: (v: string) => void;
  onClear: () => void;
}) {
  if (!open) return null;
  return (
    <div className="absolute right-0 top-full mt-2 z-40 bg-white border border-slate-200 rounded-2xl shadow-xl w-72 p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-slate-800 text-sm">Filtros</h4>
        <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Consultor</label>
          <select
            value={filterConsultor}
            onChange={e => setFilterConsultor(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none text-slate-700"
          >
            <option value="">Todos os consultores</option>
            {ALL_CONSULTORES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Origem</label>
          <select
            value={filterOrigem}
            onChange={e => setFilterOrigem(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none text-slate-700"
          >
            <option value="">Todas as origens</option>
            {ALL_ORIGENS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="flex gap-2 mt-5">
        <button onClick={onClear} className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors">
          Limpar
        </button>
        <button onClick={onClose} className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors">
          Aplicar
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function Pipeline() {
  const [pipelines, setPipelines] = useState<PipelineData[]>(INITIAL_PIPELINES);
  const [activePipelineId, setActivePipelineId] = useState(INITIAL_PIPELINES[0].id);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [showNewPipeline, setShowNewPipeline] = useState(false);
  const [showPipelineSelector, setShowPipelineSelector] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchName, setSearchName] = useState('');
  const [filterConsultor, setFilterConsultor] = useState('');
  const [filterOrigem, setFilterOrigem] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  const selectorRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  const activePipeline = pipelines.find(p => p.id === activePipelineId) ?? pipelines[0];
  const activeFiltersCount = [filterConsultor, filterOrigem].filter(Boolean).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (selectorRef.current && !selectorRef.current.contains(e.target as Node)) setShowPipelineSelector(false);
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) setShowFilters(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const moveTask = (id: string, toColumn: string) => {
    setPipelines(prev => prev.map(p =>
      p.id === activePipelineId
        ? { ...p, tasks: p.tasks.map(t => t.id === id ? { ...t, columnId: toColumn } : t) }
        : p
    ));
  };

  const handleCreatePipeline = (name: string, columns: Column[]) => {
    const newPipeline: PipelineData = {
      id: `pipeline-${Date.now()}`,
      name,
      columns,
      tasks: [],
    };
    setPipelines(prev => [...prev, newPipeline]);
    setActivePipelineId(newPipeline.id);
    setShowNewPipeline(false);
    setShowPipelineSelector(false);
  };

  const handleDeletePipeline = (id: string) => {
    if (pipelines.length === 1) return;
    const remaining = pipelines.filter(p => p.id !== id);
    setPipelines(remaining);
    if (activePipelineId === id) setActivePipelineId(remaining[0].id);
  };

  const handleRenamePipeline = (id: string, newName: string) => {
    setPipelines(prev => prev.map(p => p.id === id ? { ...p, name: newName } : p));
    setRenamingId(null);
  };

  const filteredTasks = activePipeline.tasks.filter(t => {
    const matchName = searchName === '' || t.title.toLowerCase().includes(searchName.toLowerCase()) || t.contact.toLowerCase().includes(searchName.toLowerCase());
    const matchConsultor = filterConsultor === '' || t.consultor === filterConsultor;
    const matchOrigem = filterOrigem === '' || t.source === filterOrigem;
    return matchName && matchConsultor && matchOrigem;
  });

  return (
    <div className="h-full flex flex-col gap-5">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Pipeline selector */}
          <div ref={selectorRef} className="relative">
            <button
              onClick={() => setShowPipelineSelector(v => !v)}
              className="flex items-center gap-2.5 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-300 transition-all"
            >
              <GitMerge className="w-4 h-4 text-indigo-600" />
              <span className="font-bold text-slate-800 text-sm">{activePipeline.name}</span>
              <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", showPipelineSelector && "rotate-180")} />
            </button>

            {showPipelineSelector && (
              <div className="absolute left-0 top-full mt-2 z-40 bg-white border border-slate-200 rounded-2xl shadow-xl w-72 overflow-hidden">
                <div className="p-3 border-b border-slate-100">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-2">Minhas Pipelines</p>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {pipelines.map(p => (
                    <div key={p.id} className={cn("flex items-center gap-2 px-3 py-2.5 hover:bg-slate-50 transition-colors group", p.id === activePipelineId && "bg-indigo-50")}>
                      {renamingId === p.id ? (
                        <input
                          autoFocus
                          value={renameValue}
                          onChange={e => setRenameValue(e.target.value)}
                          onBlur={() => handleRenamePipeline(p.id, renameValue || p.name)}
                          onKeyDown={e => {
                            if (e.key === 'Enter') handleRenamePipeline(p.id, renameValue || p.name);
                            if (e.key === 'Escape') setRenamingId(null);
                          }}
                          className="flex-1 text-sm px-2 py-1 border border-indigo-300 rounded-lg focus:outline-none"
                          onClick={e => e.stopPropagation()}
                        />
                      ) : (
                        <button className="flex-1 flex items-center gap-2 text-left" onClick={() => { setActivePipelineId(p.id); setShowPipelineSelector(false); }}>
                          <GitMerge className={cn("w-4 h-4 shrink-0", p.id === activePipelineId ? "text-indigo-600" : "text-slate-400")} />
                          <span className={cn("text-sm font-semibold", p.id === activePipelineId ? "text-indigo-700" : "text-slate-700")}>{p.name}</span>
                          <span className="text-[11px] text-slate-400 ml-auto">{p.tasks.length} cards</span>
                          {p.id === activePipelineId && <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
                        </button>
                      )}
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={e => { e.stopPropagation(); setRenamingId(p.id); setRenameValue(p.name); }} className="p-1 hover:bg-slate-200 rounded-md text-slate-400 transition-colors">
                          <Edit2 className="w-3 h-3" />
                        </button>
                        {pipelines.length > 1 && (
                          <button onClick={e => { e.stopPropagation(); handleDeletePipeline(p.id); }} className="p-1 hover:bg-rose-100 rounded-md text-slate-400 hover:text-rose-500 transition-colors">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-slate-100">
                  <button
                    onClick={() => { setShowNewPipeline(true); setShowPipelineSelector(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all"
                  >
                    <Plus className="w-4 h-4" /> Nova Pipeline
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Stage breadcrumb */}
          <div className="hidden lg:flex items-center gap-1 text-slate-300">
            <ChevronRight className="w-4 h-4" />
          </div>
          <div className="hidden lg:flex items-center gap-1 flex-wrap">
            {activePipeline.columns.map((col, i) => {
              const opt = COLOR_OPTIONS.find(c => c.border === col.color);
              return (
                <span key={col.id} className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                  {opt && <span className={cn("w-2 h-2 rounded-full shrink-0", opt.bg)} />}
                  {col.title}
                  {i < activePipeline.columns.length - 1 && <span className="text-slate-300 ml-1">›</span>}
                </span>
              );
            })}
          </div>
        </div>

        {/* Search + Filters + New */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchName}
              onChange={e => setSearchName(e.target.value)}
              placeholder="Buscar por nome..."
              className="pl-10 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-52 transition-all"
            />
            {searchName && (
              <button onClick={() => setSearchName('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div ref={filterRef} className="relative">
            <button
              onClick={() => setShowFilters(v => !v)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-semibold transition-colors",
                activeFiltersCount > 0 ? "bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
              {activeFiltersCount > 0 && (
                <span className="bg-white text-indigo-600 text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[18px] text-center leading-none">{activeFiltersCount}</span>
              )}
            </button>
            <FilterPanel
              open={showFilters} onClose={() => setShowFilters(false)}
              filterConsultor={filterConsultor} setFilterConsultor={setFilterConsultor}
              filterOrigem={filterOrigem} setFilterOrigem={setFilterOrigem}
              onClear={() => { setFilterConsultor(''); setFilterOrigem(''); }}
            />
          </div>

          <button
            onClick={() => setShowNewPipeline(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            <Plus className="w-4 h-4" /> Nova Pipeline
          </button>
        </div>
      </div>

      {/* Active filter chips */}
      {(filterConsultor || filterOrigem || searchName) && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-500">Filtros ativos:</span>
          {searchName && (
            <span className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold px-3 py-1 rounded-full">
              Nome: "{searchName}" <button onClick={() => setSearchName('')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {filterConsultor && (
            <span className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold px-3 py-1 rounded-full">
              Consultor: {filterConsultor} <button onClick={() => setFilterConsultor('')}><X className="w-3 h-3" /></button>
            </span>
          )}
          {filterOrigem && (
            <span className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold px-3 py-1 rounded-full">
              Origem: {filterOrigem} <button onClick={() => setFilterOrigem('')}><X className="w-3 h-3" /></button>
            </span>
          )}
          <button onClick={() => { setSearchName(''); setFilterConsultor(''); setFilterOrigem(''); }} className="text-xs font-bold text-rose-500 hover:underline">
            Limpar tudo
          </button>
        </div>
      )}

      {/* ── Kanban Board ── */}
      <DndProvider backend={HTML5Backend}>
        <div className="flex-1 overflow-x-auto pb-4 custom-scrollbar">
          <div className="flex gap-5 h-full min-w-max">
            {activePipeline.columns.map((column) => (
              <DroppableColumn
                key={column.id}
                column={column}
                tasks={filteredTasks.filter(t => t.columnId === column.id)}
                moveTask={moveTask}
                onCardClick={(lead: any) => setSelectedLead(lead)}
              />
            ))}
          </div>
        </div>
      </DndProvider>

      {showNewPipeline && (
        <NewPipelineModal onClose={() => setShowNewPipeline(false)} onCreate={handleCreatePipeline} />
      )}
      {selectedLead && <LeadDetails lead={selectedLead} onClose={() => setSelectedLead(null)} />}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { height: 6px; width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}</style>
    </div>
  );
}