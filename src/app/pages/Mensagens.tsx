import { useState, useRef, useEffect } from "react";
import {
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Check,
  CheckCheck,
  Circle,
  MessageSquare,
  Filter,
  ChevronDown,
  Image,
  Mic,
  ArrowLeft,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: number;
  text: string;
  time: string;
  sent: boolean;
  status: "sent" | "delivered" | "read";
}

interface Conversation {
  id: number;
  name: string;
  avatar?: string;
  initials: string;
  avatarColor: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  tag?: string;
  tagColor?: string;
  messages: Message[];
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    name: "Ana Clara Ferreira",
    initials: "AC",
    avatarColor: "bg-rose-500",
    lastMessage: "Olá! Tenho interesse no T3 de Lisboa",
    time: "10:42",
    unread: 2,
    online: true,
    tag: "Lead Quente",
    tagColor: "bg-rose-100 text-rose-700",
    messages: [
      { id: 1, text: "Bom dia! Vi o vosso anúncio para o T3 em Lisboa.", time: "09:15", sent: false, status: "read" },
      { id: 2, text: "Bom dia, Ana Clara! Obrigado pelo contacto. Em que zona de Lisboa tem mais interesse?", time: "09:18", sent: true, status: "read" },
      { id: 3, text: "Prefiro a zona de Benfica ou Alvalade, perto do metro.", time: "09:22", sent: false, status: "read" },
      { id: 4, text: "Temos exatamente o que procura! Posso enviar-lhe as fichas dos imóveis disponíveis nessas zonas.", time: "09:25", sent: true, status: "read" },
      { id: 5, text: "Sim, por favor! E qual é o preço médio?", time: "09:30", sent: false, status: "read" },
      { id: 6, text: "Os T3 nessas zonas estão entre os €280.000 e €350.000, dependendo do andar e acabamentos. Gostaria de agendar uma visita?", time: "09:35", sent: true, status: "read" },
      { id: 7, text: "Olá! Tenho interesse no T3 de Lisboa", time: "10:42", sent: false, status: "read" },
    ],
  },
  {
    id: 2,
    name: "Ricardo Santos",
    initials: "RS",
    avatarColor: "bg-blue-500",
    lastMessage: "Perfeito, confirmado para sábado 14h",
    time: "09:15",
    unread: 0,
    online: false,
    tag: "Negociação",
    tagColor: "bg-amber-100 text-amber-700",
    messages: [
      { id: 1, text: "Bom dia! Queria confirmar a visita ao imóvel de Cascais.", time: "08:45", sent: false, status: "read" },
      { id: 2, text: "Bom dia Ricardo! Confirmado para sábado às 14h00. O endereço é Rua das Flores, 23, Cascais.", time: "08:50", sent: true, status: "read" },
      { id: 3, text: "Perfeito, confirmado para sábado 14h", time: "09:15", sent: false, status: "read" },
    ],
  },
  {
    id: 3,
    name: "Carla Dias",
    initials: "CD",
    avatarColor: "bg-emerald-500",
    lastMessage: "Muito obrigada pela informação!",
    time: "Ontem",
    unread: 0,
    online: true,
    tag: "Cliente",
    tagColor: "bg-emerald-100 text-emerald-700",
    messages: [
      { id: 1, text: "Boa tarde! Podiam enviar-me os documentos do contrato?", time: "14:30", sent: false, status: "read" },
      { id: 2, text: "Claro, Carla! Vou enviar por email ainda hoje.", time: "14:35", sent: true, status: "read" },
      { id: 3, text: "Muito obrigada pela informação!", time: "14:36", sent: false, status: "read" },
    ],
  },
  {
    id: 4,
    name: "João Pereira",
    initials: "JP",
    avatarColor: "bg-purple-500",
    lastMessage: "Ok, aguardo o retorno da proposta",
    time: "Ontem",
    unread: 1,
    online: false,
    messages: [
      { id: 1, text: "A proposta de €320.000 foi para análise com o proprietário.", time: "16:00", sent: true, status: "read" },
      { id: 2, text: "Ok, aguardo o retorno da proposta", time: "16:05", sent: false, status: "read" },
    ],
  },
  {
    id: 5,
    name: "Sofia Rodrigues",
    initials: "SR",
    avatarColor: "bg-orange-500",
    lastMessage: "Pode me enviar mais fotos?",
    time: "Seg",
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: "Vi o T2 no Porto. É possível ver mais fotos?", time: "11:00", sent: false, status: "read" },
      { id: 2, text: "Claro! Vou preparar um dossier completo com todas as fotos e plantas.", time: "11:10", sent: true, status: "read" },
      { id: 3, text: "Pode me enviar mais fotos?", time: "11:12", sent: false, status: "read" },
    ],
  },
  {
    id: 6,
    name: "Miguel Costa",
    initials: "MC",
    avatarColor: "bg-indigo-500",
    lastMessage: "Quando posso visitar o imóvel?",
    time: "Sex",
    unread: 3,
    online: true,
    tag: "Novo Lead",
    tagColor: "bg-blue-100 text-blue-700",
    messages: [
      { id: 1, text: "Olá! Encontrei o vosso anúncio para o T4 em Sintra.", time: "10:00", sent: false, status: "read" },
      { id: 2, text: "Olá Miguel! Que bom que entrou em contacto. O imóvel está disponível para visita.", time: "10:05", sent: true, status: "read" },
      { id: 3, text: "Quando posso visitar o imóvel?", time: "10:08", sent: false, status: "read" },
    ],
  },
];

