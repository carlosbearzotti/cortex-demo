"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Eye, EyeOff, Loader2, Plus } from "lucide-react";
import { MockQrCode } from "@/components/ui/mock-qrcode";
import {
  CHAVE_CREDENCIAL,
  lerCredencial,
  limparCredencial,
} from "@/lib/credencial";
import type { CredencialPayload } from "@/lib/credencial";
import { gravarAtendimentoAtivo } from "@/lib/atendimento-compartilhado";

function criarSessaoCredencial() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function LoginCard() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [view, setView] = useState<"login" | "qr">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState(false);
  const [sessaoCredencial, setSessaoCredencial] = useState(criarSessaoCredencial);
  const credencialProcessadaRef = useRef(false);

  function startLogin(next: () => void) {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      next();
    }, 1500);
  }

  function irParaAtendimentos() {
    router.push("/atendimentos");
  }

  useEffect(() => {
    if (view !== "qr") return;
    credencialProcessadaRef.current = false;
    const pendente = lerCredencial();
    if (pendente?.autorizado) {
      credencialProcessadaRef.current = true;
      limparCredencial();
      gravarAtendimentoAtivo({
        ticketId: `qr-${Date.now()}`,
        paciente: pendente.paciente,
        tipo: "ONLINE_CARE",
        rotulo: "Atendimento online",
        status: "AGUARDANDO",
        atualizadoEm: Date.now(),
      });
      startLogin(irParaAtendimentos);
      return;
    }
    const aoReceber = (e: StorageEvent) => {
      if (e.key !== CHAVE_CREDENCIAL || e.newValue == null) return;
      let payload: CredencialPayload | null = null;
      try {
        payload = JSON.parse(e.newValue) as CredencialPayload;
      } catch {
        return;
      }
      if (!payload?.autorizado || credencialProcessadaRef.current) return;
      credencialProcessadaRef.current = true;
      limparCredencial();
      gravarAtendimentoAtivo({
        ticketId: `qr-${Date.now()}`,
        paciente: payload.paciente,
        tipo: "ONLINE_CARE",
        rotulo: "Atendimento online",
        status: "AGUARDANDO",
        atualizadoEm: Date.now(),
      });
      startLogin(irParaAtendimentos);
    };
    window.addEventListener("storage", aoReceber);
    return () => window.removeEventListener("storage", aoReceber);
  }, [view]);

  useEffect(() => {
    if (view !== "qr") return;

    let ativo = true;
    let finalizado = false;
    const buscarCredencial = async () => {
      if (finalizado || credencialProcessadaRef.current) return;
      try {
        const response = await fetch(
          `/api/credenciais/sessoes/${encodeURIComponent(sessaoCredencial)}`,
          { cache: "no-store" },
        );
        if (!ativo || !response.ok) return;

        const data = (await response.json()) as { credencial: CredencialPayload | null };
        if (!data.credencial?.autorizado) return;

        finalizado = true;
        credencialProcessadaRef.current = true;
        gravarAtendimentoAtivo({
          ticketId: `qr-${Date.now()}`,
          paciente: data.credencial.paciente,
          tipo: "ONLINE_CARE",
          rotulo: "Atendimento online",
          status: "AGUARDANDO",
          atualizadoEm: Date.now(),
        });
        startLogin(irParaAtendimentos);
      } catch {
        return;
      }
    };

    void buscarCredencial();
    const interval = window.setInterval(buscarCredencial, 1000);

    return () => {
      ativo = false;
      window.clearInterval(interval);
    };
  }, [sessaoCredencial, view]);

  if (view === "qr") {
    const urlQrLogin = `${window.location.origin}/mobile?${new URLSearchParams({
      direto: "1",
      sessao: sessaoCredencial,
      papel: "medico",
      profissional: "Dr. Carlos Almeida",
      especialidade: "Clínico Geral",
      documento: "CRM-SP 654321",
      paciente: "Maria Oliveira Santos",
    }).toString()}`;
    return (
      <div className="w-full max-w-md rounded-2xl bg-white p-5 text-center text-neutral-900 shadow-2xl sm:p-8 lg:p-10">
        <div className="flex flex-col items-center">
          <img src="/cortex-logo.svg" alt="Cortex" className="h-12 w-auto sm:h-14" />
          <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full bg-brand-lime px-3 py-1.5 text-sm font-semibold text-brand-lime-foreground sm:px-4">
            <Plus className="size-4" strokeWidth={3} />
            <span className="truncate">Saúde Mental em foco</span>
          </div>
          <h1 className="mt-5 text-xl font-bold">Autorização de Acesso</h1>

          <p className="mt-4 text-sm text-neutral-500">
            Peça ao paciente para escanear este QR Code com o app <strong>Rede Saúde</strong> e autorizar o acesso.
          </p>

          <div className="mt-4 rounded-xl bg-brand-green/10 px-4 py-3 text-sm text-brand-green">
            O profissional aguarda autorização do paciente para acessar o prontuário.
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <div className="relative max-w-full rounded-2xl border border-neutral-200 p-2 sm:p-3">
            <MockQrCode conteudo={urlQrLogin} />
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/80">
                <Loader2 className="size-10 animate-spin text-brand-green" />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSessaoCredencial(criarSessaoCredencial())
                  startLogin(irParaAtendimentos)
                }}
                aria-label="Simular autorização do paciente"
                className="absolute inset-0"
              />
            )}
          </div>
        </div>

        <p className="mt-3 text-xs text-neutral-500 text-center">
          Ou use o login com e-mail e senha acima para acessar diretamente.
        </p>

        <button
          type="button"
          onClick={() => setView("login")}
          disabled={loading}
          className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-lime text-base font-semibold text-brand-lime-foreground transition-colors hover:brightness-95 disabled:pointer-events-none disabled:opacity-50"
        >
          <ArrowLeft className="size-5" />
          Voltar ao login
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-5 text-neutral-900 shadow-2xl sm:p-8 lg:p-10">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <img src="/cortex-logo.svg" alt="Cortex" className="h-12 w-auto sm:h-14" />
        <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full bg-brand-lime px-3 py-1.5 text-sm font-semibold text-brand-lime-foreground sm:px-4">
          <Plus className="size-4" strokeWidth={3} />
          <span className="truncate">Saúde Mental em foco</span>
        </div>
      </div>

      {/* Form */}
      <form
        className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (loading) return;
          if (!email.trim() || !password.trim()) {
            setFormError(true);
            return;
          }
          setFormError(false);
          startLogin(irParaAtendimentos);
        }}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-neutral-900">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="h-12 w-full rounded-lg border border-input bg-neutral-100 px-4 text-base text-neutral-900 outline-none transition-colors focus:bg-white focus:border-brand-green focus:ring-2 focus:ring-brand-green/30 disabled:opacity-60"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm font-medium text-neutral-900">
            Senha
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="h-12 w-full rounded-lg border border-input bg-neutral-100 px-4 pr-12 text-base text-neutral-900 outline-none transition-colors focus:bg-white focus:border-brand-green focus:ring-2 focus:ring-brand-green/30 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              disabled={loading}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-50"
            >
              {showPassword ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
            </button>
          </div>
        </div>

        {formError && <p className="text-sm text-red-600">Preencha seu e-mail e senha para entrar.</p>}

        <div className="text-center">
          <a href="#" className="text-sm font-semibold text-brand-green hover:underline">
            Esqueci minha senha
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-lime text-base font-semibold text-brand-lime-foreground transition-colors hover:brightness-95 disabled:pointer-events-none disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-5 animate-spin" /> : "Entrar"}
        </button>

        <button
          type="button"
          onClick={() => setView("qr")}
          disabled={loading}
          className="h-12 w-full rounded-lg bg-brand-green text-base font-semibold text-white transition-colors hover:brightness-110 disabled:pointer-events-none disabled:opacity-60"
        >
          Entrar com Rede Saúde ID
        </button>
      </form>
    </div>
  );
}
