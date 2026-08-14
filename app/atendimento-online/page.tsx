'use client'

import { LogOut, User } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Breadcrumb } from '@/components/agendamento/breadcrumb'
import { InformacoesPaciente } from '@/components/agendamento/informacoes-paciente'
import { PlanoCuidadoTabs } from '@/components/agendamento/plano-cuidado-tabs'
import { WidgetAtendimentoOnline } from '@/components/agendamento/widget-atendimento-online'
import { NavegacaoLateral } from '@/components/navegacao-lateral'
import { getTicketAtual, setTicketStatus } from '@/lib/atendimentos-store'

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
  const [usuario] = useState('maria.santos')

  const pausarAtendimento = () => {
    setTicketStatus(getTicketAtual(), 'IN_PROGRESS')
    router.push('/atendimentos')
  }

  const finalizarAtendimento = () => {
    setTicketStatus(getTicketAtual(), 'FINISHED')
    router.push('/atendimentos')
  }

  return (
    <main className="flex min-h-screen bg-neutral-100">
      <NavegacaoLateral />

      <div className="flex min-w-0 flex-1 flex-col">
      {/* Topbar */}
      <header className="flex h-14 items-center justify-between border-b border-border bg-white px-6">
        <div className="flex items-center gap-3">
          <img src="/cpqd-logo.png" alt="CPQD" className="h-9 w-auto" />
          <span className="hidden text-sm font-semibold text-neutral-900 sm:inline">
            Saúde Mental em foco
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-sm text-neutral-700">
            <User className="size-4 text-neutral-500" />
            {usuario}
          </span>
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-neutral-600 transition-colors hover:bg-muted hover:text-neutral-900"
          >
            <LogOut className="size-4" />
            Sair
          </Link>
        </div>
      </header>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col gap-6 px-4 py-6 sm:px-8">
        <Breadcrumb
          items={[
            { label: 'Painel de atendimento', href: '/atendimentos' },
            { label: 'Atendimento Online' },
          ]}
        />

        <InformacoesPaciente {...PACIENTE_MOCK} status="Atendimento Online" />

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <PlanoCuidadoTabs />
        </section>
      </div>

      {/* Widget fixo */}
      <WidgetAtendimentoOnline
        motivo={TICKET_MOCK.motivo}
        link={TICKET_MOCK.link}
        onPausar={pausarAtendimento}
        onFinalizar={finalizarAtendimento}
      />
      </div>
    </main>
  )
}