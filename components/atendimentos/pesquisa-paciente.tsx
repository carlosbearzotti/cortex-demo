'use client'

import { Plus, Search } from 'lucide-react'
import { useState } from 'react'

import { Input } from '@/components/ui/input'

interface PesquisaPacienteProps {
  onSearch?: (value: string) => void
}

export function PesquisaPaciente({ onSearch }: PesquisaPacienteProps) {
  const [valor, setValor] = useState('')

  return (
    <div className="flex flex-col gap-3 rounded-lg bg-neutral-100 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:w-[552px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
        <Input
          type="search"
          value={valor}
          onChange={(e) => {
            setValor(e.target.value)
            onSearch?.(e.target.value)
          }}
          placeholder="Pesquisar atendimento por paciente"
          className="bg-white pl-9"
        />
      </div>

      <button
        type="button"
        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-lime px-4 text-sm font-semibold text-brand-lime-foreground transition-colors hover:brightness-95"
      >
        <Plus className="size-4" />
        Novo paciente
      </button>
    </div>
  )
}