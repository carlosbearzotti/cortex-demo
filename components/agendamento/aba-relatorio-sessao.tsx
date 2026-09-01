'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { ResumoAlteracoesModal } from '@/components/agendamento/resumo-alteracoes-modal'
import { useProntuario, type ResumoAtendimento } from '@/lib/prontuario-store'
import { FileText } from 'lucide-react'

export function AbaRelatorioSessao({ editavel = false }: { editavel?: boolean }) {
  const { resumos } = useProntuario()
  const [resumoDetalhe, setResumoDetalhe] = useState<string | null>(null)

  const resumoSelecionado = resumos.find((resumo) => resumo.id === resumoDetalhe)

  const resumosPsicologo = resumos.filter((r) => r.papel === 'psicologo')

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start gap-2">
        <h3 className="text-lg font-bold text-neutral-700">
          Relatório da Sessão — Psicologia
        </h3>
        <p className="text-sm text-neutral-500">
          Histórico de atendimentos conduzidos pelo psicólogo.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {resumosPsicologo.length > 0 ? (
          <div className="relative flex flex-col gap-4 pl-6">
            {[...resumosPsicologo].reverse().map((resumo, index) => (
              <div key={resumo.id} className="relative">
                <span className="absolute -left-6 top-3 size-3 rounded-full border-2 bg-[#FCE7F3] border-[#9D174D]" />
                {index !== resumosPsicologo.length - 1 && (
                  <span className="absolute -left-[7px] top-8 bottom-[-16px] w-px bg-neutral-200" />
                )}
                <div className="flex items-start justify-between gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
                  <div className="flex min-w-0 flex-col gap-2">
                    <span className="inline-flex h-6 w-fit items-center rounded px-3 text-sm font-medium bg-[#FCE7F3] text-[#9D174D]">
                      {resumo.tipo}
                    </span>
                    {resumo.profissional && (
                      <p className="text-xs font-medium text-neutral-500">{resumo.profissional}</p>
                    )}
                    <p className="text-sm text-neutral-600">{resumo.observacoes || '—'}</p>
                    {resumo.laudo && (
                      <div className="mt-2 flex items-center gap-2 rounded-lg bg-[#FFF7E6] px-3 py-2">
                        <FileText className="size-4 text-[#803301]" />
                        <p className="text-xs font-semibold text-[#803301]">
                          Laudo: {resumo.laudo.diagnosticoCid}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span className="text-xs text-neutral-400">{resumo.data}</span>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="text-neutral-600"
                      onClick={() => setResumoDetalhe(resumo.id)}
                    >
                      Detalhes
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white px-4 py-8 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#FCE7F3]">
              <FileText className="size-7 text-[#9D174D]" />
            </div>
            <p className="mt-4 text-sm font-bold text-neutral-900">Nenhum relatório registrado</p>
            <p className="mt-1 text-xs text-neutral-500">
              Os relatórios de sessão do psicólogo aparecerão aqui.
            </p>
          </div>
        )}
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
