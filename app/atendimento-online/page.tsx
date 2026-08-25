'use client'

import { useRouter } from 'next/navigation'

import { Breadcrumb } from '@/components/agendamento/breadcrumb'
import { CabecalhoProntuario } from '@/components/agendamento/cabecalho-prontuario'
import { InformacoesPaciente } from '@/components/agendamento/informacoes-paciente'
import { PlanoCuidadoTabs } from '@/components/agendamento/plano-cuidado-tabs'
import { WidgetAtendimentoOnline } from '@/components/agendamento/widget-atendimento-online'
import { AppShell } from '@/components/app-shell'
import { getTicket, getTicketAtual, setTicketStatus } from '@/lib/atendimentos-store'
import { finalizarSessao } from '@/lib/prontuario-store'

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
  motivo: 'Solicitação de atendimento online realizada pelo paciente.',
  link: 'https://meet.google.com/abc-defg-hij',
}

export default function AtendimentoOnlinePage() {
  const router = useRouter()

  const pausarAtendimento = () => {
    setTicketStatus(getTicketAtual(), 'IN_PROGRESS')
    router.push('/atendimentos')
  }

  const finalizarAtendimento = (observacoes?: string) => {
    finalizarSessao(observacoes ?? '')
    setTicketStatus(getTicketAtual(), 'FINISHED')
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

      <InformacoesPaciente {...PACIENTE_MOCK} status="Atendimento Online" />

      <section className="rounded-xl bg-white p-3 shadow-sm sm:rounded-2xl sm:p-6">
        <PlanoCuidadoTabs editavel={editavel} />
      </section>

      <WidgetAtendimentoOnline
        motivo={TICKET_MOCK.motivo}
        link={TICKET_MOCK.link}
        onPausar={pausarAtendimento}
        onFinalizar={finalizarAtendimento}
      />
    </AppShell>
  )
}
