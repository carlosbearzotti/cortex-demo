import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'

const OCORRENCIAS = [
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

export function AbaGeral() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start gap-2">
        <h3 className="text-lg font-bold text-neutral-700">
          Observações da última entrevista
        </h3>
        <p className="text-sm text-neutral-600">
          Paciente relatou que está seguindo a recomendação médica e praticando caminhadas
          diárias de 30 minutos. Sem queixas relevantes no momento.
        </p>
        <Button variant="secondary" size="sm" className="mt-1 text-neutral-600">
          Ver histórico
          <Plus className="size-4" />
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-bold text-neutral-700">Últimas ocorrências</h3>
        <TabelaSimples
          colunas={[{ cabecalho: 'Tipo' }, { cabecalho: 'Descrição' }, { cabecalho: 'Data' }]}
          linhas={OCORRENCIAS.map((ocorrencia) => [
            <span
              key="tipo"
              className="inline-flex h-6 items-center rounded px-3 text-sm font-medium"
              style={{ backgroundColor: ocorrencia.cor.bg, color: ocorrencia.cor.texto }}
            >
              {ocorrencia.tipo}
            </span>,
            ocorrencia.descricao,
            ocorrencia.data,
          ])}
        />
        <Button variant="secondary" size="sm" className="w-fit text-neutral-600">
          Ver histórico
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  )
}
