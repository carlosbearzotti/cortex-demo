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
    <div className="flex flex-col gap-3 rounded-lg bg-neutral-100 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
      <div className="relative w-full sm:max-w-[552px]">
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
        className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-lime px-4 text-sm font-semibold text-brand-lime-foreground transition-colors hover:brightness-95 sm:w-auto"
      >
        <Plus className="size-4" />
        Novo paciente
      </button>
    </div>
  )
}
