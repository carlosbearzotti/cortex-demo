'use client'

import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import type { LaudoPsicologico } from '@/lib/prontuario-store'
import { getProfissionalAtual } from '@/lib/profissional-store'
import { cn } from '@/lib/utils'

interface LaudoPsicologicoModalProps {
  aberto: boolean
  onFechar: () => void
  onGerar: (laudo: LaudoPsicologico) => void
}

export function LaudoPsicologicoModal({
  aberto,
  onFechar,
  onGerar,
}: LaudoPsicologicoModalProps) {
  const profissional = getProfissionalAtual()
  const [motivo, setMotivo] = useState('')
  const [observacoesClinicas, setObservacoesClinicas] = useState('')
  const [diagnosticoCid, setDiagnosticoCid] = useState('')
  const [conduta, setConduta] = useState('')

  useEffect(() => {
    if (!aberto) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto, onFechar])

  useEffect(() => {
    if (!aberto) return
    setMotivo('')
    setObservacoesClinicas('')
    setDiagnosticoCid('')
    setConduta('')
  }, [aberto])

  if (!aberto) return null

  function handleGerar() {
    const laudo: LaudoPsicologico = {
      motivo,
      observacoesClinicas,
      diagnosticoCid,
      conduta,
      data: new Date().toLocaleDateString('pt-BR'),
      assinaturaProfissional: `${profissional.nome} · ${profissional.documento}`,
    }
    onGerar(laudo)
  }

  const isValid = motivo.trim() && observacoesClinicas.trim() && diagnosticoCid.trim() && conduta.trim()

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1100] flex items-end justify-center p-3 sm:items-center sm:p-4"
    >
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />
      <div className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-lg flex-col rounded-2xl bg-white p-5 shadow-xl sm:max-h-[85vh] sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-neutral-900">Laudo Psicológico</h2>
          <span className="inline-flex h-6 items-center rounded px-3 text-sm font-medium bg-[#FCE7F3] text-[#9D174D]">
            Psicologia
          </span>
        </div>
        <p className="mt-1 text-xs font-medium text-neutral-500">
          {profissional.nome} · {profissional.documento}
        </p>

        <div className="mt-4 flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
          <div className="flex flex-col gap-2">
            <label htmlFor="laudo-motivo" className="text-sm font-medium text-neutral-900">
              Motivo da consulta *
            </label>
            <input
              id="laudo-motivo"
              type="text"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Ex: Acompanhamento de ansiedade"
              className="h-10 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-sm text-neutral-900 outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="laudo-observacoes" className="text-sm font-medium text-neutral-900">
              Observações clínicas *
            </label>
            <Textarea
              id="laudo-observacoes"
              rows={3}
              value={observacoesClinicas}
              onChange={(e) => setObservacoesClinicas(e.target.value)}
              placeholder="Descreva as observações clínicas da sessão"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="laudo-cid" className="text-sm font-medium text-neutral-900">
              Diagnóstico (CID-10) *
            </label>
            <input
              id="laudo-cid"
              type="text"
              value={diagnosticoCid}
              onChange={(e) => setDiagnosticoCid(e.target.value)}
              placeholder="Ex: F41.1 - Transtorno de ansiedade generalizada"
              className="h-10 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-sm text-neutral-900 outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="laudo-conduta" className="text-sm font-medium text-neutral-900">
              Conduta *
            </label>
            <Textarea
              id="laudo-conduta"
              rows={3}
              value={conduta}
              onChange={(e) => setConduta(e.target.value)}
              placeholder="Descreva a conduta terapêutica adotada"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">
          <Button
            variant="secondary"
            onClick={onFechar}
            className={cn('bg-neutral-100 text-neutral-600 hover:bg-neutral-200')}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleGerar}
            disabled={!isValid}
            className="bg-[#9D174D] text-white hover:brightness-110 disabled:opacity-50"
          >
            Gerar Laudo
          </Button>
        </div>
      </div>
    </div>
  )
}