// ─── Message bubble ────────────────────────────────────────────────────────────
function MessageBubble({ msg }: { msg: Message }) {
  return (
    <div className={cn("flex mb-2", msg.sent ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[72%] px-4 py-2.5 rounded-2xl text-sm shadow-sm",
          msg.sent
            ? "bg-indigo-600 text-white rounded-br-sm"
            : "bg-white text-slate-800 rounded-bl-sm border border-slate-100"
        )}
      >
        <p className="leading-relaxed">{msg.text}</p>
        <div className={cn("flex items-center justify-end gap-1 mt-1", msg.sent ? "text-indigo-200" : "text-slate-400")}>
          <span className="text-[10px] font-medium">{msg.time}</span>
          {msg.sent && (
            msg.status === "read"
              ? <CheckCheck className="w-3 h-3 text-sky-300" />
              : msg.status === "delivered"
              ? <CheckCheck className="w-3 h-3" />
              : <Check className="w-3 h-3" />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Conversation item ─────────────────────────────────────────────────────────
function ConversationItem({
  conv,
  active,
  onClick,
}: {
  conv: Conversation;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3.5 transition-all text-left border-b border-slate-100",
        active ? "bg-indigo-50 border-l-2 border-l-indigo-600" : "hover:bg-slate-50 border-l-2 border-l-transparent"
      )}
    >
      <div className="relative shrink-0">
        <div className={cn("w-11 h-11 rounded-full flex items-center justify-center text-white font-black text-sm", conv.avatarColor)}>
          {conv.initials}
        </div>
        {conv.online && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <p className={cn("text-sm truncate", conv.unread > 0 ? "font-black text-slate-900" : "font-bold text-slate-700")}>
            {conv.name}
          </p>
          <p className={cn("text-[11px] shrink-0 font-medium", conv.unread > 0 ? "text-indigo-600 font-bold" : "text-slate-400")}>
            {conv.time}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className={cn("text-xs truncate", conv.unread > 0 ? "font-semibold text-slate-700" : "font-medium text-slate-400")}>
            {conv.lastMessage}
          </p>
          {conv.unread > 0 && (
            <span className="shrink-0 w-5 h-5 bg-indigo-600 text-white rounded-full text-[10px] font-black flex items-center justify-center">
              {conv.unread}
            </span>
          )}
        </div>
        {conv.tag && (
          <span className={cn("inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full", conv.tagColor)}>
            {conv.tag}
          </span>
        )}
      </div>
    </button>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export function Mensagens() {
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [activeId, setActiveId] = useState<number | null>(1);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeConv = conversations.find((c) => c.id === activeId) ?? null;

  const filteredConvs = conversations.filter(
    (c) =>
      search === "" ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeId, activeConv?.messages.length]);

  const handleSend = () => {
    if (!input.trim() || !activeId) return;
    const now = new Date();
    const time = now.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
    const newMsg: Message = {
      id: Date.now(),
      text: input.trim(),
      time,
      sent: true,
      status: "sent",
    };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, messages: [...c.messages, newMsg], lastMessage: input.trim(), time: "Agora" }
          : c
      )
    );
    setInput("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const totalUnread = conversations.reduce((acc, c) => acc + c.unread, 0);

  return (
    <div className="flex flex-1 h-full overflow-hidden">
      {/* ── Left panel: conversations ── */}
      <div className={cn(
        "flex flex-col border-r border-slate-200 bg-white shrink-0 h-full",
        "w-full md:w-[320px] lg:w-[360px]",
        activeId ? "hidden md:flex" : "flex"
      )}>
        {/* Header */}
        <div className="px-5 pt-5 pb-3 border-b border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-black text-slate-900">Mensagens</h1>
              {totalUnread > 0 && (
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  <span className="font-bold text-indigo-600">{totalUnread}</span> não lidas
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500">
                <Filter className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Pesquisar conversa..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-100 rounded-xl text-sm focus:outline-none placeholder:text-slate-400 font-medium"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 mt-3">
            {["Todas", "Não lidas", "Leads", "Clientes"].map((tab) => (
              <button
                key={tab}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-colors",
                  tab === "Todas"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-500 hover:bg-slate-100"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {filteredConvs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
              <MessageSquare className="w-10 h-10 text-slate-200" />
              <p className="text-sm font-medium text-slate-400">Nenhuma conversa encontrada</p>
            </div>
          ) : (
            filteredConvs.map((conv) => (
              <ConversationItem
                key={conv.id}
                conv={conv}
                active={activeId === conv.id}
                onClick={() => {
                  setActiveId(conv.id);
                  setConversations((prev) =>
                    prev.map((c) => (c.id === conv.id ? { ...c, unread: 0 } : c))
                  );
                }}
              />
            ))
          )}
        </div>
      </div>

      {/* ── Right panel: chat ── */}
      {activeConv ? (
        <div className={cn(
          "flex-1 flex flex-col bg-slate-50 min-w-0",
          !activeId ? "hidden md:flex" : "flex"
        )}>
          {/* Chat header */}
          <div className="flex items-center gap-3 px-5 py-3.5 bg-white border-b border-slate-200 shadow-sm">
            <button
              className="md:hidden p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
              onClick={() => setActiveId(null)}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="relative">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm", activeConv.avatarColor)}>
                {activeConv.initials}
              </div>
              {activeConv.online && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-900 text-sm">{activeConv.name}</p>
              <p className="text-[11px] font-medium text-emerald-500">
                {activeConv.online ? "Online agora" : "Visto recentemente"}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {activeConv.tag && (
                <span className={cn("hidden sm:inline-block text-[10px] font-bold px-2.5 py-1 rounded-full mr-2", activeConv.tagColor)}>
                  {activeConv.tag}
                </span>
              )}
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500" title="Chamada de vídeo">
                <Video className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500" title="Chamada de voz">
                <Phone className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-1">
            {/* Date separator */}
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Hoje</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            {activeConv.messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="px-4 py-3 bg-white border-t border-slate-200">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2">
              <button className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors" title="Emoji">
                <Smile className="w-5 h-5" />
              </button>
              <button className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors" title="Anexar ficheiro">
                <Paperclip className="w-5 h-5" />
              </button>
              <button className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors" title="Enviar imagem">
                <Image className="w-5 h-5" />
              </button>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escreva uma mensagem..."
                className="flex-1 bg-transparent text-sm text-slate-800 focus:outline-none placeholder:text-slate-400 font-medium px-1"
              />
              {input.trim() ? (
                <button
                  onClick={handleSend}
                  className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              ) : (
                <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-slate-50 text-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
            <MessageSquare className="w-10 h-10 text-slate-200" />
          </div>
          <div>
            <p className="font-bold text-slate-700">Selecione uma conversa</p>
            <p className="text-sm text-slate-400 font-medium mt-1">Escolha um contacto para iniciar o chat</p>
          </div>
        </div>
      )}
    </div>
  );
}