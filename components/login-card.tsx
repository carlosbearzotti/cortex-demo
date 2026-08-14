"use client";

import { useState } from "react";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2, Plus } from "lucide-react";

function mockRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function MockQrCode() {
  const size = 25;
  const random = mockRng(20250814);
  const cells: { x: number; y: number }[] = [];

  const isInFinder = (x: number, y: number) => {
    const inFinder = (fx: number, fy: number) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7;
    return inFinder(0, 0) || inFinder(size - 7, 0) || inFinder(0, size - 7);
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (isInFinder(x, y)) continue;
      if (random() < 0.45) cells.push({ x, y });
    }
  }

  const finderPattern = (fx: number, fy: number) => (
    <g key={`${fx}-${fy}`}>
      <rect x={fx} y={fy} width={7} height={7} fill="black" />
      <rect x={fx + 1} y={fy + 1} width={5} height={5} fill="white" />
      <rect x={fx + 2} y={fy + 2} width={3} height={3} fill="black" />
    </g>
  );

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="size-56" shapeRendering="crispEdges">
      <rect width={size} height={size} fill="white" />
      {cells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={1} height={1} fill="black" />
      ))}
      {finderPattern(0, 0)}
      {finderPattern(size - 7, 0)}
      {finderPattern(0, size - 7)}
    </svg>
  );
}

export function LoginCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [view, setView] = useState<"login" | "qr" | "success">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState(false);

  function startLogin(next: () => void) {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      next();
    }, 1500);
  }

  if (view === "qr") {
    return (
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-2xl sm:p-10">
        <div className="flex flex-col items-center">
          <img src="/cpqd-logo.png" alt="CPQD" className="h-14 w-auto" />
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-lime px-4 py-1.5 text-sm font-semibold text-brand-lime-foreground">
            <Plus className="size-4" strokeWidth={3} />
            Saúde Mental em foco
          </div>
          <h1 className="mt-5 text-xl font-bold">Entrar com Saúde iD</h1>

          <p className="mt-4 text-sm text-neutral-500">
            Use o app Saúde iD e leia o QR Code abaixo para se autenticar.
          </p>

          <div className="mt-4 rounded-xl bg-brand-green/10 px-4 py-3 text-sm text-brand-green">
            Se não possui credencial de acesso, entre em contato com o setor responsável.
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <div className="relative rounded-2xl border border-neutral-200 p-3">
            <MockQrCode />
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/80">
                <Loader2 className="size-10 animate-spin text-brand-green" />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => startLogin(() => setView("success"))}
                aria-label="Simular leitura do QR Code"
                className="absolute inset-0"
              />
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setView("login")}
          disabled={loading}
          className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-lime text-base font-semibold text-brand-lime-foreground transition-colors hover:brightness-95 disabled:pointer-events-none disabled:opacity-50"
        >
          <ArrowLeft className="size-5" />
          Voltar
        </button>
      </div>
    );
  }

  if (view === "success") {
    return (
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center text-neutral-900 shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto size-16 text-brand-green" />
        <h1 className="mt-5 text-xl font-bold">Autenticado com sucesso</h1>
        <p className="mt-2 text-sm text-neutral-500">Sua identidade foi confirmada pelo Saúde iD.</p>
        <button
          type="button"
          onClick={() => setView("login")}
          className="mt-8 h-12 w-full rounded-lg bg-brand-green text-base font-semibold text-white transition-colors hover:brightness-110"
        >
          Voltar ao início
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-8 text-neutral-900 shadow-2xl sm:p-10">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <img src="/cpqd-logo.png" alt="CPQD" className="h-14 w-auto" />
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-lime px-4 py-1.5 text-sm font-semibold text-brand-lime-foreground">
          <Plus className="size-4" strokeWidth={3} />
          Saúde Mental em foco
        </div>
      </div>

      {/* Form */}
      <form
        className="mt-8 flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (loading) return;
          if (!email.trim() || !password.trim()) {
            setFormError(true);
            return;
          }
          setFormError(false);
          startLogin(() => setView("success"));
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
          Entrar com Saúde iD
        </button>
      </form>
    </div>
  );
}
