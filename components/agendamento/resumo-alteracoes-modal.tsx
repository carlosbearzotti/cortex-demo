'use client'

import { useEffect } from 'react'

import { Button } from '@/components/ui/button'
import type { Alteracao } from '@/lib/prontuario-store'
import { cn } from '@/lib/utils'

interface ResumoAlteracoesModalProps {
  aberto: boolean
  titulo: string
  alteracoes: Alteracao[]
  resumo?: string
  onFechar: () => void
}

export function ResumoAlteracoesModal({
  aberto,
  titulo,
  alteracoes,
  resumo,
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1100] flex items-center justify-center p-4"
    >
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />
      <div className="relative flex max-h-[85vh] w-full max-w-lg flex-col rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-bold text-neutral-900">{titulo}</h2>

        <div className="mt-4 flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold text-neutral-700 uppercase">
              Atualizações do Prontuário
            </h3>
            {alteracoes.length > 0 ? (
              <div className="flex flex-col gap-2">
                {alteracoes.map((alteracao) => (
                  <div
                    key={alteracao.id}
                    className="rounded-lg border border-neutral-200 bg-white p-3"
                  >
                    <span
                      className={cn(
                        'inline-flex h-6 items-center rounded px-2.5 text-xs font-medium',
                        'bg-[#EDF4FF] text-[#01496A]',
                      )}
                    >
                      {alteracao.aba}
                    </span>
                    <p className="mt-2 text-sm font-medium text-neutral-900">{alteracao.rotulo}</p>
                    <p className="mt-0.5 text-sm text-neutral-600">
                      <span className="text-neutral-400 line-through">{alteracao.de}</span>
                      <span className="mx-1.5 text-neutral-400">→</span>
                      <span className="font-medium text-neutral-900">{alteracao.para}</span>
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-neutral-600">
                Nenhuma alteração registrada neste atendimento.
              </p>
            )}
          </div>

          {resumo ? (
            <div className="rounded-lg bg-neutral-100 p-3">
              <h3 className="text-sm font-bold text-neutral-700 uppercase">
                Resumo do atendimento
              </h3>
              <p className="mt-1 text-sm text-neutral-800">{resumo}</p>
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onFechar}>
            Fechar
          </Button>
        </div>
      </div>
    </div>
  )
}