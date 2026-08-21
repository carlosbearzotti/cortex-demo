'use client'

import { useState } from 'react'
import { CheckCircle2, ChevronRight, ClipboardList } from 'lucide-react'

import { useAtendimentoAcao } from '@/lib/atendimento-compartilhado'
import { BotaoAtendimentoAtivo } from './botao-atendimento-ativo'

const HISTORICO = [
  { data: '12/08/2026', titulo: 'Consulta de rotina', responsavel: 'Dra. Ana Souza' },
  { data: '08/08/2026', titulo: 'Atendimento online', responsavel: 'Dr. Carlos Almeida' },
  { data: '01/08/2026', titulo: 'Medição incomum', responsavel: 'Dr. Carlos Almeida' },
]

export function AbaAtendimento() {
  const { atendimento, abrirMeet } = useAtendimentoAcao()
  const [mostrarHistorico, setMostrarHistorico] = useState(false)

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-neutral-100">
      <div className="bg-[#01496A] px-4 pb-5 pt-3 text-white">
        <p className="text-sm font-semibold text-white/80">Acompanhe seus atendimentos</p>
        <p className="mt-0.5 text-lg font-bold">Atendimento em tempo real</p>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        {atendimento ? (
          <BotaoAtendimentoAtivo atendimento={atendimento} onClick={abrirMeet} />
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-neutral-300 bg-white px-4 py-8 text-center">
            <CheckCircle2 className="size-9 text-neutral-300" />
            <p className="mt-3 text-sm font-bold text-neutral-800">Nenhum atendimento ativo</p>
            <p className="mt-1 text-xs text-neutral-500">
              Quando um profissional solicitar acesso, o atendimento aparecerá aqui.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMostrarHistorico((v) => !v)}
          className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4 text-left"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#F3E7FB] text-[#542CC8]">
              <ClipboardList className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-neutral-900">Histórico de atendimento</p>
              <p className="text-xs text-neutral-500">Consultas e atendimentos anteriores</p>
            </div>
          </div>
          <ChevronRight className={`size-5 text-neutral-400 transition-transform ${mostrarHistorico ? 'rotate-90' : ''}`} />
        </button>

        {mostrarHistorico && (
          <div className="flex flex-col gap-2">
            {HISTORICO.map((item) => (
              <div
                key={`${item.data}-${item.titulo}`}
                className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{item.titulo}</p>
                  <p className="text-xs text-neutral-500">
                    {item.data} · {item.responsavel}
                  </p>
                </div>
                <span className="rounded-full bg-[#EDF4FF] px-2 py-0.5 text-[11px] font-medium text-[#01496A]">
                  Concluído
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}