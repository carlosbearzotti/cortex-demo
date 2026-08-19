'use client'

import { ChevronRight, QrCode, ShieldCheck } from 'lucide-react'

import { papelRotulo, type Solicitacao } from '@/lib/solicitacao'

export function AbaCredenciais({
  solicitacao,
  leituraFalhou = false,
  onLimparAviso,
  onLerQr,
  onVisualizarPedido,
}: {
  solicitacao: Solicitacao | null
  leituraFalhou?: boolean
  onLimparAviso?: () => void
  onLerQr: () => void
  onVisualizarPedido: () => void
}) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-neutral-100">
      <div className="bg-[#542CC8] px-4 pb-5 pt-3 text-white">
        <p className="text-sm font-semibold text-white/80">Saúde iD</p>
        <p className="mt-0.5 text-lg font-bold">Credenciais e autorizações</p>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        {leituraFalhou && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-sm font-semibold text-red-700">Nenhum pedido encontrado</p>
            <p className="mt-0.5 text-xs text-red-600">
              O QR Code lido não contém uma solicitação de prova válida. Tente novamente.
            </p>
            {onLimparAviso && (
              <button
                type="button"
                onClick={onLimparAviso}
                className="mt-2 text-xs font-semibold text-red-700 underline"
              >
                Entendi
              </button>
            )}
          </div>
        )}

        {solicitacao ? (
          <div className="rounded-2xl border border-[#E2D5F7] bg-[#F7F2FE] p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#542CC8]/10">
                <ShieldCheck className="size-6 text-[#542CC8]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-neutral-900">Novo pedido de prova</p>
                <p className="mt-0.5 text-sm text-neutral-600">
                  {solicitacao.profissional.nome} ({papelRotulo(solicitacao.profissional.papel)})
                  solicitou acesso ao seu prontuário.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onVisualizarPedido}
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#542CC8] text-sm font-semibold text-white transition-colors hover:bg-[#6B3FDC]"
            >
              Visualizar pedido
              <ChevronRight className="size-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white px-4 py-8 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#F7F2FE]">
              <QrCode className="size-7 text-[#542CC8]" />
            </div>
            <p className="mt-4 text-sm font-bold text-neutral-900">Aguardando solicitação</p>
            <p className="mt-1 text-xs text-neutral-500">
              Quando um médico ou psicólogo solicitar acesso, você receberá um pedido de prova
              aqui.
            </p>
            <button
              type="button"
              onClick={onLerQr}
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#542CC8] px-5 text-sm font-semibold text-[#542CC8] transition-colors hover:bg-[#F7F2FE]"
            >
              <QrCode className="size-4" />
              Ler QR Code
            </button>
          </div>
        )}
      </div>
    </div>
  )
}