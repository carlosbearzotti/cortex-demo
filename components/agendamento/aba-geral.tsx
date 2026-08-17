'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'
import { ResumoAlteracoesModal } from '@/components/agendamento/resumo-alteracoes-modal'
import { getValor, setValor, useProntuario } from '@/lib/prontuario-store'

interface Ocorrencia {
  id?: string
  tipo: string
  descricao: string
  data: string
  cor: { bg: string; texto: string }
}

const OCORRENCIAS: Ocorrencia[] = [
  {
    tipo: 'Agendamento',
    descricao: 'Solicitação de atendimento online registrada pelo paciente.',
    data: '14/08/2026',
    cor: { bg: '#B9E5F3', texto: '#31587F' },
  },
  {
    tipo: 'Rotina',
    descricao: 'Atendimento de rotina semanal realizado via videochamada.',
    data: '12/08/2026',
    cor: { bg: '#DBEFC3', texto: '#1D6F00' },
  },
  {
    tipo: 'Medição incomum',
    descricao: 'Pressão arterial de 150/95 mmHg registrada fora do intervalo esperado.',
    data: '10/08/2026',
    cor: { bg: '#F3E7FB', texto: '#542CC8' },
  },
  {
    tipo: 'Ausência de reporte',
    descricao: 'Paciente não realizou o reporte diário de medições.',
    data: '08/08/2026',
    cor: { bg: '#FFF3D4', texto: '#803301' },
  },
]

const COR_ATENDIMENTO = { bg: '#DBEFC3', texto: '#1D6F00' }

export function AbaGeral({ editavel = false }: { editavel?: boolean }) {
  const { resumos } = useProntuario()
  const [resumoDetalhe, setResumoDetalhe] = useState<string | null>(null)

  const resumoSelecionado = resumos.find((resumo) => resumo.id === resumoDetalhe)

  const ocorrenciasAtendimento = [...resumos].reverse().map((resumo) => ({
    id: resumo.id,
    tipo: 'Atendimento Online',
    descricao: resumo.observacoes || '—',
    data: resumo.data,
    cor: COR_ATENDIMENTO,
  }))

  const linhas = [...ocorrenciasAtendimento, ...OCORRENCIAS].map((ocorrencia) => [
    <span
      key="tipo"
      className="inline-flex h-6 items-center rounded px-3 text-sm font-medium"
      style={{ backgroundColor: ocorrencia.cor.bg, color: ocorrencia.cor.texto }}
    >
      {ocorrencia.tipo}
    </span>,
    ocorrencia.descricao,
    ocorrencia.data,
    'id' in ocorrencia && ocorrencia.id ? (
      <Button
        key="detalhes"
        variant="secondary"
        size="sm"
        className="text-neutral-600"
        onClick={() => setResumoDetalhe(ocorrencia.id!)}
      >
        Detalhes
      </Button>
    ) : (
      <span key="detalhes" />
    ),
  ])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start gap-2">
        <h3 className="text-lg font-bold text-neutral-700">
          Observações da última entrevista
        </h3>
        {editavel ? (
          <Textarea
            rows={3}
            value={getValor('g_observacoes_entrevista')}
            onChange={(e) => setValor('g_observacoes_entrevista', e.target.value)}
            className="text-neutral-700"
          />
        ) : (
          <p className="text-sm text-neutral-600">
            {getValor('g_observacoes_entrevista')}
          </p>
        )}
        <Button variant="secondary" size="sm" className="mt-1 text-neutral-600">
          Ver histórico
          <Plus className="size-4" />
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-bold text-neutral-700">Últimas ocorrências</h3>
        <TabelaSimples
          colunas={[
            { cabecalho: 'Tipo' },
            { cabecalho: 'Descrição' },
            { cabecalho: 'Data' },
            { cabecalho: 'Ações' },
          ]}
          linhas={linhas}
        />
      </div>

      <ResumoAlteracoesModal
        aberto={resumoSelecionado !== undefined}
        titulo="Resumo do atendimento"
        alteracoes={resumoSelecionado?.alteracoes ?? []}
        resumo={resumoSelecionado?.observacoes}
        onFechar={() => setResumoDetalhe(null)}
      />
    </div>
  )
}