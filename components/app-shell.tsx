'use client'

import { BadgeCheck, LogOut, User } from 'lucide-react'
import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'

import { NavegacaoLateral } from '@/components/navegacao-lateral'
import {
  getProfissionalAtual,
  isProfissionalVerificado,
  subscribe,
} from '@/lib/profissional-store'

export function AppShell({ children }: { children: React.ReactNode }) {
  const [usuario] = useState('maria.santos')
  const verificado = useSyncExternalStore(subscribe, isProfissionalVerificado, isProfissionalVerificado)
  const profissional = getProfissionalAtual()

  return (
    <div className="flex min-h-dvh flex-col overflow-hidden bg-neutral-100">
      <header className="flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-white px-3 py-2 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <img src="/cortex-logo.svg" alt="Cortex" className="h-9 w-auto" />
          <span className="hidden text-sm font-semibold text-neutral-900 sm:inline">
            Saúde Mental em foco
          </span>
        </div>

        <div className="flex min-w-0 items-center justify-end gap-1.5 sm:gap-2">
          {verificado && (
            <span
              title={`${profissional.nome} · ${profissional.especialidade} · ${profissional.documento}`}
              className="hidden items-center gap-1.5 rounded-full bg-[#e4f2d0] px-3 py-1.5 text-xs font-semibold text-[#4a7a1f] md:inline-flex"
            >
              <BadgeCheck className="size-4" />
              {profissional.nome} · {profissional.documento}
            </span>
          )}

          <span className="flex min-w-0 items-center gap-1.5 text-sm text-neutral-700">
            <User className="size-4 text-neutral-500" />
            <span className="max-w-24 truncate sm:max-w-none">{usuario}</span>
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

      <div className="flex min-h-0 flex-1">
        <NavegacaoLateral />
        <div className="min-w-0 flex-1 overflow-y-auto px-3 pb-24 pt-4 sm:px-6 md:py-6 lg:px-8">
          <div className="flex flex-col gap-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
