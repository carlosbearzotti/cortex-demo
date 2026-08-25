'use client'

import { Calendar, Clock, Info, User } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { Ticket } from './ticket-card'
import { TICKET_TYPE_CONFIG } from './ticket-card'

interface ModalAgendamentoProps {
  ticket: Ticket | null
  onConfirmar: (data: string, horario: string) => void
  onFechar: () => void
}

export function ModalAgendamento({ ticket, onConfirmar, onFechar }: ModalAgendamentoProps) {
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('')

  if (!ticket) return null

  const config = TICKET_TYPE_CONFIG[ticket.type]
  const podeConfirmar = Boolean(data && horario)

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1200] flex items-end justify-center p-3 sm:items-center sm:p-4"
    >
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />

      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 text-neutral-900 shadow-xl sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold">Agendar atendimento</p>
            <p className="text-sm text-neutral-600">
              Confirme os dados e escolha data e horário.
            </p>
          </div>
          <span
            className="inline-flex shrink-0 items-center rounded px-2 py-1 text-xs font-medium"
            style={{ backgroundColor: config.bg, color: config.color }}
          >
            {config.label}
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-xl bg-neutral-100 p-4">
          <div className="flex items-center gap-2">
            <User className="size-4 text-neutral-500" />
            <span className="text-sm font-semibold text-neutral-900">{ticket.patient}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-700">
            <Calendar className="size-4 text-neutral-500" />
            <span>
              Criado em{' '}
              {new Date(ticket.createdAt).toLocaleString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="data-agendamento" className="text-sm font-medium text-neutral-900">
              Data do atendimento
            </label>
            <Input
              id="data-agendamento"
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="horario-agendamento" className="text-sm font-medium text-neutral-900">
              Horário
            </label>
            <Input
              id="horario-agendamento"
              type="time"
              value={horario}
              onChange={(e) => setHorario(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-lg bg-[#EDF4FF] p-3 text-[#01496A]">
          <Info className="mt-0.5 size-5 shrink-0" />
          <p className="text-sm leading-relaxed">
            Ao confirmar, será gerado um ticket de atendimento online no painel.
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onFechar}>
            Cancelar
          </Button>
          <Button
            onClick={() => onConfirmar(data, horario)}
            disabled={!podeConfirmar}
            className="bg-brand-lime text-brand-lime-foreground hover:brightness-95"
          >
            <Clock className="size-4" />
            Confirmar
          </Button>
        </div>
      </div>
    </div>
  )
}
