import { useNavigate } from "react-router";
import { useState } from "react";
import {
  X,
  Mail,
  MessageSquare,
  Plus,
  Calendar,
  FileText,
  User,
  Home,
  FolderOpen,
  Pencil,
  Check,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface LeadTask {
  id: string;
  title: string;
  value: string;
  contact: string;
  source: string;
  consultor: string;
  date?: string;
}

// ─── Editable field ───────────────────────────────────────────────────────────
function EditableField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  const commit = () => {
    onChange(draft.trim() || value);
    setEditing(false);
  };

  return (
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
        {label}
      </p>
      {editing ? (
        <div className="flex items-center gap-1.5">
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
              if (e.key === "Escape") { setDraft(value); setEditing(false); }
            }}
            className="flex-1 text-sm font-bold text-slate-800 bg-slate-50 border border-indigo-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 min-w-0"
          />
          <button
            onClick={commit}
            className="p-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shrink-0"
          >
            <Check className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => { setDraft(value); setEditing(true); }}
        >
          <p className="text-sm font-bold text-slate-800">{value}</p>
          <Pencil className="w-3 h-3 text-slate-300 group-hover:text-indigo-500 transition-colors opacity-0 group-hover:opacity-100" />
        </div>
      )}
    </div>
  );
}

// ─── Section card ─────────────────────────────────────────────────────────────
function SectionCard({
  title,
  icon,
  extra,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  extra?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-800">
          {icon}
          <span className="font-bold text-sm">{title}</span>
        </div>
        {extra}
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export function LeadDetails({ lead, onClose }: { lead: LeadTask; onClose: () => void }) {
  const initials = lead.contact.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  const navigate = useNavigate();

  // Dados do cliente
  const [clienteNome, setClienteNome] = useState(lead.contact);
  const [clienteEmail, setClienteEmail] = useState(
    `${lead.contact.toLowerCase().replace(/[\s.]/g, ".")}@email.com`
  );
  const [clienteNumero, setClienteNumero] = useState("+351 912 345 678");

  // Interesse
  const [interesseTipo, setInteresseTipo] = useState("T3");
  const [interesseZona, setInteresseZona] = useState("Lisboa (preferência metro)");
  const [interesseQuando, setInteresseQuando] = useState("3-6 meses");

  // Histórico
  const [noteText, setNoteText] = useState("");
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [historico, setHistorico] = useState([
    {
      id: 1,
      title: `Lead entrou via ${lead.source}`,
      subtitle: `Campanha: Lisboa T3 Primavera 2025\nFormulário preenchido automaticamente`,
      date: lead.date ? `${lead.date} · 09:20` : "11/04/2025 · 09:20",
    },
    {
      id: 2,
      title: `${lead.consultor} adicionou nota:`,
      subtitle: `"Cliente procura imóvel na zona de Lisboa. Orçamento confirmado em ${lead.value}."`,
      date: lead.date ? `${lead.date} · 09:35` : "14/04/2025 · 09:35",
    },
  ]);

  const addNote = () => {
    if (!noteText.trim()) return;
    const now = new Date();
    const dateStr = now.toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit", year: "numeric" });
    const timeStr = now.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
    setHistorico((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: `${lead.consultor} adicionou nota:`,
        subtitle: `"${noteText.trim()}"`,
        date: `${dateStr} · ${timeStr}`,
      },
    ]);
    setNoteText("");
    setShowNoteInput(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 backdrop-blur-sm overflow-y-auto py-6">
      <div className="w-full max-w-5xl mx-4 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">

        {/* ── Top Header ── */}
        <div className="px-7 pt-6 pb-4 border-b border-slate-100">
          <div className="flex items-start justify-between gap-4">
            {/* Avatar + name */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-lg shrink-0 shadow">
                {initials}
              </div>
              <div>
                <h2 className="font-black text-slate-900 text-xl leading-tight">{clienteNome}</h2>
                <p className="text-sm text-slate-500 font-medium mt-0.5">
                  {clienteEmail}
                  <span className="mx-2 text-slate-300">•</span>
                  {clienteNumero}
                </p>
              </div>
            </div>

            {/* Action buttons + close */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => { onClose(); navigate("/mensagens"); }}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow shadow-indigo-200"
              >
                <MessageSquare className="w-4 h-4" />
                Mensagem
              </button>
              <button
                onClick={() => { onClose(); navigate("/email"); }}
                className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </button>
              <button
                onClick={() => { onClose(); navigate("/tasks"); }}
                className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Agendar visita
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors border border-transparent hover:border-slate-200 ml-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Meta strip */}
          <div className="grid grid-cols-3 gap-6 mt-5 pt-4 border-t border-slate-100">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Consultor</p>
              <p className="text-sm font-bold text-slate-800">{lead.consultor}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Origem</p>
              <p className="text-sm font-bold text-slate-800">{lead.source}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Data de Entrada</p>
              <p className="text-sm font-bold text-slate-800">
                {lead.date ? `${lead.date} · 09:20` : "14/04/2025 · 09:20"}
              </p>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-6 bg-slate-50/50">

          {/* LEFT: Histórico */}
          <div>
            <SectionCard
              title="Histórico de Interações"
              icon={<MessageSquare className="w-4 h-4 text-slate-500" />}
              extra={
                <button
                  onClick={() => setShowNoteInput((v) => !v)}
                  className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Nota
                </button>
              }
            >
              {showNoteInput && (
                <div className="mb-4">
                  <textarea
                    autoFocus
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Escreva uma nota sobre este lead..."
                    rows={3}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none"
                  />
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => { setShowNoteInput(false); setNoteText(""); }}
                      className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={addNote}
                      className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors"
                    >
                      Guardar nota
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {historico.map((event) => (
                  <div key={event.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 mt-1 shrink-0" />
                      <div className="flex-1 w-px bg-slate-200 mt-1" />
                    </div>
                    <div className="pb-4 flex-1">
                      <p className="text-sm font-bold text-slate-800">{event.title}</p>
                      <p className="text-sm text-slate-500 mt-0.5 whitespace-pre-line leading-relaxed">{event.subtitle}</p>
                      <p className="text-[11px] text-slate-400 font-medium mt-1">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* RIGHT: Dados do Cliente + Interesse + Documentos */}
          <div className="space-y-4">

            {/* Dados do Cliente */}
            <SectionCard
              title="Dados do Cliente"
              icon={<User className="w-4 h-4 text-slate-500" />}
            >
              <div className="space-y-4">
                <EditableField label="Nome" value={clienteNome} onChange={setClienteNome} />
                <EditableField label="Email" value={clienteEmail} onChange={setClienteEmail} />
                <EditableField label="Número" value={clienteNumero} onChange={setClienteNumero} />
              </div>
            </SectionCard>

            {/* Interesse */}
            <SectionCard
              title="Interesse"
              icon={<Home className="w-4 h-4 text-slate-500" />}
            >
              <div className="space-y-4">
                <EditableField label="Tipo" value={interesseTipo} onChange={setInteresseTipo} />
                <EditableField label="Zona" value={interesseZona} onChange={setInteresseZona} />
                <EditableField label="Quando pretendem realizar a compra" value={interesseQuando} onChange={setInteresseQuando} />
              </div>
            </SectionCard>

            {/* Documentos */}
            <SectionCard
              title="Documentos"
              icon={<FileText className="w-4 h-4 text-slate-500" />}
              extra={
                <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Adicionar
                </button>
              }
            >
              <div className="flex flex-col items-center justify-center py-6 text-slate-300">
                <FolderOpen className="w-10 h-10 mb-2" />
                <p className="text-sm font-medium text-slate-400">Nenhum documento carregado</p>
              </div>
            </SectionCard>

          </div>
        </div>
      </div>
    </div>
  );
}