import { useState } from "react";
import {
  Mail,
  Send,
  Inbox,
  RefreshCw,
  Plus,
  Search,
  X,
  CheckCircle,
  Star,
  Paperclip,
  Info,
  ArrowLeft,
  WifiOff,
} from "lucide-react";

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const MOCK_EMAILS = [
  {
    id: 1,
    from: "Ana Clara",
    email: "ana.clara@email.com",
    subject: "Interesse em imóvel T3 - Lisboa",
    preview: "Bom dia, gostaria de saber mais informações sobre o imóvel T3 na zona de Benfica que vi no vosso site...",
    date: "Hoje, 10:42",
    read: false,
    starred: false,
  },
  {
    id: 2,
    from: "Ricardo Santos",
    email: "r.santos@empresa.pt",
    subject: "Re: Proposta de arrendamento - Cascais",
    preview: "Obrigado pela proposta. Tenho algumas questões relativas ao contrato que gostaria de esclarecer...",
    date: "Hoje, 09:15",
    read: true,
    starred: true,
  },
  {
    id: 3,
    from: "Carla Dias",
    email: "carla.dias@gmail.com",
    subject: "Visita agendada para sábado",
    preview: "Confirmo a visita para sábado às 14h00. Pode enviar a morada exata do imóvel? Muito obrigada...",
    date: "Ontem, 18:30",
    read: true,
    starred: false,
  },
  {
    id: 4,
    from: "João Pereira",
    email: "joao.p@outlook.com",
    subject: "Documentação em falta",
    preview: "Conforme combinado, envio em anexo os documentos solicitados. Aguardo confirmação de receção...",
    date: "Ontem, 14:20",
    read: true,
    starred: false,
  },
  {
    id: 5,
    from: "Sofia Rodrigues",
    email: "sofia.r@hotmail.com",
    subject: "Novo lead - T2 Porto",
    preview: "Vi o vosso anúncio para o T2 no Porto. Gostaria de marcar uma visita para a próxima semana...",
    date: "18 Abr",
    read: false,
    starred: false,
  },
];

type EmailItem = typeof MOCK_EMAILS[0];
type Folder = "inbox" | "sent" | "starred";

function ComposeModal({ onClose, onSend }: { onClose: () => void; onSend: () => void }) {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    if (!to.trim() || !subject.trim()) return;
    setSending(true);
    setTimeout(() => { setSending(false); onSend(); onClose(); }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-6 pointer-events-none">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg pointer-events-auto flex flex-col" style={{ maxHeight: "80vh" }}>
        <div className="flex items-center justify-between px-5 py-4 bg-slate-800 rounded-t-2xl">
          <span className="text-sm font-bold text-white">Nova mensagem</span>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex flex-col flex-1 min-h-0">
          <div className="px-5 py-3 border-b border-slate-100">
            <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="Para" className="w-full text-sm text-slate-800 focus:outline-none placeholder:text-slate-400" />
          </div>
          <div className="px-5 py-3 border-b border-slate-100">
            <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Assunto" className="w-full text-sm text-slate-800 focus:outline-none placeholder:text-slate-400" />
          </div>
          <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Escreva a sua mensagem..." className="flex-1 px-5 py-4 text-sm text-slate-700 resize-none focus:outline-none min-h-[200px]" />
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
            <Paperclip className="w-4 h-4" />
          </button>
          <button
            onClick={handleSend}
            disabled={!to.trim() || !subject.trim() || sending}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {sending
              ? <><RefreshCw className="w-4 h-4 animate-spin" /><span>A enviar...</span></>
              : <><Send className="w-4 h-4" /><span>Enviar</span></>
            }
          </button>
        </div>
      </div>
    </div>
  );
}

