'use client'

import { ArrowLeft, ShieldCheck } from 'lucide-react'

import { CredencialCard } from '@/components/mobile/credencial-card'
import type { Solicitacao } from '@/lib/solicitacao'

export function PedidoProva({
  solicitacao,
  modo = 'credencial-profissional',
  onVoltar,
  onCompartilhar,
  onRecusar,
}: {
  solicitacao: Solicitacao
  modo?: 'credencial-profissional' | 'dados-paciente'
  onVoltar?: () => void
  onCompartilhar: () => void
  onRecusar: () => void
}) {
  const compartilhamentoPaciente = modo === 'dados-paciente'

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-neutral-100">
      <div className="flex h-12 shrink-0 items-center gap-2 px-4">
        {onVoltar && (
          <button
            type="button"
            onClick={onVoltar}
            aria-label="Voltar"
            className="text-neutral-600"
          >
            <ArrowLeft className="size-5" />
          </button>
        )}
        <p className="text-base font-bold text-neutral-900">
          {compartilhamentoPaciente ? 'Compartilhar dados' : 'Pedido de prova'}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
        {!compartilhamentoPaciente && <CredencialCard profissional={solicitacao.profissional} />}

        {compartilhamentoPaciente && (
          <div className="rounded-2xl border border-[#E2D5F7] bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#542CC8]">
              Prontuário do paciente
            </p>
            <h2 className="mt-2 text-lg font-bold text-neutral-900">
              {solicitacao.paciente || 'Maria Oliveira Santos'}
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Autorize o compartilhamento dos dados clínicos necessários para este atendimento
              online.
            </p>
          </div>
        )}

        <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-[#31587F]" />
            <p className="text-sm font-bold text-neutral-900">
              {compartilhamentoPaciente ? 'Solicitação de acesso' : 'Solicitação'}
            </p>
          </div>
          <p className="mt-2 text-sm text-neutral-600">
            {compartilhamentoPaciente ? (
              <>
                <span className="font-semibold">{solicitacao.profissional.nome}</span> solicita o
                compartilhamento dos dados de{' '}
                <span className="font-semibold">
                  {solicitacao.paciente || 'Maria Oliveira Santos'}
                </span>{' '}
                para realizar o atendimento online.
              </>
            ) : (
              <>
                <span className="font-semibold">{solicitacao.profissional.nome}</span> solicita
                acesso ao prontuário de{' '}
                <span className="font-semibold">
                  {solicitacao.paciente || 'Maria Oliveira Santos'}
                </span>{' '}
                para realizar o atendimento.
              </>
            )}
          </p>
        </div>

        <p className="mt-3 text-xs text-neutral-500">
          {compartilhamentoPaciente
            ? 'Ao compartilhar, o profissional terá acesso aos dados necessários para este atendimento.'
            : 'Ao compartilhar, sua credencial de saúde é enviada de forma segura para confirmar a identidade do profissional.'}
        </p>
      </div>

      <div className="flex shrink-0 flex-col gap-3 border-t border-neutral-200 bg-white px-4 py-4 pb-[max(env(safe-area-inset-bottom),1rem)] min-[360px]:flex-row">
        <button
          type="button"
          onClick={onRecusar}
          className="h-12 flex-1 rounded-xl border border-neutral-300 px-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={onCompartilhar}
          className="h-12 flex-1 rounded-xl bg-[#31587F] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#3C78A2]"
        >
          Compartilhar dados
        </button>
      </div>
    </div>
  )
}
