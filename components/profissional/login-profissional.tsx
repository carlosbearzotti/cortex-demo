'use client'

import { ArrowLeft, Eye, EyeOff, Fingerprint, Loader2, Plus } from 'lucide-react'
import { useState } from 'react'

interface LoginProfissionalProps {
  onEntrar: () => void
  onVoltar: () => void
}

export function LoginProfissional({ onEntrar, onVoltar }: LoginProfissionalProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)
  const [lendoDigital, setLendoDigital] = useState(false)
  const [formError, setFormError] = useState(false)

  function entrarComSenha(e: React.FormEvent) {
    e.preventDefault()
    if (loading || lendoDigital) return
    if (!senha.trim()) {
      setFormError(true)
      return
    }
    setFormError(false)
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      onEntrar()
    }, 1200)
  }

  function entrarComDigital() {
    if (loading || lendoDigital) return
    setFormError(false)
    setLendoDigital(true)
    window.setTimeout(() => {
      setLendoDigital(false)
      onEntrar()
    }, 1600)
  }

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-5 text-neutral-900 shadow-2xl sm:p-8 lg:p-10">
      <div className="flex flex-col items-center">
        <img src="/cortex-logo.svg" alt="Cortex" className="h-12 w-auto sm:h-14" />
        <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full bg-brand-lime px-3 py-1.5 text-sm font-semibold text-brand-lime-foreground sm:px-4">
          <Plus className="size-4" strokeWidth={3} />
          <span className="truncate">Saúde Mental em foco</span>
        </div>
        <h1 className="mt-5 text-xl font-bold">Área do Profissional</h1>
        <p className="mt-1 text-center text-sm text-neutral-500">
          Acesse suas credenciais Rede Saúde ID.
        </p>
      </div>

      <form className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5" onSubmit={entrarComSenha}>
        <div className="flex flex-col gap-2">
          <label htmlFor="senha" className="text-sm font-medium text-neutral-900">
            Senha
          </label>
          <div className="relative">
            <input
              id="senha"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              disabled={loading || lendoDigital}
              className="h-12 w-full rounded-lg border border-input bg-neutral-100 px-4 pr-12 text-base text-neutral-900 outline-none transition-colors focus:border-brand-green focus:bg-white focus:ring-2 focus:ring-brand-green/30 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              disabled={loading || lendoDigital}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-50"
            >
              {showPassword ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
            </button>
          </div>
        </div>

        {formError && <p className="text-sm text-red-600">Digite sua senha para entrar.</p>}

        <button
          type="submit"
          disabled={loading || lendoDigital}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-lime text-base font-semibold text-brand-lime-foreground transition-colors hover:brightness-95 disabled:pointer-events-none disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-5 animate-spin" /> : 'Entrar'}
        </button>

        <button
          type="button"
          onClick={entrarComDigital}
          disabled={loading || lendoDigital}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-green text-base font-semibold text-white transition-colors hover:brightness-110 disabled:pointer-events-none disabled:opacity-60"
        >
          {lendoDigital ? (
            <>
              <Loader2 className="size-5 animate-spin" />
              Lendo digital...
            </>
          ) : (
            <>
              <Fingerprint className="size-5" />
              Entrar com digital
            </>
          )}
        </button>
      </form>

      <button
        type="button"
        onClick={onVoltar}
        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
      >
        <ArrowLeft className="size-4" />
        Voltar ao portal
      </button>
    </div>
  )
}
