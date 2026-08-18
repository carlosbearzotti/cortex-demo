'use client'

import { ArrowLeft, ArrowRight, CalendarPlus, ClipboardList } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { cn } from '@/lib/utils'

const ITENS = [
  { rotulo: 'Atendimentos', caminho: '/atendimentos', Icone: ClipboardList },
  { rotulo: 'Agendamento', caminho: '/agendamento', Icone: CalendarPlus },
]

export function NavegacaoLateral() {
  const [aberto, setAberto] = useState(false)
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'flex shrink-0 flex-col border-r border-neutral-200 bg-white py-4 transition-[width] duration-200',
        aberto ? 'w-56' : 'w-16',
      )}
    >
      <nav className="flex flex-col gap-2 px-2">
        {ITENS.map(({ rotulo, caminho, Icone }) => {
          const ativo = pathname === caminho
          return (
            <Link
              key={caminho}
              href={caminho}
              title={rotulo}
              aria-label={rotulo}
              aria-current={ativo ? 'page' : undefined}
              className={cn(
                'flex h-10 items-center gap-3 rounded-lg px-2 transition-colors',
                aberto ? 'justify-start' : 'justify-center',
                ativo ? 'bg-[#e4f2d0] text-[#4a7a1f]' : 'text-neutral-500 hover:bg-neutral-100',
              )}
            >
              <Icone className="size-5 shrink-0" />
              {aberto && <span className="text-sm font-medium">{rotulo}</span>}
            </Link>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-label={aberto ? 'Recolher menu' : 'Expandir menu'}
        className={cn(
          'mt-auto flex h-10 items-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100',
          aberto ? 'w-full justify-start gap-3 px-2' : 'w-full justify-center px-0',
        )}
      >
        {aberto ? (
          <>
            <ArrowLeft className="size-5 shrink-0" />
            <span className="text-sm font-medium">Esconder menu</span>
          </>
        ) : (
          <ArrowRight className="size-5 shrink-0" />
        )}
      </button>
    </aside>
  )
}