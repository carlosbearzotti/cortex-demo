'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ResumoAlteracoesModal } from '@/components/agendamento/resumo-alteracoes-modal'
import { getValor, setValor, useProntuario } from '@/lib/prontuario-store'

interface Ocorrencia {
  id?: string
  tipo: string
  descricao: string
  data: string
  autor?: string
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

  const ocorrenciasAtendimento: Ocorrencia[] = [...resumos].reverse().map((resumo) => ({
    id: resumo.id,
    tipo: 'Atendimento Online',
    descricao: resumo.observacoes || '—',
    data: resumo.data,
    autor: resumo.profissional,
    cor: COR_ATENDIMENTO,
  }))

  const ocorrencias = [...ocorrenciasAtendimento, ...OCORRENCIAS]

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
        <div className="relative flex flex-col gap-4 pl-6">
          {ocorrencias.map((ocorrencia, index) => (
            <div key={ocorrencia.id ?? `${ocorrencia.tipo}-${index}`} className="relative">
              <span
                className="absolute -left-6 top-3 size-3 rounded-full border-2"
                style={{ backgroundColor: ocorrencia.cor.bg, borderColor: ocorrencia.cor.texto }}
              />
              {index !== ocorrencias.length - 1 && (
                <span className="absolute -left-[7px] top-8 bottom-[-16px] w-px bg-neutral-200" />
              )}
              <div className="flex items-start justify-between gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
                <div className="flex min-w-0 flex-col gap-2">
                  <span
                    className="inline-flex h-6 w-fit items-center rounded px-3 text-sm font-medium"
                    style={{ backgroundColor: ocorrencia.cor.bg, color: ocorrencia.cor.texto }}
                  >
                    {ocorrencia.tipo}
                  </span>
                  {ocorrencia.autor && (
                    <p className="text-xs font-medium text-neutral-500">{ocorrencia.autor}</p>
                  )}
                  <p className="text-sm text-neutral-600">{ocorrencia.descricao}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span className="text-xs text-neutral-400">{ocorrencia.data}</span>
                  {ocorrencia.id ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="text-neutral-600"
                      onClick={() => setResumoDetalhe(ocorrencia.id!)}
                    >
                      Detalhes
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ResumoAlteracoesModal
        aberto={resumoSelecionado !== undefined}
        tipo={resumoSelecionado?.tipo ?? 'Atendimento Online'}
        data={resumoSelecionado?.data ?? ''}
        alteracoes={resumoSelecionado?.alteracoes ?? []}
        resumo={resumoSelecionado?.observacoes}
        profissional={resumoSelecionado?.profissional}
        onFechar={() => setResumoDetalhe(null)}
      />
    </div>
  )
}