'use client'

import { ChevronDown, Clipboard, FileText, Info, Share } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Textarea } from '@/components/ui/textarea'

interface WidgetAtendimentoOnlineProps {
  motivo?: string
  link?: string
  onPausar?: () => void
  onFinalizar?: (observacoes: string) => void
  onGerarLaudo?: () => void
}

export function WidgetAtendimentoOnline({
  motivo,
  link,
  onPausar,
  onFinalizar,
  onGerarLaudo,
}: WidgetAtendimentoOnlineProps) {
  const [aberto, setAberto] = useState(false)
  const [observacoes, setObservacoes] = useState('')
  const [confirmacaoPausa, setConfirmacaoPausa] = useState(false)

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 w-full rounded-t-2xl bg-white shadow-[0_-4px_24px_rgba(0,0,0,0.15)] sm:left-auto sm:right-8 sm:max-w-lg"
      style={{ zIndex: 999 }}
    >
      {/* Cabeçalho do acordeão */}
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        className="flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#D5EDF4]">
          <Clipboard className="size-6 text-[#01496A]" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-base font-bold text-neutral-900 sm:text-lg">Atendimento online</span>
          <span className="text-sm text-neutral-600">Acesse o link e realize o atendimento</span>
        </span>
        <ChevronDown
          className={`size-5 shrink-0 text-neutral-500 transition-transform duration-300 ${
            aberto ? 'rotate-180' : ''
          }`}
        />
      </button>

      {aberto && (
        <div className="flex max-h-[calc(100dvh-9rem)] flex-col gap-4 overflow-y-auto px-4 pb-[max(env(safe-area-inset-bottom),1rem)] sm:px-5 sm:pb-5">
          {/* Motivo */}
          <div className="flex flex-col gap-2 rounded-xl bg-neutral-100 p-4">
            <p className="text-sm font-medium text-neutral-900">Motivo</p>
            <p className="text-sm text-neutral-900">{motivo || 'Não informado'}</p>
          </div>

          {/* Aviso link externo */}
          <div className="flex items-start gap-2 rounded-lg bg-[#EDF4FF] p-3 text-[#01496A]">
            <Info className="mt-0.5 size-5 shrink-0" />
            <p className="text-sm leading-[21px] tracking-[0.5px]">
              Ao acessar o atendimento você será redirecionado para um link externo do Google Meet.
            </p>
          </div>

          {/* Acessar link */}
          <Button
            variant="secondary"
            className="flex h-11 w-full items-center justify-center gap-2"
            disabled={!link}
            onClick={() => {
              if (link) window.open(link, '_blank')
            }}
          >
            <Share className="size-4" />
            Acessar sala virtual
          </Button>
 
          {/* Observações */}
          <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
            <label htmlFor="observacoes-online" className="text-sm font-medium text-neutral-900">
              Relatorio da Sessão (opcional)
            </label>
            <Textarea
              id="observacoes-online"
              rows={2}
              maxLength={150}
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              placeholder="Adicione observações do atendimento"
            />
          </div>

          {/* Aviso resumo IA */}
          <div className="flex items-start gap-2 rounded-lg bg-[#EDF4FF] p-3 text-[#01496A]">
            <Info className="mt-0.5 size-5 shrink-0" />
            <p className="text-sm leading-[21px] tracking-[0.5px]">
              Ao finalizar o atendimento, será realizado um resumo inteligente, com nossa IA, que
              constará no histórico dos atendimentos.
            </p>
          </div>

          {/* Ações */}
          <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">
            <Button
              variant="secondary"
              className="w-full text-neutral-600 sm:w-auto"
              onClick={() => setConfirmacaoPausa(true)}
            >
              Pausar
            </Button>
            {onGerarLaudo && (
              <Button
                variant="secondary"
                className="w-full bg-[#FCE7F3] text-[#9D174D] hover:bg-[#F9D5E5] sm:w-auto"
                onClick={onGerarLaudo}
              >
                <FileText className="size-4" />
                Gerar Laudo
              </Button>
            )}
            <Button
              onClick={() => onFinalizar?.(observacoes)}
              className="w-full bg-brand-lime text-brand-lime-foreground hover:brightness-95 sm:w-auto"
            >
              Finalizar
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        aberto={confirmacaoPausa}
        titulo="Pausar atendimento"
        descricao="É possível retomar o atendimento pelo Painel de Atendimento na coluna Em atendimento. As edições realizadas até agora ficarão salvas temporariamente, mas serão efetivadas apenas quando finalizar o atendimento."
        cancelarTexto="Cancelar"
        confirmarTexto="Salvar"
        onConfirmar={() => {
          onPausar?.()
          setConfirmacaoPausa(false)
        }}
        onFechar={() => setConfirmacaoPausa(false)}
      />
    </div>
  )
}
