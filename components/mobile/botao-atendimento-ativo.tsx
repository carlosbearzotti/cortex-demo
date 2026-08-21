'use client'

import { Video, Stethoscope } from 'lucide-react'
import type { AtendimentoAtivo } from '@/lib/atendimento-compartilhado'

interface BotaoAtendimentoAtivoProps {
  atendimento: AtendimentoAtivo | null
  onClick: () => void
  compacto?: boolean
}

export function BotaoAtendimentoAtivo({ atendimento, onClick, compacto = false }: BotaoAtendimentoAtivoProps) {
  if (!atendimento || atendimento.status === 'CONCLUIDO') return null

  const isEmAndamento = atendimento.status === 'EM_ANDAMENTO'
  const labelBotao = isEmAndamento ? 'Voltar à chamada' : 'Entrar na chamada'
  const badgeTexto = isEmAndamento ? 'AO VIVO' : 'AGUARDANDO'
  const badgeCor = isEmAndamento ? 'bg-[#DBEFC3] text-[#1D6F00]' : 'bg-[#FFF3D4] text-[#803301]'
  const bordaCor = isEmAndamento ? 'border-[#DBEFC3]' : 'border-[#FFF3D4]'
  const bgCor = isEmAndamento ? 'bg-[#DBEFC3]/30' : 'bg-[#FFF3D4]/30'

  if (compacto) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`flex items-center gap-2 rounded-xl ${bordaCor} ${bgCor} px-3 py-2 text-left w-full transition-colors hover:brightness-95`}
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#01496A]/10">
          <Video className="size-4.5 text-[#01496A]" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-neutral-900 truncate">Atendimento {isEmAndamento ? 'em andamento' : 'iniciado'}</p>
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${badgeCor}`}>
              {badgeTexto}
            </span>
          </div>
          <p className="text-xs text-neutral-500 truncate">
            {atendimento.rotulo} · Dr. Carlos Almeida
          </p>
        </div>
        <Video className="size-4.5 text-[#01496A] shrink-0" />
      </button>
    )
  }

  return (
    <div className={`rounded-2xl border ${bordaCor} ${bgCor} p-4 transition-colors`}>
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#01496A]/10">
          <Stethoscope className="size-5 text-[#01496A]" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-neutral-900">Atendimento {isEmAndamento ? 'em andamento' : 'iniciado'}</p>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeCor}`}>
              {badgeTexto}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-neutral-500">
            {atendimento.rotulo} · Dr. Carlos Almeida
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClick}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#01496A] text-sm font-semibold text-white transition-colors hover:bg-[#016A9E]"
      >
        <Video className="size-4" />
        {labelBotao}
      </button>
    </div>
  )
}