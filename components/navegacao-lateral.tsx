'use client'

import { ArrowLeft, ArrowRight, CalendarPlus, ClipboardList, MonitorPlay } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { cn } from '@/lib/utils'

const ITENS = [
  { rotulo: 'Atendimentos', caminho: '/atendimentos', Icone: ClipboardList },
  { rotulo: 'Agendamento', caminho: '/agendamento', Icone: CalendarPlus },
  { rotulo: 'Apresentação', caminho: '/apresentacao', Icone: MonitorPlay },
]

export function NavegacaoLateral() {
  const [aberto, setAberto] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <aside
        className={cn(
          'hidden shrink-0 flex-col border-r border-neutral-200 bg-white py-4 transition-[width] duration-200 md:flex',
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

      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-neutral-200 bg-white/95 px-3 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
        {ITENS.map(({ rotulo, caminho, Icone }) => {
          const ativo = pathname === caminho
          return (
            <Link
              key={caminho}
              href={caminho}
              aria-label={rotulo}
              aria-current={ativo ? 'page' : undefined}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors',
                ativo ? 'bg-[#e4f2d0] text-[#4a7a1f]' : 'text-neutral-500',
              )}
            >
              <Icone className="size-5 shrink-0" />
              <span className="truncate">{rotulo}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}
