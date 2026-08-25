'use client'

import { useEffect } from 'react'

import { Button } from '@/components/ui/button'
import type { Alteracao } from '@/lib/prontuario-store'
import { corDaAba } from '@/lib/prontuario-store'
import { cn } from '@/lib/utils'

interface ResumoAlteracoesModalProps {
  aberto: boolean
  tipo: string
  data: string
  alteracoes: Alteracao[]
  resumo?: string
  profissional?: string
  onFechar: () => void
}

function agruparPorAba(alteracoes: Alteracao[]) {
  return alteracoes.reduce<{ aba: string; itens: Alteracao[] }[]>((grupos, alteracao) => {
    const grupo = grupos.find((g) => g.aba === alteracao.aba)
    if (grupo) grupo.itens.push(alteracao)
    else grupos.push({ aba: alteracao.aba, itens: [alteracao] })
    return grupos
  }, [])
}

export function ResumoAlteracoesModal({
  aberto,
  tipo,
  data,
  alteracoes,
  resumo,
  profissional,
  onFechar,
}: ResumoAlteracoesModalProps) {
  useEffect(() => {
    if (!aberto) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto, onFechar])

  if (!aberto) return null

  const grupos = agruparPorAba(alteracoes)

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1100] flex items-end justify-center p-3 sm:items-center sm:p-4"
    >
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />
      <div className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-lg flex-col rounded-2xl bg-white p-5 shadow-xl sm:max-h-[85vh] sm:p-6">
<div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-neutral-900">Resumo do atendimento</h2>
            <div className="flex shrink-0 items-center gap-2">
              <span className="inline-flex h-6 items-center rounded px-3 text-sm font-medium bg-[#DBEFC3] text-[#1D6F00]">
                {tipo}
              </span>
              <span className="text-sm text-neutral-400">{data}</span>
            </div>
          </div>
          {profissional && (
            <p className="mt-1 text-xs font-medium text-neutral-500">{profissional}</p>
          )}

        <div className="mt-4 flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
          {resumo ? (
            <div className="rounded-lg border border-[#B9D9F0] bg-[#EDF4FF] p-4">
              <h3 className="text-sm font-bold text-[#01496A] uppercase">
                Avaliação e plano
              </h3>
              <p className="mt-1 text-sm text-neutral-800">{resumo}</p>
            </div>
          ) : null}

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-neutral-700 uppercase">
              Atualizações do Prontuário
            </h3>
            {grupos.length > 0 ? (
              <div className="flex flex-col gap-4">
                {grupos.map((grupo) => {
                  const cor = corDaAba(grupo.aba)
                  return (
                    <div key={grupo.aba} className="flex flex-col gap-2">
                      <span
                        className="inline-flex h-6 w-fit items-center gap-2 rounded px-2.5 text-xs font-medium"
                        style={{ backgroundColor: cor.bg, color: cor.texto }}
                      >
                        {grupo.aba}
                        <span
                          className="inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
                          style={{ backgroundColor: cor.texto }}
                        >
                          {grupo.itens.length}
                        </span>
                      </span>
                      <div className="flex flex-col gap-2">
                        {grupo.itens.map((alteracao) => (
                          <div
                            key={alteracao.id}
                            className="rounded-lg border border-neutral-200 bg-white p-3"
                          >
                            <p className="text-sm font-medium text-neutral-900">
                              {alteracao.rotulo}
                            </p>
                            <p className="mt-0.5 text-sm text-neutral-600">
                              <span className="text-neutral-400 line-through">
                                {alteracao.de}
                              </span>
                              <span className="mx-1.5 text-neutral-400">→</span>
                              <span className="font-medium text-neutral-900">
                                {alteracao.para}
                              </span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm text-neutral-600">
                Nenhuma alteração registrada neste atendimento.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            variant="secondary"
            onClick={onFechar}
            className={cn('bg-[#E3F3FF] text-[#0073CF] hover:bg-[#D4E9FA]')}
          >
            Fechar
          </Button>
        </div>
      </div>
    </div>
  )
}
