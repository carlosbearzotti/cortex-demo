import { X } from 'lucide-react'

import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { CampoValor, SeletorValor } from '@/components/agendamento/form-campos'
import { cn } from '@/lib/utils'

const DIAS = [
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
  'Domingo',
]

const SELECIONADOS = ['Segunda-feira', 'Quarta-feira', 'Sexta-feira']

export function AbaAtendimentosPeriodicos() {
  return (
    <div className="flex flex-col gap-6">
      <SecaoTitulo
        titulo="Atendimento de rotina"
        descricao="Defina a periodicidade em que haverá atendimentos de rotina com o paciente"
      />

      <div className="flex flex-wrap items-end gap-6">
        <SeletorValor label="Periodicidade" valor="Semanal" />
        <CampoValor label="Melhor horário para o atendimento" valor="09:00" />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-neutral-900">Dias da semana</span>
        <div className="flex flex-wrap gap-2">
          {DIAS.map((dia) => {
            const selecionado = SELECIONADOS.includes(dia)
            return (
              <span
                key={dia}
                className={cn(
                  'flex h-8 items-center gap-2 rounded-lg px-3 text-sm',
                  selecionado ? 'bg-[#EDF4FF] text-[#01496A]' : 'bg-neutral-100 text-neutral-500',
                )}
              >
                {dia}
                {selecionado && <X className="size-3.5 cursor-pointer text-[#01496A]" />}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}