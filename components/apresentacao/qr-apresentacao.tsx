'use client'

import { useEffect, useRef, useState } from 'react'
import { Loader2, QrCode, RefreshCw } from 'lucide-react'
import { MockQrCode } from '@/components/ui/mock-qrcode'

function criarSessaoCredencial() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function QrApresentacao() {
  const [sessaoCredencial, setSessaoCredencial] = useState(criarSessaoCredencial)
  const [aguardando, setAguardando] = useState(false)
  const [autorizado, setAutorizado] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const urlQr = `${typeof window !== 'undefined' ? window.location.origin : ''}/mobile?${new URLSearchParams({
    direto: '1',
    sessao: sessaoCredencial,
    papel: 'medico',
    profissional: 'Dr. Carlos Almeida',
    especialidade: 'Clínico Geral',
    documento: 'CRM-SP 654321',
    paciente: 'Público da apresentação',
  }).toString()}`

  useEffect(() => {
    if (!aguardando || autorizado) return

    let ativo = true
    const buscarCredencial = async () => {
      if (!ativo) return
      try {
        const response = await fetch(
          `/api/credenciais/sessoes/${encodeURIComponent(sessaoCredencial)}`,
          { cache: 'no-store' },
        )
        if (!response.ok) return
        const data = (await response.json()) as { credencial: { autorizado: boolean } | null }
        if (data.credencial?.autorizado) {
          setAutorizado(true)
          setAguardando(false)
        }
      } catch {
        return
      }
    }

    void buscarCredencial()
    intervalRef.current = window.setInterval(buscarCredencial, 1000)

    return () => {
      ativo = false
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [aguardando, autorizado, sessaoCredencial])

  function regenerarQr() {
    if (intervalRef.current) window.clearInterval(intervalRef.current)
    setAguardando(false)
    setAutorizado(false)
    setSessaoCredencial(criarSessaoCredencial())
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <p className="text-sm font-semibold text-[#542CC8]">Saúde Mental em foco</p>
        <h1 className="mt-2 text-2xl font-bold text-neutral-900 sm:text-3xl">
          Escaneie para abrir o app
        </h1>
        <p className="mt-2 text-sm text-neutral-500 sm:text-base">
          Aponte a câmera do celular para o QR Code abaixo e autorize o acesso.
        </p>
      </div>

      <div className="relative rounded-2xl border border-neutral-200 bg-white p-4 shadow-lg sm:p-6">
        <MockQrCode conteudo={urlQr} size={280} />

        {autorizado && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/90">
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-16 items-center justify-center rounded-full bg-[#E8F5E9]">
                <span className="text-3xl">✓</span>
              </div>
              <p className="text-lg font-bold text-[#1D6F00]">Autorizado!</p>
            </div>
          </div>
        )}

        {aguardando && !autorizado && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/80">
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="size-10 animate-spin text-[#542CC8]" />
              <p className="text-sm font-semibold text-[#542CC8]">Aguardando autorização...</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => setAguardando(true)}
          disabled={aguardando || autorizado}
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#542CC8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#6B3FDC] disabled:opacity-50"
        >
          <QrCode className="size-5" />
          Iniciar verificação
        </button>

        <button
          type="button"
          onClick={regenerarQr}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-300 px-4 text-sm font-semibold text-neutral-600 transition-colors hover:bg-neutral-100"
        >
          <RefreshCw className="size-4" />
          Gerar novo QR Code
        </button>
      </div>

      <div className="max-w-md rounded-xl bg-[#EDF4FF] p-4 text-center">
        <p className="text-sm text-[#01496A]">
          O público pode escanear este QR Code com o app <strong>Rede Saúde</strong> para autorizar
          o compartilhamento de credencial com o profissional.
        </p>
      </div>
    </div>
  )
}
