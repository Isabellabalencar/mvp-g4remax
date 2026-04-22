import { useState } from "react";
import {
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Copy,
  Eye,
  EyeOff,
  ExternalLink,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Info,
  Zap,
  Shield,
  Globe,
  Check,
  X,
  Plus,
  Trash2,
  Settings,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { toast } from "sonner";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

// ─── WhatsApp logo SVG ────────────────────────────────────────────────────────
function WhatsAppLogo({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path
        d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.42A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
        fill="#25D366"
      />
      <path
        d="M16.75 14.68c-.25-.125-1.478-.728-1.707-.812-.228-.083-.394-.125-.56.125s-.643.812-.788.978c-.145.166-.29.187-.54.062-.25-.124-1.055-.389-2.01-1.24-.743-.663-1.244-1.482-1.39-1.732-.145-.25-.015-.385.109-.51.112-.11.25-.29.374-.436.124-.145.166-.25.249-.416.083-.167.042-.312-.02-.437-.063-.124-.561-1.353-.769-1.853-.202-.486-.41-.42-.56-.428-.145-.006-.31-.008-.477-.008-.166 0-.437.062-.666.312-.229.25-.874.854-.874 2.083s.895 2.416 1.02 2.583c.124.166 1.76 2.687 4.267 3.77.596.257 1.061.41 1.424.525.598.19 1.143.163 1.573.099.48-.072 1.478-.604 1.687-1.188.208-.583.208-1.083.145-1.188-.062-.104-.229-.166-.478-.291z"
        fill="white"
      />
    </svg>
  );
}

// ─── Meta Business logo ────────────────────────────────────────────────────────
function MetaLogo({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path
        d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0022 12.06C22 6.53 17.5 2.04 12 2.04Z"
        fill="#1877F2"
      />
    </svg>
  );
}

// ─── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: "connected" | "disconnected" | "pending" }) {
  if (status === "connected")
    return (
      <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-xs font-bold">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Conectado
      </span>
    );
  if (status === "pending")
    return (
      <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-full text-xs font-bold">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
        Pendente
      </span>
    );
  return (
    <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-500 border border-slate-200 rounded-full text-xs font-bold">
      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
      Desconectado
    </span>
  );
}

// ─── Masked input ──────────────────────────────────────────────────────────────
function SecretInput({
  label,
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
}) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">{label}</label>
      <div className="relative flex items-center">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-4 pr-20 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
        />
        <div className="absolute right-3 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="p-1 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
          >
            {show ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="p-1 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
      {hint && <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{hint}</p>}
    </div>
  );
}

// ─── Step indicator ────────────────────────────────────────────────────────────
function Step({ n, label, done, active }: { n: number; label: string; done: boolean; active: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 transition-all",
          done
            ? "bg-emerald-500 text-white"
            : active
            ? "bg-indigo-600 text-white ring-4 ring-indigo-100"
            : "bg-slate-100 text-slate-400"
        )}
      >
        {done ? <Check className="w-3.5 h-3.5" /> : n}
      </div>
      <span className={cn("text-sm font-bold", active ? "text-slate-900" : done ? "text-emerald-700" : "text-slate-400")}>
        {label}
      </span>
    </div>
  );
}

