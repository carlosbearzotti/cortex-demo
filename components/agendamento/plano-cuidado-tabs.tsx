'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

import { AbaAtendimentosPeriodicos } from '@/components/agendamento/aba-atendimentos-periodicos'
import { AbaGeral } from '@/components/agendamento/aba-geral'
import { AbaMedicamentos } from '@/components/agendamento/aba-medicamentos'
import { AbaMonitoramento } from '@/components/agendamento/aba-monitoramento'
import { AbaProfissionais } from '@/components/agendamento/aba-profissionais'
import { AbaQuestionario } from '@/components/agendamento/aba-questionario'
import { AbaRelatorioSessao } from '@/components/agendamento/aba-relatorio-sessao'
import { AbaSaude } from '@/components/agendamento/aba-saude'
import { AbaTarefas } from '@/components/agendamento/aba-tarefas'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import {
  getAbasAlteradas,
  useProntuario,
} from '@/lib/prontuario-store'
import {
  getPapelAtivo,
  subscribe as subscribeProfissional,
} from '@/lib/profissional-store'
import type { Papel } from '@/lib/credencial'

const ABAS = [
  { valor: 'Geral', Conteudo: AbaGeral },
  { valor: 'Saúde', Conteudo: AbaSaude },
  { valor: 'Medicamentos', Conteudo: AbaMedicamentos },
  { valor: 'Monitoramento', Conteudo: AbaMonitoramento },
  { valor: 'Tarefas não farmacológicas', Conteudo: AbaTarefas },
  { valor: 'Atendimentos periódicos', Conteudo: AbaAtendimentosPeriodicos },
  { valor: 'Profissionais', Conteudo: AbaProfissionais },
  { valor: 'Questionário', Conteudo: AbaQuestionario },
  { valor: 'Relatório da Sessão', Conteudo: AbaRelatorioSessao },
]

const ABAS_POR_PAPEL: Record<Papel, string[]> = {
  medico: [
    'Geral',
    'Questionário',
    'Saúde',
    'Monitoramento',
    'Atendimentos periódicos',
    'Medicamentos',
  ],
  psicologo: ['Geral', 'Relatório da Sessão', 'Tarefas não farmacológicas', 'Profissionais'],
}

interface PlanoCuidadoTabsProps {
  editavel?: boolean
}

export function PlanoCuidadoTabs({ editavel = false }: PlanoCuidadoTabsProps) {
  const papel = useSyncExternalStore(
    subscribeProfissional,
    getPapelAtivo,
    getPapelAtivo,
  )
  const abasVisiveis = ABAS.filter((aba) => ABAS_POR_PAPEL[papel].includes(aba.valor))
  const [activeTab, setActiveTab] = useState(abasVisiveis[0].valor)
  useProntuario()
  const abasAlteradas = getAbasAlteradas()

  useEffect(() => {
    setActiveTab(abasVisiveis[0].valor)
  }, [papel, editavel])

  return (
    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(String(value))}>
      <TabsList>
        {abasVisiveis.map((aba) => (
          <TabsTab key={aba.valor} value={aba.valor} className="relative">
            {aba.valor}
            {abasAlteradas.includes(aba.valor) && (
              <span className="absolute -top-1 right-2 size-2 rounded-full bg-[#8DC63F]" />
            )}
          </TabsTab>
        ))}
      </TabsList>

      {abasVisiveis.map((aba) => (
        <TabsPanel key={aba.valor} value={aba.valor}>
          <aba.Conteudo editavel={editavel} />
        </TabsPanel>
      ))}
    </Tabs>
  )
}
