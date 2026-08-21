'use client'

import { Stethoscope, XCircle, Video } from 'lucide-react'

interface SolicitacaoAtendimentoProps {
  atendimento: { paciente: string; rotulo: string; ticketId: string; status: string } | null
  onAceitar: () => void
  onRecusar: () => void
  onFechar: () => void
}

export function SolicitacaoAtendimento({
  atendimento,
  onAceitar,
  onRecusar,
  onFechar,
}: SolicitacaoAtendimentoProps) {
  if (!atendimento || atendimento.status !== 'AGUARDANDO') return null

  function abrirGoogleMeet() {
    const meetUrl = `https://meet.google.com/new`
    window.open(meetUrl, '_blank', 'width=1024,height=768,noopener,noreferrer')
    onAceitar()
  }

  return (
    <div className="absolute inset-0 z-[1000] flex items-center justify-center p-4 bg-black/40" onClick={onFechar}>
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#FFF3D4]">
          <Stethoscope className="size-7 text-[#803301]" />
        </div>
        <h2 className="mt-4 text-center text-lg font-bold text-neutral-900">Novo atendimento iniciado</h2>
        <p className="mt-2 text-center text-sm text-neutral-600">
          <span className="font-semibold">{atendimento.paciente}</span>, o profissional
          <span className="font-semibold"> Dr. Carlos Almeida</span> iniciou um atendimento.
        </p>
        <p className="mt-2 text-center text-xs text-neutral-500">
          Tipo: {atendimento.rotulo}
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onRecusar}
            className="flex-1 h-12 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={abrirGoogleMeet}
            className="flex-1 h-12 rounded-xl bg-[#01496A] text-sm font-semibold text-white transition-colors hover:bg-[#016A9E] flex items-center justify-center gap-2"
          >
            <Video className="size-4" />
            Entrar na chamada
          </button>
        </div>

        <button
          type="button"
          onClick={onFechar}
          className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm text-neutral-500 hover:text-neutral-700"
        >
          <XCircle className="size-4" />
          Fechar
        </button>
      </div>
    </div>
  )
}