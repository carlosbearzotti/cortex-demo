'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useState, useSyncExternalStore } from 'react'

import { getTickets, setTicketAtual, subscribe } from '@/lib/atendimentos-store'
import { PesquisaPaciente } from './pesquisa-paciente'
import { StatusColuna } from './status-coluna'
import { Ticket } from './ticket-card'

export function PainelAtendimentos() {
  const router = useRouter()
  const [termoBusca, setTermoBusca] = useState('')
  const dados = useSyncExternalStore(subscribe, getTickets, getTickets)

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

  const abrirTicket = (ticket: Ticket) => {
    setTicketAtual(ticket.id)
    router.push(ticket.type === 'ONLINE_CARE' ? '/atendimento-online' : '/agendamento')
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