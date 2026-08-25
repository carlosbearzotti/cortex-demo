'use client'

import { ChevronDown, Clipboard, Info } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

interface WidgetSolicitacaoProps {
  disponibilidade?: string
  motivo?: string
  onFinalizar?: () => void
  onCancelar?: (motivo?: string) => void
  onPausar?: () => void
}

export function WidgetSolicitacao({
  disponibilidade,
  motivo,
  onFinalizar,
  onCancelar,
  onPausar,
}: WidgetSolicitacaoProps) {
  const [aberto, setAberto] = useState(false)
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')
  const [observacoes, setObservacoes] = useState('')
  const [motivoCancelamento, setMotivoCancelamento] = useState('')
  const [confirmacao, setConfirmacao] = useState<'pausar' | 'cancelar' | null>(null)

  const canFinalizar = Boolean(data && horario)

  const formatarDisponibilidade = (value?: string) => {
    if (!value) return ''
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
  }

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
          <span className="text-base font-bold text-neutral-900 sm:text-lg">
            Solicitação de atendimento online
          </span>
          <span className="text-sm text-neutral-600">
            Entre em contato com o paciente e agende o atendimento
          </span>
        </span>
        <ChevronDown
          className={`size-5 shrink-0 text-neutral-500 transition-transform duration-300 ${
            aberto ? 'rotate-180' : ''
          }`}
        />
      </button>

      {aberto && (
        <div className="flex max-h-[calc(100dvh-9rem)] flex-col gap-4 overflow-y-auto px-4 pb-[max(env(safe-area-inset-bottom),1rem)] sm:px-5 sm:pb-5">
          {/* Disponibilidade e motivo */}
          <div className="flex flex-col gap-3 rounded-xl bg-neutral-100 p-4">
            {disponibilidade && (
              <div>
                <p className="text-sm font-medium text-neutral-900">
                  Horário de disponibilidade
                </p>
                <p className="text-sm text-neutral-900">{formatarDisponibilidade(disponibilidade)}</p>
              </div>
            )}
            {motivo && (
              <div>
                <p className="text-sm font-medium text-neutral-900">Motivo</p>
                <p className="text-sm text-neutral-900">{motivo}</p>
              </div>
            )}
          </div>

          {/* Data e horário */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="data-atendimento" className="text-sm font-medium text-neutral-900">
                Data do atendimento
              </label>
              <Input
                id="data-atendimento"
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                placeholder="dd/mm/aaaa"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="horario-atendimento" className="text-sm font-medium text-neutral-900">
                Horário
              </label>
              <Input
                id="horario-atendimento"
                type="time"
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
              />
            </div>
          </div>

          {/* Aviso */}
          <div className="flex items-start gap-2 self-stretch rounded-lg bg-[#EDF4FF] p-3 text-[#01496A]">
            <Info className="mt-0.5 size-5 shrink-0" />
            <p className="text-sm leading-[21px] tracking-[0.5px]">
              Será programada uma tarefa de Atendimento Online para você em seu painel de
              atendimentos. O atendimento será adicionado a agenda no aplicativo do paciente.
            </p>
          </div>

          {/* Observações */}
          <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
            <label htmlFor="observacoes" className="text-sm font-medium text-neutral-900">
              Observações do atendimento (opcional)
            </label>
            <Textarea
              id="observacoes"
              rows={3}
              maxLength={150}
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              placeholder="Adicione observações do atendimento"
            />
          </div>

          {/* Ações */}
          <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">
            <Button
              variant="secondary"
              className="w-full text-neutral-600 sm:w-auto"
              onClick={() => setConfirmacao('pausar')}
            >
              Pausar
            </Button>
            <Button variant="destructive" className="w-full sm:w-auto" onClick={() => setConfirmacao('cancelar')}>
              Cancelar solicitação
            </Button>
            <Button
              onClick={onFinalizar}
              disabled={!canFinalizar}
              className="w-full bg-brand-lime text-brand-lime-foreground hover:brightness-95 sm:w-auto"
            >
              Finalizar
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        aberto={confirmacao === 'pausar'}
        titulo="Pausar atendimento"
        descricao="É possível retomar o atendimento pelo Painel de Atendimento na coluna Em atendimento. As edições realizadas até agora ficarão salvas temporariamente, mas serão efetivadas apenas quando finalizar o atendimento."
        cancelarTexto="Cancelar"
        confirmarTexto="Salvar"
        onConfirmar={() => {
          onPausar?.()
          setConfirmacao(null)
        }}
        onFechar={() => setConfirmacao(null)}
      />

      <ConfirmDialog
        aberto={confirmacao === 'cancelar'}
        titulo="Cancelar solicitação?"
        descricao="Ao cancelar o paciente será notificado com o motivo do cancelamento e liberado para realizar uma nova solicitação."
        cancelarTexto="Cancelar"
        confirmarTexto="Cancelar solicitação"
        destructive
        confirmarDesabilitado={!motivoCancelamento.trim()}
        onConfirmar={() => {
          onCancelar?.(motivoCancelamento)
          setConfirmacao(null)
        }}
        onFechar={() => setConfirmacao(null)}
      >
        <div className="mt-4 flex flex-col gap-2">
          <label htmlFor="motivo-cancelamento" className="text-sm font-medium text-neutral-900">
            Motivo do cancelamento
          </label>
          <Input
            id="motivo-cancelamento"
            value={motivoCancelamento}
            onChange={(e) => setMotivoCancelamento(e.target.value)}
            placeholder="Descreva o motivo do cancelamento"
          />
        </div>
      </ConfirmDialog>
    </div>
  )
}
