'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

import { PesquisaPaciente } from './pesquisa-paciente'
import { StatusColuna } from './status-coluna'
import { Ticket, TicketStatus, TicketType } from './ticket-card'

const NOMES = [
  'João da Silva',
  'Maria Souza',
  'Carlos Pereira',
  'Ana Lima',
  'Pedro Costa',
  'Fernanda Rocha',
  'Lucas Martins',
  'Juliana Alves',
]

const TIPOS: TicketType[] = [
  'ROUTINE_CALL',
  'UNUSUAL_MEASUREMENT',
  'WELCOME',
  'ABSENCE_OF_REPORT',
  'APPOINTMENT_REQUEST',
  'ONLINE_CARE',
]

const STATUS: TicketStatus[] = ['TODO', 'IN_PROGRESS', 'FINISHED', 'CANCELLED']

function agendarAtras(dias: number, horas: number) {
  const d = new Date()
  d.setDate(d.getDate() - dias)
  d.setHours(d.getHours() - horas)
  return d.toISOString()
}

function gerarTickets(): Ticket[] {
  const ticketAgendamento: Ticket = {
    id: 'ticket-agendamento',
    patientId: 'paciente-agendamento',
    patient: 'Maria Oliveira Santos',
    type: 'APPOINTMENT_REQUEST',
    status: 'TODO',
    createdAt: agendarAtras(1, 2),
    updatedAt: agendarAtras(1, 1),
  }

  const demais = Array.from({ length: 9 }, (_, i) => {
    const agora = agendarAtras((i + 1) % 5, i)
    return {
      id: `ticket-${i + 1}`,
      patientId: `paciente-${i + 1}`,
      patient: NOMES[(i + 1) % NOMES.length],
      type: TIPOS[(i + 1) % TIPOS.length],
      status: STATUS[(i + 1) % STATUS.length],
      createdAt: agora,
      updatedAt: agendarAtras(((i + 1) % 3) + 1, i + 1),
    }
  })

  return [ticketAgendamento, ...demais]
}

export interface PainelAtendimentosProps {
  tickets?: Ticket[]
}

export function PainelAtendimentos({ tickets }: PainelAtendimentosProps) {
  const router = useRouter()
  const [termoBusca, setTermoBusca] = useState('')
  const [dados] = useState<Ticket[]>(() => tickets ?? gerarTickets())

  const filtrados = useMemo(() => {
    if (!termoBusca.trim()) return dados
    return dados.filter((t) =>
      t.patient.toLowerCase().includes(termoBusca.toLowerCase()),
    )
  }, [dados, termoBusca])

  const naoIniciados = filtrados.filter((t) => t.status === 'TODO')
  const emAtendimento = filtrados.filter((t) => t.status === 'IN_PROGRESS')
  const concluidos = filtrados.filter(
    (t) => t.status === 'FINISHED' || t.status === 'CANCELLED',
  )

  const getButtonText = (coluna: string, ticket: Ticket) => {
    if (coluna === 'Não iniciado') return 'Iniciar'
    if (coluna === 'Em atendimento') return 'Continuar'
    if (coluna === 'Concluído') {
      return ['ROUTINE_CALL', 'ABSENCE_OF_REPORT', 'UNUSUAL_MEASUREMENT'].includes(
        ticket.type,
      )
        ? 'Visualizar'
        : undefined
    }
    return undefined
  }

  const abrirTicket = (_ticket: Ticket) => {
    router.push('/agendamento')
  }

  return (
    <div>
      <PesquisaPaciente onSearch={(v) => setTermoBusca(v)} />

      <div className="mt-6 flex w-full gap-2">
        <StatusColuna
          title="Não iniciado"
          emptyMessage="Nenhum atendimento disponível"
          tickets={naoIniciados}
          buttonText={(t) => getButtonText('Não iniciado', t)}
          onAcao={abrirTicket}
        />
        <StatusColuna
          title="Em atendimento"
          emptyMessage="Nenhum paciente em atendimento"
          tickets={emAtendimento}
          buttonText={(t) => getButtonText('Em atendimento', t)}
          onAcao={abrirTicket}
        />
        <StatusColuna
          title="Concluído"
          emptyMessage="Nenhum atendimento concluído"
          tickets={concluidos}
          buttonText={(t) => getButtonText('Concluído', t)}
          onAcao={abrirTicket}
        />
      </div>
    </div>
  )
}