// ─── Webhook event row ────────────────────────────────────────────────────────
function WebhookEvent({ label, description, enabled, onToggle }: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-sm font-bold text-slate-800">{label}</p>
        <p className="text-xs text-slate-500 font-medium mt-0.5">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={cn(
          "relative w-10 h-5 rounded-full transition-colors shrink-0",
          enabled ? "bg-indigo-600" : "bg-slate-200"
        )}
      >
        <div
          className={cn(
            "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
            enabled ? "translate-x-5" : "translate-x-0.5"
          )}
        />
      </button>
    </div>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────
export function Integracoes() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [connected, setConnected] = useState(false);
  const [testing, setTesting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showWebhook, setShowWebhook] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeTab, setActiveTab] = useState<"config" | "webhook" | "logs" | "templates">("config");

  // Credentials
  const [phoneNumberId, setPhoneNumberId] = useState("");
  const [wabaId, setWabaId] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [verifyToken, setVerifyToken] = useState("g4remax_wh_" + Math.random().toString(36).slice(2, 10));

  // Webhook events
  const [events, setEvents] = useState({
    messages: true,
    statuses: true,
    contacts: false,
    errors: true,
  });

  const webhookUrl = "https://crm.g4remax.pt/api/webhooks/whatsapp";

  const canSave = phoneNumberId.trim() && wabaId.trim() && accessToken.trim();

  const handleTest = () => {
    if (!canSave) {
      toast.error("Preencha todos os campos antes de testar.");
      return;
    }
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      toast.success("Ligação testada com sucesso! API do WhatsApp Business a responder.");
      if (step < 3) setStep(3);
    }, 2000);
  };

  const handleSave = () => {
    if (!canSave) {
      toast.error("Preencha todos os campos obrigatórios.");
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setConnected(true);
      setStep(4);
      toast.success("Integração com WhatsApp Business API ativada com sucesso!");
    }, 1800);
  };

  const handleDisconnect = () => {
    setConnected(false);
    setStep(1);
    setPhoneNumberId("");
    setWabaId("");
    setAccessToken("");
    toast.success("Integração desconectada.");
  };

  const copyWebhook = () => {
    navigator.clipboard.writeText(webhookUrl);
    toast.success("URL do webhook copiado!");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-black text-slate-900 text-2xl">Integrações</h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Conecte o G4Remax CRM às suas ferramentas de comunicação.
          </p>
        </div>
        {connected && <StatusBadge status="connected" />}
      </div>

      {/* Integration card: WhatsApp Business API */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Card header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 flex items-center justify-center">
              <WhatsAppLogo size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-slate-900">WhatsApp Business API</h2>
                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-full text-[10px] font-black uppercase tracking-wider">
                  Oficial
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Meta Cloud API · Acesso verificado pela Meta
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={connected ? "connected" : step === 3 ? "pending" : "disconnected"} />
            {connected && (
              <button
                onClick={handleDisconnect}
                className="flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-xl transition-colors"
              >
                <X className="w-3.5 h-3.5" /> Desligar
              </button>
            )}
          </div>
        </div>

        {/* Steps bar */}
        <div className="flex items-center gap-0 px-6 py-4 bg-slate-50/50 border-b border-slate-100 overflow-x-auto">
          <Step n={1} label="Conta Meta" done={step > 1} active={step === 1} />
          <ChevronRight className="w-4 h-4 text-slate-300 mx-3 shrink-0" />
          <Step n={2} label="Credenciais" done={step > 2} active={step === 2} />
          <ChevronRight className="w-4 h-4 text-slate-300 mx-3 shrink-0" />
          <Step n={3} label="Testar ligação" done={step > 3} active={step === 3} />
          <ChevronRight className="w-4 h-4 text-slate-300 mx-3 shrink-0" />
          <Step n={4} label="Ativo" done={connected} active={step === 4} />
        </div>

        {/* Tabs (only when connected) */}
        {connected && (
          <div className="flex items-center gap-1 px-6 pt-4 border-b border-slate-100">
            {(["config", "webhook", "logs", "templates"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 text-sm font-bold rounded-t-lg -mb-px border-b-2 transition-all capitalize",
                  activeTab === tab
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                )}
              >
                {tab === "config" ? "Configuração" : tab === "webhook" ? "Webhook" : tab === "logs" ? "Registos" : "Templates"}
              </button>
            ))}
          </div>
        )}

        <div className="p-6 space-y-6">

          {/* ── STEP 1: Meta account ── */}
          {(!connected || activeTab === "config") && (
            <>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <MetaLogo size={22} />
                  <div className="flex-1">
                    <p className="font-bold text-slate-800 text-sm mb-1">Pré-requisitos — Meta Business Suite</p>
                    <ul className="space-y-1.5">
                      {[
                        "Conta verificada no Meta Business Manager",
                        "App criada em developers.facebook.com com permissão WhatsApp Business",
                        "Número de telefone verificado no WhatsApp Business Manager",
                        "Subscrição ao produto WhatsApp na sua App Meta",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <Check className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="https://developers.facebook.com/docs/whatsapp/cloud-api/get-started"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 mt-3 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Documentação oficial da Meta Cloud API
                    </a>
                  </div>
                </div>
              </div>

              {/* Credentials form */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-indigo-500" />
                    Credenciais da API
                  </h3>
                  {!connected && (
                    <button
                      onClick={() => setStep(step === 1 ? 2 : 1)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      {step === 1 ? "Já tenho as credenciais →" : "← Voltar"}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <SecretInput
                    label="Phone Number ID *"
                    value={phoneNumberId}
                    onChange={(v) => { setPhoneNumberId(v); if (step < 2) setStep(2); }}
                    placeholder="Ex: 123456789012345"
                    hint="Encontre em: Meta for Developers → WhatsApp → Getting Started → Phone Number ID"
                  />
                  <SecretInput
                    label="WhatsApp Business Account ID (WABA) *"
                    value={wabaId}
                    onChange={(v) => setWabaId(v)}
                    placeholder="Ex: 987654321098765"
                    hint="Encontre em: Meta Business Suite → Configurações → Contas WhatsApp Business"
                  />
                  <div className="md:col-span-2">
                    <SecretInput
                      label="Access Token Permanente *"
                      value={accessToken}
                      onChange={(v) => setAccessToken(v)}
                      placeholder="EAAxxxxxxxx..."
                      hint="Gere um token de acesso permanente na sua App Meta com permissões whatsapp_business_messaging e whatsapp_business_management"
                    />
                  </div>
                </div>
              </div>

              {/* Webhook section */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowWebhook((v) => !v)}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-500" />
                    <span className="font-bold text-slate-800 text-sm">Configuração do Webhook</span>
                    <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-700 font-bold rounded-full">Necessário</span>
                  </div>
                  <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", showWebhook && "rotate-180")} />
                </button>

                {showWebhook && (
                  <div className="px-5 pb-5 space-y-4 border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      Configure o webhook na sua App Meta para receber mensagens e atualizações de status em tempo real.
                    </p>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">URL do Webhook</label>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 px-4 py-2.5 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono truncate">
                          {webhookUrl}
                        </code>
                        <button
                          onClick={copyWebhook}
                          className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-500 transition-colors shrink-0"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Verify Token</label>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 px-4 py-2.5 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono truncate">
                          {verifyToken}
                        </code>
                        <button
                          onClick={() => {
                            setVerifyToken("g4remax_wh_" + Math.random().toString(36).slice(2, 10));
                          }}
                          className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-500 transition-colors shrink-0"
                          title="Regenerar token"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => { navigator.clipboard.writeText(verifyToken); toast.success("Token copiado!"); }}
                          className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-500 transition-colors shrink-0"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium">Use este token ao configurar o webhook na plataforma Meta for Developers.</p>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-slate-700 mb-3">Eventos do Webhook</p>
                      <WebhookEvent
                        label="messages"
                        description="Receber mensagens enviadas pelos contactos"
                        enabled={events.messages}
                        onToggle={() => setEvents((e) => ({ ...e, messages: !e.messages }))}
                      />
                      <WebhookEvent
                        label="message_status"
                        description="Atualizações de entrega e leitura (enviado, entregue, lido)"
                        enabled={events.statuses}
                        onToggle={() => setEvents((e) => ({ ...e, statuses: !e.statuses }))}
                      />
                      <WebhookEvent
                        label="contacts"
                        description="Atualizações de perfil dos contactos"
                        enabled={events.contacts}
                        onToggle={() => setEvents((e) => ({ ...e, contacts: !e.contacts }))}
                      />
                      <WebhookEvent
                        label="errors"
                        description="Notificações de erros e falhas no envio"
                        enabled={events.errors}
                        onToggle={() => setEvents((e) => ({ ...e, errors: !e.errors }))}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Advanced */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowAdvanced((v) => !v)}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-slate-500" />
                    <span className="font-bold text-slate-800 text-sm">Configurações Avançadas</span>
                  </div>
                  <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", showAdvanced && "rotate-180")} />
                </button>
                {showAdvanced && (
                  <div className="px-5 pb-5 border-t border-slate-100 pt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Versão da API</label>
                      <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none text-slate-700 font-medium">
                        <option>v21.0 (Recomendada)</option>
                        <option>v20.0</option>
                        <option>v19.0</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Timeout (segundos)</label>
                      <input
                        type="number"
                        defaultValue={30}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none font-medium"
                      />
                    </div>
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Mensagem de ausência automática</label>
                      <textarea
                        defaultValue="Obrigado pela sua mensagem! Um consultor G4Remax irá responder-lhe em breve."
                        rows={2}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none font-medium resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              {!connected && (
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={handleTest}
                    disabled={!canSave || testing}
                    className="flex items-center gap-2 px-5 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    {testing ? (
                      <><RefreshCw className="w-4 h-4 animate-spin text-indigo-500" /><span>A testar...</span></>
                    ) : (
                      <><Zap className="w-4 h-4 text-amber-500" /><span>Testar ligação</span></>
                    )}
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={!canSave || saving}
                    className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-100"
                  >
                    {saving ? (
                      <><RefreshCw className="w-4 h-4 animate-spin" /><span>A ativar...</span></>
                    ) : (
                      <><CheckCircle className="w-4 h-4" /><span>Ativar integração</span></>
                    )}
                  </button>
                </div>
              )}
            </>
          )}

          {/* ── WEBHOOK TAB ── */}
          {connected && activeTab === "webhook" && (
            <div className="space-y-5">
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-5 py-4 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-emerald-800 text-sm">Webhook ativo e a receber eventos</p>
                  <p className="text-xs text-emerald-600 font-medium mt-0.5">Última entrega: há 2 minutos · 100% taxa de sucesso</p>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">URL do Webhook</label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 px-4 py-2.5 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono truncate">{webhookUrl}</code>
                  <button onClick={copyWebhook} className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-500 transition-colors shrink-0">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">Eventos Subscritos</p>
                <WebhookEvent label="messages" description="Receber mensagens dos contactos" enabled={events.messages} onToggle={() => setEvents(e => ({ ...e, messages: !e.messages }))} />
                <WebhookEvent label="message_status" description="Atualizações de entrega e leitura" enabled={events.statuses} onToggle={() => setEvents(e => ({ ...e, statuses: !e.statuses }))} />
                <WebhookEvent label="contacts" description="Atualizações de perfil dos contactos" enabled={events.contacts} onToggle={() => setEvents(e => ({ ...e, contacts: !e.contacts }))} />
                <WebhookEvent label="errors" description="Notificações de erros e falhas" enabled={events.errors} onToggle={() => setEvents(e => ({ ...e, errors: !e.errors }))} />
              </div>
            </div>
          )}

          {/* ── LOGS TAB ── */}
          {connected && activeTab === "logs" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-700">Registos recentes de eventos</p>
                <button className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors">
                  <RefreshCw className="w-3.5 h-3.5" /> Atualizar
                </button>
              </div>
              {[
                { type: "message", status: "success", text: "Mensagem recebida de +351 912 345 678", time: "10:42:31", id: "wamid.HBg..." },
                { type: "status", status: "success", text: "Status 'read' para mensagem wamid.ABC...", time: "10:40:15", id: "evt_1234" },
                { type: "message", status: "success", text: "Mensagem enviada para +351 923 456 789", time: "10:38:02", id: "wamid.XYZ..." },
                { type: "error", status: "error", text: "Falha ao entregar mensagem — número inválido", time: "10:35:44", id: "err_5678" },
                { type: "status", status: "success", text: "Status 'delivered' para mensagem wamid.DEF...", time: "10:30:11", id: "evt_9012" },
              ].map((log, i) => (
                <div key={i} className={cn("flex items-start gap-3 px-4 py-3 rounded-xl border text-xs font-mono", log.status === "error" ? "bg-rose-50 border-rose-100" : "bg-slate-50 border-slate-100")}>
                  <span className={cn("font-black shrink-0", log.status === "error" ? "text-rose-500" : "text-emerald-600")}>
                    {log.status === "error" ? "ERR" : "OK"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={cn("truncate", log.status === "error" ? "text-rose-700" : "text-slate-700")}>{log.text}</p>
                    <p className="text-slate-400 mt-0.5">{log.id}</p>
                  </div>
                  <span className="text-slate-400 shrink-0">{log.time}</span>
                </div>
              ))}
            </div>
          )}

          {/* ── TEMPLATES TAB ── */}
          {connected && activeTab === "templates" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-700">Templates de Mensagem aprovados</p>
                <button className="flex items-center gap-1.5 text-xs font-bold bg-indigo-600 text-white px-3 py-2 rounded-xl hover:bg-indigo-700 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Novo template
                </button>
              </div>
              {[
                { name: "boas_vindas", category: "MARKETING", status: "APPROVED", lang: "pt_PT", body: "Olá {{1}}! Obrigado por contactar a G4Remax. Um consultor irá entrar em contacto brevemente." },
                { name: "confirmacao_visita", category: "UTILITY", status: "APPROVED", lang: "pt_PT", body: "A sua visita ao imóvel está confirmada para {{1}} às {{2}}. Até logo!" },
                { name: "seguimento_lead", category: "MARKETING", status: "PENDING", lang: "pt_PT", body: "Olá {{1}}, ainda tem interesse no imóvel que viu na G4Remax? Temos novas opções disponíveis!" },
              ].map((tpl, i) => (
                <div key={i} className="border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono font-bold text-slate-800">{tpl.name}</code>
                      <span className={cn("text-[10px] font-black px-2 py-0.5 rounded-full", tpl.category === "MARKETING" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700")}>{tpl.category}</span>
                      <span className={cn("text-[10px] font-black px-2 py-0.5 rounded-full", tpl.status === "APPROVED" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700")}>{tpl.status}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 hover:bg-rose-50 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{tpl.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Info banner */}
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl px-5 py-4">
        <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs font-medium text-amber-700 leading-relaxed">
          A API oficial do WhatsApp Business requer aprovação da Meta e pode ter custos associados ao envio de mensagens fora de conversas iniciadas pelo utilizador. Consulte os{" "}
          <a href="https://business.whatsapp.com/products/platform-pricing" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">
            preços da Meta
          </a>{" "}
          antes de ativar.
        </p>
      </div>
    </div>
  );
}
