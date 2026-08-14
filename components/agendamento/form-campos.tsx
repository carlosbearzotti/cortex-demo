import { Check, ChevronDown, Plus } from 'lucide-react'

import { cn } from '@/lib/utils'

interface CampoValorProps {
  label: string
  valor?: string
  sufixo?: string
  desabilitado?: boolean
}

export function CampoValor({ label, valor, sufixo, desabilitado }: CampoValorProps) {
  return (
    <div className="flex min-w-[254px] flex-col gap-1.5">
      <span className="text-sm font-medium text-neutral-900">{label}</span>
      <div
        className={cn(
          'flex h-10 w-full items-center gap-1 rounded-lg border border-neutral-300 bg-neutral-100 px-3 text-sm text-neutral-900',
          desabilitado && 'cursor-not-allowed opacity-50',
        )}
      >
        <span className="min-w-0 flex-1 truncate">{valor ?? ''}</span>
        {sufixo && <span className="shrink-0 text-xs text-neutral-500">{sufixo}</span>}
      </div>
    </div>
  )
}

interface SeletorValorProps {
  label: string
  valor?: string
  desabilitado?: boolean
}

export function SeletorValor({ label, valor, desabilitado }: SeletorValorProps) {
  return (
    <div className="flex min-w-[254px] flex-col gap-1.5">
      <span className="text-sm font-medium text-neutral-900">{label}</span>
      <div
        className={cn(
          'flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900',
          desabilitado && 'cursor-not-allowed opacity-50',
        )}
      >
        <span className="min-w-0 flex-1 truncate">{valor ?? 'Selecione'}</span>
        <ChevronDown className="size-4 shrink-0 text-neutral-500" />
      </div>
    </div>
  )
}

interface RadioSimNaoProps {
  label: string
  valor: 'Sim' | 'Não'
}

export function RadioSimNao({ label, valor }: RadioSimNaoProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm text-neutral-600">{label}</span>
      <div className="flex items-center gap-6">
        {(['Sim', 'Não'] as const).map((opcao) => (
          <span key={opcao} className="flex cursor-pointer items-center gap-2 text-sm text-neutral-900">
            <span
              className={cn(
                'flex size-4 items-center justify-center rounded-full border',
                opcao === valor ? 'border-brand-green' : 'border-neutral-400',
              )}
            >
              {opcao === valor && <span className="size-2 rounded-full bg-brand-green" />}
            </span>
            {opcao}
          </span>
        ))}
      </div>
    </div>
  )
}

interface CheckBoxProps {
  ativo: boolean
}

export function CheckBox({ ativo }: CheckBoxProps) {
  return (
    <span
      className={cn(
        'flex size-5 shrink-0 items-center justify-center rounded border',
        ativo ? 'border-brand-green bg-brand-green' : 'border-neutral-400 bg-white',
      )}
    >
      {ativo && <Check className="size-3.5 text-white" />}
    </span>
  )
}

interface OpcaoCheckProps {
  label: string
  ativo: boolean
}

export function OpcaoCheck({ label, ativo }: OpcaoCheckProps) {
  return (
    <div
      className={cn(
        'flex w-full items-center gap-3 rounded-lg border border-neutral-200 bg-white px-4 py-3 shadow-sm',
        !ativo && 'opacity-60',
      )}
    >
      <CheckBox ativo={ativo} />
      <span className="text-sm font-medium text-neutral-900">{label}</span>
    </div>
  )
}

interface CampoHorariosProps {
  horarios: string[]
}

export function CampoHorarios({ horarios }: CampoHorariosProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-neutral-900">Horários</span>
      <div className="flex flex-wrap items-end gap-4">
        {horarios.map((horario) => (
          <div
            key={horario}
            className="flex h-10 w-32 items-center rounded-lg border border-neutral-300 bg-neutral-100 px-3 text-sm text-neutral-900"
          >
            {horario}
          </div>
        ))}
        <button
          type="button"
          className="flex h-8 cursor-not-allowed items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-100 px-3 text-sm text-neutral-600 opacity-60"
        >
          <Plus className="size-4" />
          Adicionar horário
        </button>
      </div>
    </div>
  )
}