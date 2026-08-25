'use client'

import { useRouter } from 'next/navigation'

import { Breadcrumb } from '@/components/agendamento/breadcrumb'
import { CabecalhoProntuario } from '@/components/agendamento/cabecalho-prontuario'
import { InformacoesPaciente } from '@/components/agendamento/informacoes-paciente'
import { PlanoCuidadoTabs } from '@/components/agendamento/plano-cuidado-tabs'
import { WidgetSolicitacao } from '@/components/agendamento/widget-solicitacao'
import { AppShell } from '@/components/app-shell'
import {
  addTicket,
  getTicket,
  getTicketAtual,
  setTicketStatus,
} from '@/lib/atendimentos-store'

const PACIENTE_MOCK = {
  nome: 'Maria Oliveira Santos',
  idade: 34,
  telefone: '(11) 98765-4321',
  email: 'maria.santos@exemplo.com',
  sexo: 'feminino',
  peso: '62,5',
  imc: '23,1',
  endereco: 'Rua das Flores, 123 - São Paulo/SP',
  condicoes: [{ label: 'Ansiedade' }, { label: 'Hipertensão' }],
}

const TICKET_MOCK = {
  disponibilidade: 'Manhã, tarde',
  motivo: 'Solicitação de atendimento online realizada pelo paciente.',
}

export default function AgendamentoPage() {
  const router = useRouter()

  const pausarAtendimento = () => {
    setTicketStatus(getTicketAtual(), 'IN_PROGRESS')
    router.push('/atendimentos')
  }

  const cancelarAtendimento = () => {
    setTicketStatus(getTicketAtual(), 'CANCELLED')
    router.push('/atendimentos')
  }

  const finalizarAtendimento = () => {
    const atual = getTicket(getTicketAtual())
    if (!atual) return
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
    router.push('/atendimentos')
  }

  const ticket = getTicket(getTicketAtual())
  const editavel = ticket ? ticket.status !== 'FINISHED' : true

  return (
    <AppShell>
      <Breadcrumb
        items={[
          { label: 'Painel de atendimento', href: '/atendimentos' },
          { label: 'Prontuário Digital' },
        ]}
      />

      <CabecalhoProntuario />

      <InformacoesPaciente {...PACIENTE_MOCK} status="Agendamento" />

      <section className="rounded-xl bg-white p-3 shadow-sm sm:rounded-2xl sm:p-6">
        <PlanoCuidadoTabs editavel={editavel} />
      </section>

      <WidgetSolicitacao
        disponibilidade={TICKET_MOCK.disponibilidade}
        motivo={TICKET_MOCK.motivo}
        onPausar={pausarAtendimento}
        onCancelar={cancelarAtendimento}
        onFinalizar={finalizarAtendimento}
      />
    </AppShell>
  )
}