function EmailView({ email, onBack }: { email: EmailItem; onBack: () => void }) {
  const initials = email.from.split(" ").map((n) => n[0]).join("");
  return (
    <div className="flex flex-col h-full">
      <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors mb-5">
        <ArrowLeft className="w-4 h-4" /><span>Voltar</span>
      </button>
      <div className="bg-white rounded-2xl p-6 flex-1">
        <h2 className="font-black text-slate-900 text-xl mb-4">{email.subject}</h2>
        <div className="flex items-center justify-between mb-6 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{initials}</div>
            <div>
              <p className="font-bold text-slate-800 text-sm">{email.from}</p>
              <p className="text-xs text-slate-400 font-medium">{email.email}</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-medium">{email.date}</p>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{email.preview} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p>
        <div className="mt-8 pt-6 border-t border-slate-100">
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all">
            <Send className="w-4 h-4" /><span>Responder</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const GmailLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export function Email() {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [emails, setEmails] = useState<EmailItem[]>(MOCK_EMAILS);
  const [search, setSearch] = useState("");
  const [selectedEmail, setSelectedEmail] = useState<EmailItem | null>(null);
  const [showCompose, setShowCompose] = useState(false);
  const [sentCount, setSentCount] = useState(0);
  const [activeFolder, setActiveFolder] = useState<Folder>("inbox");

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => { setConnecting(false); setConnected(true); }, 1500);
  };

  const toggleStar = (id: number) => {
    setEmails((prev) => prev.map((e) => e.id === id ? { ...e, starred: !e.starred } : e));
  };

  const markRead = (id: number) => {
    setEmails((prev) => prev.map((e) => e.id === id ? { ...e, read: true } : e));
  };

  const filteredEmails = emails.filter((e) => {
    const matchSearch = search === "" || e.from.toLowerCase().includes(search.toLowerCase()) || e.subject.toLowerCase().includes(search.toLowerCase());
    if (activeFolder === "starred") return matchSearch && e.starred;
    return matchSearch;
  });

  const unreadCount = emails.filter((e) => !e.read).length;

  if (!connected) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="font-black text-slate-900 text-2xl">Email</h1>
          <p className="text-sm text-slate-500 mt-1">Conecte a sua conta Gmail para enviar e receber emails diretamente no CRM.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Gmail</p>
                <p className="text-[11px] text-slate-400 font-medium">Google Workspace / Gmail pessoal</p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border border-slate-200">Não conectado</span>
          </div>

          <div className="p-10 flex flex-col items-center text-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-12 h-12">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
            <div>
              <p className="font-bold text-slate-800 text-lg">Ligar conta Gmail</p>
              <p className="text-sm text-slate-500 mt-1.5 max-w-sm">Autorize o acesso para enviar emails aos seus leads e clientes sem sair do CRM.</p>
            </div>
            <button
              onClick={handleConnect}
              disabled={connecting}
              className="flex items-center gap-3 bg-white border-2 border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold text-sm hover:border-slate-300 hover:bg-slate-50 transition-all shadow-sm disabled:opacity-70"
            >
              {connecting
                ? <><RefreshCw className="w-4 h-4 animate-spin text-slate-500" /><span>A autenticar com Google...</span></>
                : <><GmailLogo /><span>Continuar com Google</span></>
              }
            </button>
            <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 max-w-sm w-full text-left">
              <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700 leading-relaxed font-medium">O CRM apenas enviará emails em seu nome. Nenhum dado é partilhado externamente.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Send, title: "Envio direto", desc: "Envie emails aos leads a partir dos cards da Pipeline ou do perfil do cliente" },
            { icon: Inbox, title: "Caixa unificada", desc: "Veja as respostas dos leads diretamente no CRM, sem mudar de aba" },
            { icon: CheckCircle, title: "Templates", desc: "Use templates de email pré-definidos para agilizar o follow-up" },
          ].map((f) => (
            <div key={f.title} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center mb-3">
                <f.icon className="w-4 h-4 text-red-500" />
              </div>
              <p className="font-bold text-slate-800 text-sm mb-1">{f.title}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-black text-slate-900 text-2xl">Email</h1>
          <p className="text-sm text-slate-500 mt-0.5">Conta conectada: <span className="font-bold text-slate-700">admin@g4remax.pt</span></p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
            <CheckCircle className="w-3.5 h-3.5" /><span>Gmail conectado</span>
          </div>
          <button onClick={() => setShowCompose(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow shadow-indigo-200">
            <Plus className="w-4 h-4" /><span>Novo email</span>
          </button>
          <button onClick={() => setConnected(false)} className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-rose-500 px-3 py-2 rounded-xl hover:bg-rose-50 transition-colors">
            <WifiOff className="w-3.5 h-3.5" /><span>Desligar</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-5 min-h-0 overflow-hidden">
        <div className="w-52 shrink-0 space-y-1">
          {([
            { id: "inbox" as Folder, label: "Caixa de entrada", icon: Inbox, count: unreadCount },
            { id: "sent" as Folder, label: "Enviados", icon: Send, count: sentCount },
            { id: "starred" as Folder, label: "Destacados", icon: Star, count: emails.filter((e) => e.starred).length },
          ]).map((folder) => (
            <button
              key={folder.id}
              onClick={() => { setActiveFolder(folder.id); setSelectedEmail(null); }}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all",
                activeFolder === folder.id ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
              )}
            >
              <folder.icon className="w-4 h-4 shrink-0" />
              <span className="flex-1 text-left">{folder.label}</span>
              {folder.count > 0 && (
                <span className={cn("text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[18px] text-center", activeFolder === folder.id ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600")}>
                  {folder.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex-1 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col min-h-0">
          {selectedEmail ? (
            <div className="p-6 flex-1 overflow-y-auto">
              <EmailView email={selectedEmail} onBack={() => setSelectedEmail(null)} />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-slate-100">
                <div className="relative flex-1 max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar emails..." className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none w-full" />
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors">
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
                {activeFolder === "sent" ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
                    <Send className="w-10 h-10 text-slate-200" />
                    <p className="text-sm font-medium text-slate-400">{sentCount > 0 ? `${sentCount} email(s) enviado(s)` : "Nenhum email enviado ainda"}</p>
                  </div>
                ) : filteredEmails.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
                    <Inbox className="w-10 h-10 text-slate-200" />
                    <p className="text-sm font-medium text-slate-400">Nenhum email encontrado</p>
                  </div>
                ) : (
                  filteredEmails.map((email) => (
                    <div
                      key={email.id}
                      onClick={() => { setSelectedEmail(email); markRead(email.id); }}
                      className={cn("flex items-start gap-4 px-5 py-4 cursor-pointer transition-colors hover:bg-slate-50 group", !email.read && "bg-indigo-50/40")}
                    >
                      <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5", !email.read ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500")}>
                        {email.from.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <p className={cn("text-sm truncate", !email.read ? "font-black text-slate-900" : "font-semibold text-slate-700")}>{email.from}</p>
                          <p className="text-[11px] text-slate-400 shrink-0 font-medium">{email.date}</p>
                        </div>
                        <p className={cn("text-sm truncate", !email.read ? "font-bold text-slate-800" : "font-medium text-slate-600")}>{email.subject}</p>
                        <p className="text-xs text-slate-400 truncate mt-0.5 font-medium">{email.preview}</p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleStar(email.id); }}
                        className={cn("p-1 rounded-lg transition-colors shrink-0", email.starred ? "text-amber-400 hover:text-amber-500" : "text-slate-200 hover:text-slate-400 opacity-0 group-hover:opacity-100")}
                      >
                        <Star className="w-4 h-4" fill={email.starred ? "currentColor" : "none"} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {showCompose && (
        <ComposeModal onClose={() => setShowCompose(false)} onSend={() => setSentCount((c) => c + 1)} />
      )}
    </div>
  );
}
