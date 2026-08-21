'use client'

import { BadgeCheck, ShieldCheck } from 'lucide-react'

import type { ProfissionalInfo } from '@/lib/profissional-store'

export function CredencialCard({ profissional }: { profissional: ProfissionalInfo }) {
  const papelRotulo = profissional.papel === 'medico' ? 'Médico' : 'Psicólogo'

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F5FA] px-3 py-1 text-xs font-bold text-[#31587F]">
          <BadgeCheck className="size-3.5" />
          Credencial verificada
        </span>
        <span className="inline-flex items-center rounded-full bg-[#E8F5E9] px-2.5 py-1 text-xs font-semibold text-[#1D6F00]">
          {papelRotulo}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#31587F]/10">
          <ShieldCheck className="size-6 text-[#31587F]" />
        </div>
        <div className="min-w-0">
          <p className="text-base font-bold text-neutral-900">{profissional.nome}</p>
          <p className="text-sm text-neutral-600">{profissional.especialidade}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 text-sm">
        <span className="text-neutral-500">Documento</span>
        <span className="font-semibold text-neutral-900">{profissional.documento}</span>
      </div>
    </div>
  )
}