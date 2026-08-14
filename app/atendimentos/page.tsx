'use client'

import { LogOut, User } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { PainelAtendimentos } from '@/components/atendimentos/painel-atendimentos'
import { NavegacaoLateral } from '@/components/navegacao-lateral'

export default function AtendimentosPage() {
  const [usuario] = useState('maria.santos')

  return (
    <main className="flex min-h-screen bg-neutral-100">
      <NavegacaoLateral />

      <div className="flex min-w-0 flex-1 flex-col">
      {/* Topbar */}
      <header className="flex h-14 items-center justify-between border-b border-border bg-white px-6">
        <div className="flex items-center gap-3">
          <img src="/cpqd-logo.png" alt="CPQD" className="h-9 w-auto" />
          <span className="hidden text-sm font-semibold text-neutral-900 sm:inline">
            Saúde Mental em foco
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-sm text-neutral-700">
            <User className="size-4 text-neutral-500" />
            {usuario}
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

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col gap-6 px-4 py-6 sm:px-8">
        <div className="flex items-center justify-between py-2">
          <div>
            <h1 className="text-2xl font-semibold text-neutral-900">Atendimentos</h1>
            <p className="text-sm text-neutral-700">
              Visualize os atendimentos disponíveis no painel e cadastre novos pacientes.
            </p>
          </div>
        </div>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <PainelAtendimentos />
        </section>
      </div>
      </div>
    </main>
  )
}