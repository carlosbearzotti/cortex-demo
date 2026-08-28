'use client'

import { useRouter } from 'next/navigation'
import { useState, useSyncExternalStore } from 'react'

import { Breadcrumb } from '@/components/agendamento/breadcrumb'
import { CabecalhoProntuario } from '@/components/agendamento/cabecalho-prontuario'
import { InformacoesPaciente } from '@/components/agendamento/informacoes-paciente'
import { LaudoPsicologicoModal } from '@/components/agendamento/laudo-psicologico-modal'
import { PlanoCuidadoTabs } from '@/components/agendamento/plano-cuidado-tabs'
import { WidgetAtendimentoOnline } from '@/components/agendamento/widget-atendimento-online'
import { AppShell } from '@/components/app-shell'
import { getTicket, getTicketAtual, setTicketStatus } from '@/lib/atendimentos-store'
import { credencialDeLaudoPsicologico, salvarCredencialPaciente } from '@/lib/carteira'
import { finalizarSessao, type LaudoPsicologico } from '@/lib/prontuario-store'
import {
  getPapelAtivo,
  getProfissionalAtual,
  subscribe as subscribeProfissional,
} from '@/lib/profissional-store'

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
  const papel = useSyncExternalStore(subscribeProfissional, getPapelAtivo, getPapelAtivo)
  const [modalLaudoAberto, setModalLaudoAberto] = useState(false)
  const [laudoPendente, setLaudoPendente] = useState<LaudoPsicologico | null>(null)

  const pausarAtendimento = () => {
    setTicketStatus(getTicketAtual(), 'IN_PROGRESS')
    router.push('/atendimentos')
  }

  const finalizarAtendimento = (observacoes?: string) => {
    finalizarSessao(observacoes ?? '', 'Atendimento online', laudoPendente ?? undefined)
    if (laudoPendente) {
      salvarCredencialPaciente(
        credencialDeLaudoPsicologico({
          laudo: laudoPendente,
          paciente: PACIENTE_MOCK.nome,
          profissional: getProfissionalAtual(),
        }),
      )
    }
    setTicketStatus(getTicketAtual(), 'FINISHED')
    router.push('/atendimentos')
  }

  const gerarLaudo = () => {
    setModalLaudoAberto(true)
  }

  const handleGerarLaudo = (laudo: LaudoPsicologico) => {
    setLaudoPendente(laudo)
    setModalLaudoAberto(false)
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
        onGerarLaudo={papel === 'psicologo' ? gerarLaudo : undefined}
      />

      <LaudoPsicologicoModal
        aberto={modalLaudoAberto}
        onFechar={() => setModalLaudoAberto(false)}
        onGerar={handleGerarLaudo}
      />
    </AppShell>
  )
}
