'use client'

import { useEffect, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'

interface ConfirmDialogProps {
  aberto: boolean
  titulo: string
  descricao: string
  confirmarTexto: string
  cancelarTexto?: string
  destructive?: boolean
  confirmarDesabilitado?: boolean
  children?: ReactNode
  onConfirmar: () => void
  onFechar: () => void
}

export function ConfirmDialog({
  aberto,
  titulo,
  descricao,
  confirmarTexto,
  cancelarTexto = 'Voltar',
  destructive = false,
  confirmarDesabilitado = false,
  children,
  onConfirmar,
  onFechar,
}: ConfirmDialogProps) {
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
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[1100] flex items-end justify-center p-3 sm:items-center sm:p-4">
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />
      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6">
        <h2 className="text-lg font-bold text-neutral-900">{titulo}</h2>
        <p className="mt-2 text-sm text-neutral-600">{descricao}</p>
        {children}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" className="w-full sm:w-auto" onClick={onFechar}>
            {cancelarTexto}
          </Button>
          <Button
            variant={destructive ? 'destructive' : 'default'}
            className={destructive ? 'w-full sm:w-auto' : 'w-full bg-brand-lime text-brand-lime-foreground hover:brightness-95 sm:w-auto'}
            disabled={confirmarDesabilitado}
            onClick={onConfirmar}
          >
            {confirmarTexto}
          </Button>
        </div>
      </div>
    </div>
  )
}
