import { Check, ChevronDown, Plus, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'

interface CampoValorProps {
  label: string
  valor?: string
  sufixo?: string
  desabilitado?: boolean
  editavel?: boolean
  onChange?: (valor: string) => void
}

export function CampoValor({
  label,
  valor,
  sufixo,
  desabilitado,
  editavel,
  onChange,
}: CampoValorProps) {
  if (editavel && onChange) {
    return (
      <div className="flex w-full min-w-0 flex-col gap-1.5 sm:min-w-[254px]">
        <span className="text-sm font-medium text-neutral-900">{label}</span>
        <div className="relative">
          <Input
            value={valor ?? ''}
            disabled={desabilitado}
            className={cn('pr-10', desabilitado && 'cursor-not-allowed')}
            onChange={(e) => onChange(e.target.value)}
          />
          {sufixo && (
            <span className="absolute inset-y-0 right-3 flex items-center text-xs text-neutral-500">
              {sufixo}
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5 sm:min-w-[254px]">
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
  editavel?: boolean
  opcoes?: string[]
  onChange?: (valor: string) => void
}

export function SeletorValor({
  label,
  valor,
  desabilitado,
  editavel,
  opcoes = [],
  onChange,
}: SeletorValorProps) {
  if (editavel && onChange) {
    const opcoesCompleta =
      valor && !opcoes.includes(valor) ? [valor, ...opcoes] : opcoes
    return (
      <div className="flex w-full min-w-0 flex-col gap-1.5 sm:min-w-[254px]">
        <span className="text-sm font-medium text-neutral-900">{label}</span>
        <div className="relative">
          <select
            value={valor ?? ''}
            disabled={desabilitado}
            onChange={(e) => onChange(e.target.value)}
            className={cn(
              'h-10 w-full appearance-none rounded-lg border border-neutral-300 bg-white px-3 pr-9 text-sm text-neutral-900 outline-none transition-colors',
              'focus:border-brand-green focus:ring-2 focus:ring-brand-green/30',
              desabilitado && 'cursor-not-allowed opacity-50',
            )}
          >
            {opcoesCompleta.length === 0 && (
              <option value={valor ?? ''}>{valor ?? 'Selecione'}</option>
            )}
            {opcoesCompleta.map((opcao) => (
              <option key={opcao} value={opcao}>
                {opcao}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5 sm:min-w-[254px]">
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
  editavel?: boolean
  onChange?: (valor: 'Sim' | 'Não') => void
}

export function RadioSimNao({ label, valor, editavel, onChange }: RadioSimNaoProps) {
  const alternar = () => {
    if (!editavel || !onChange) return
    onChange(valor === 'Sim' ? 'Não' : 'Sim')
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm text-neutral-600">{label}</span>
      <div className="flex items-center gap-6">
        {(['Sim', 'Não'] as const).map((opcao) => (
          <span
            key={opcao}
            className={cn(
              'flex items-center gap-2 text-sm text-neutral-900',
              editavel && 'cursor-pointer',
            )}
            onClick={editavel ? alternar : undefined}
          >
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
  editavel?: boolean
  onChange?: (ativo: boolean) => void
}

export function CheckBox({ ativo, editavel, onChange }: CheckBoxProps) {
  return (
    <span
      role={editavel ? 'checkbox' : undefined}
      aria-checked={editavel ? ativo : undefined}
      className={cn(
        'flex size-5 shrink-0 items-center justify-center rounded border',
        ativo ? 'border-brand-green bg-brand-green' : 'border-neutral-400 bg-white',
        editavel && 'cursor-pointer',
      )}
      onClick={editavel ? () => onChange?.(!ativo) : undefined}
    >
      {ativo && <Check className="size-3.5 text-white" />}
    </span>
  )
}

interface OpcaoCheckProps {
  label: string
  ativo: boolean
  editavel?: boolean
  onChange?: (ativo: boolean) => void
}

export function OpcaoCheck({ label, ativo, editavel, onChange }: OpcaoCheckProps) {
  return (
    <div
      className={cn(
        'flex w-full items-center gap-3 rounded-lg border border-neutral-200 bg-white px-4 py-3 shadow-sm',
        !ativo && 'opacity-60',
        editavel && 'cursor-pointer',
      )}
      onClick={editavel ? () => onChange?.(!ativo) : undefined}
    >
      <CheckBox ativo={ativo} editavel={editavel} onChange={onChange} />
      <span className="text-sm font-medium text-neutral-900">{label}</span>
    </div>
  )
}

interface CampoHorariosProps {
  horarios: string[]
  editavel?: boolean
  onChange?: (horarios: string[]) => void
}

export function CampoHorarios({ horarios, editavel, onChange }: CampoHorariosProps) {
  if (editavel && onChange) {
    return (
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-neutral-900">Horários</span>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {horarios.map((horario, indice) => (
            <div key={indice} className="flex items-center gap-1.5">
              <input
                type="time"
                value={horario}
                onChange={(e) => {
                  const proximo = [...horarios]
                  proximo[indice] = e.target.value
                  onChange(proximo)
                }}
                className="h-10 w-28 rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-900 outline-none transition-colors focus:border-brand-green focus:ring-2 focus:ring-brand-green/30 sm:w-32"
              />
              <button
                type="button"
                aria-label="Remover horário"
                onClick={() => onChange(horarios.filter((_, j) => j !== indice))}
                className="flex size-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
              >
                <X className="size-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => onChange([...horarios, '08:00'])}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-600 transition-colors hover:bg-neutral-50"
          >
            <Plus className="size-4" />
            Adicionar horário
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-neutral-900">Horários</span>
      <div className="flex flex-wrap items-end gap-3 sm:gap-4">
        {horarios.map((horario) => (
          <div
            key={horario}
            className="flex h-10 w-28 items-center rounded-lg border border-neutral-300 bg-neutral-100 px-3 text-sm text-neutral-900 sm:w-32"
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
