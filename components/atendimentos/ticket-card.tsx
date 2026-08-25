import { Calendar, Clock, User } from 'lucide-react'
import { useState } from 'react'

export type TicketType =
  | 'ROUTINE_CALL'
  | 'UNUSUAL_MEASUREMENT'
  | 'WELCOME'
  | 'ABSENCE_OF_REPORT'
  | 'APPOINTMENT_REQUEST'
  | 'ONLINE_CARE'

export type TicketStatus = 'TODO' | 'IN_PROGRESS' | 'FINISHED' | 'CANCELLED'

export interface Ticket {
  id: string
  patientId: string
  patient: string
  type: TicketType
  status: TicketStatus
  createdAt: string
  updatedAt: string
}

export const TICKET_TYPE_CONFIG: Record<TicketType, { label: string; bg: string; color: string }> =
  {
    ROUTINE_CALL: { label: 'Rotina', bg: '#DBEFC3', color: '#1D6F00' },
    UNUSUAL_MEASUREMENT: { label: 'Medição incomum', bg: '#F3E7FB', color: '#542CC8' },
    WELCOME: { label: 'Boas-vindas', bg: '#EDF4FF', color: '#01496A' },
    ABSENCE_OF_REPORT: { label: 'Ausência de reporte', bg: '#FFF3D4', color: '#803301' },
    APPOINTMENT_REQUEST: { label: 'Agendamento', bg: '#B9E5F3', color: '#31587F' },
    ONLINE_CARE: { label: 'Atendimento Online', bg: '#06b8d4', color: '#021217' },
  }

interface TicketCardProps {
  ticket: Ticket
  buttonText?: string
  onAcao?: (ticket: Ticket) => void
}

function formatarData(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function TicketCard({ ticket, buttonText, onAcao }: TicketCardProps) {
  const [hover, setHover] = useState(false)
  const config = TICKET_TYPE_CONFIG[ticket.type]
  const cancelado = ticket.status === 'CANCELLED'

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="flex min-h-[110px] w-full flex-col justify-between gap-3 rounded-lg bg-white p-3 shadow-[4px_8px_10px_rgba(0,0,0,0.05)] transition-all duration-200 hover:bg-[#EAF6FB] sm:p-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span
            className="inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-xs font-medium"
            style={{ backgroundColor: config.bg, color: config.color }}
          >
            {config.label}
          </span>

          {cancelado && (
            <span className="inline-flex shrink-0 items-center rounded bg-[#FFE6E8] px-1.5 py-0.5 text-xs font-medium text-[#760005]">
              Cancelado
            </span>
          )}
        </div>

        {buttonText && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onAcao?.(ticket)
            }}
            className={`${hover ? 'sm:inline-flex' : 'sm:hidden'} inline-flex shrink-0 rounded-md bg-brand-green px-3 py-1 text-xs font-semibold text-white transition-colors hover:brightness-110`}
          >
            {buttonText}
          </button>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <User className="size-4 text-neutral-500" />
          <span className="min-w-0 truncate text-sm font-semibold text-neutral-900">{ticket.patient}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-900">
          <span className="flex min-w-0 items-center gap-1.5">
            <Clock className="size-4 text-neutral-500" />
            {formatarData(ticket.createdAt)}
          </span>

          {ticket.type === 'ROUTINE_CALL' && (
            <span className="flex min-w-0 items-center gap-1.5">
              <Calendar className="size-4 text-neutral-500" />
              {formatarData(ticket.updatedAt)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
