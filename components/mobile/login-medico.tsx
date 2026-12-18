'use client'

import { ArrowLeft, Eye, EyeOff, Fingerprint, Loader2 } from 'lucide-react'
import { useState } from 'react'

interface LoginMedicoProps {
  onEntrar: () => void
  onVoltar: () => void
}

export function LoginMedico({ onEntrar, onVoltar }: LoginMedicoProps) {
  const [senhaVisivel, setSenhaVisivel] = useState(false)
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
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <div className="flex h-12 shrink-0 items-center gap-2 px-4">
        <button
          type="button"
          onClick={onVoltar}
          aria-label="Voltar"
          className="text-neutral-600"
        >
          <ArrowLeft className="size-5" />
        </button>
        <p className="text-base font-bold text-neutral-900">Área do Médico</p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6">
        <div className="flex flex-col items-center pt-6 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-[#F7F2FE]">
            <Fingerprint className="size-8 text-[#542CC8]" />
          </div>
          <p className="mt-4 text-sm font-semibold text-[#542CC8]">Rede Saúde ID</p>
          <h1 className="mt-1 text-lg font-bold text-neutral-900">Login do profissional</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Acesse suas credenciais para continuar.
          </p>
        </div>

        <form className="mt-6 flex flex-col gap-4" onSubmit={entrarComSenha}>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-neutral-800">Senha</label>
            <div className="relative">
              <input
                type={senhaVisivel ? 'text' : 'password'}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                disabled={loading || lendoDigital}
                className="h-12 w-full rounded-xl border border-neutral-300 bg-neutral-50 px-4 pr-12 text-base text-neutral-900 outline-none focus:border-[#542CC8] focus:ring-2 focus:ring-[#542CC8]/20 disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setSenhaVisivel((v) => !v)}
                aria-label={senhaVisivel ? 'Ocultar senha' : 'Mostrar senha'}
                disabled={loading || lendoDigital}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
              >
                {senhaVisivel ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
              </button>
            </div>
          </div>

          {formError && <p className="text-sm text-red-600">Digite sua senha para entrar.</p>}

          <button
            type="submit"
            disabled={loading || lendoDigital}
            className="h-12 w-full rounded-xl bg-[#542CC8] text-base font-semibold text-white transition-colors hover:bg-[#6B3FDC] disabled:opacity-60"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          <button
            type="button"
            onClick={entrarComDigital}
            disabled={loading || lendoDigital}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#542CC8]/30 bg-[#F7F2FE] text-base font-semibold text-[#542CC8] transition-colors hover:bg-[#EFE7FC] disabled:opacity-60"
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
      </div>
    </div>
  )
}