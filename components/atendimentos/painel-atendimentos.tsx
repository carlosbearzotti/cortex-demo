'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useState, useSyncExternalStore } from 'react'

import { gravarAtendimentoAtivo } from '@/lib/atendimento-compartilhado'
import {
  addTicket,
  autorizarTicket,
  getTickets,
  isTicketAutorizado,
  setTicketAtual,
  setTicketStatus,
  subscribe,
} from '@/lib/atendimentos-store'
import { iniciarSessao } from '@/lib/prontuario-store'
import { PesquisaPaciente } from './pesquisa-paciente'
import { ModalAgendamento } from './modal-agendamento'
import { StatusColuna } from './status-coluna'
import { Ticket, TICKET_TYPE_CONFIG } from './ticket-card'
import { VerificacaoProfissional } from './verificacao-profissional'

export function PainelAtendimentos() {
  const router = useRouter()
  const [termoBusca, setTermoBusca] = useState('')
  const [ticketEmVerificacao, setTicketEmVerificacao] = useState<Ticket | null>(null)
  const [ticketEmAgendamento, setTicketEmAgendamento] = useState<Ticket | null>(null)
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
      return ['ROUTINE_CALL', 'ABSENCE_OF_REPORT', 'UNUSUAL_MEASUREMENT', 'ONLINE_CARE'].includes(
        ticket.type,
      )
        ? 'Visualizar'
        : undefined
    }
    return undefined
  }

  const abrirTicket = (ticket: Ticket) => {
    if (ticket.status === 'TODO' || ticket.status === 'IN_PROGRESS') {
      if (ticket.type === 'APPOINTMENT_REQUEST') {
        setTicketEmAgendamento(ticket)
        return
      }
      if (isTicketAutorizado(ticket.id)) {
        entrarNoTicket(ticket)
        return
      }
      gravarAtendimentoAtivo({
        ticketId: ticket.id,
        paciente: ticket.patient,
        tipo: ticket.type,
        rotulo: TICKET_TYPE_CONFIG[ticket.type].label,
        status: 'AGUARDANDO',
        atualizadoEm: Date.now(),
      })
      setTicketEmVerificacao(ticket)
      return
    }
    entrarNoTicket(ticket)
  }

  const entrarNoTicket = (ticket: Ticket) => {
    gravarAtendimentoAtivo({
      ticketId: ticket.id,
      paciente: ticket.patient,
      tipo: ticket.type,
      rotulo: TICKET_TYPE_CONFIG[ticket.type].label,
      status: 'EM_ANDAMENTO',
      atualizadoEm: Date.now(),
    })
    setTicketAtual(ticket.id)
    iniciarSessao(ticket.patientId, ticket.id)
    router.push(ticket.type === 'ONLINE_CARE' ? '/atendimento-online' : '/agendamento')
  }

  return (
    <div>
      <PesquisaPaciente onSearch={(v) => setTermoBusca(v)} />

      <div className="mt-6 grid w-full grid-cols-1 gap-3 lg:grid-cols-3">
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

      <VerificacaoProfissional
        aberto={ticketEmVerificacao !== null}
        nomePaciente={ticketEmVerificacao?.patient ?? ''}
        onConfirmar={() => {
          if (ticketEmVerificacao) {
            autorizarTicket(ticketEmVerificacao.id)
            entrarNoTicket(ticketEmVerificacao)
          }
          setTicketEmVerificacao(null)
        }}
        onFechar={() => setTicketEmVerificacao(null)}
      />

      <ModalAgendamento
        ticket={ticketEmAgendamento}
        onConfirmar={(_data, _horario) => {
          if (ticketEmAgendamento) {
            const atual = ticketEmAgendamento
            setTicketStatus(atual.id, 'FINISHED')
            addTicket({
              id: `online-care-${Date.now()}`,
              patientId: atual.patientId,
              patient: atual.patient,
              type: 'ONLINE_CARE',
              status: 'TODO',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            })
          }
          setTicketEmAgendamento(null)
        }}
        onFechar={() => setTicketEmAgendamento(null)}
      />
    </div>
  )
}
