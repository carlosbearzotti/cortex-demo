import { X } from 'lucide-react'

import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { CampoValor, SeletorValor } from '@/components/agendamento/form-campos'
import { alternarDia, getListaValores, getValor, setValor, useProntuario } from '@/lib/prontuario-store'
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

const OPCOES_PERIODICIDADE = ['Semanal', 'Quinzenal', 'Mensal']

export function AbaAtendimentosPeriodicos({ editavel = false }: { editavel?: boolean }) {
  useProntuario()
  const selecionados = getListaValores('ap_dias')

  return (
    <div className="flex flex-col gap-6">
      <SecaoTitulo
        titulo="Atendimento de rotina"
        descricao="Defina a periodicidade em que haverá atendimentos de rotina com o paciente"
      />

      <div className="flex flex-wrap items-end gap-6">
        <SeletorValor
          label="Periodicidade"
          valor={getValor('ap_periodicidade')}
          editavel={editavel}
          opcoes={OPCOES_PERIODICIDADE}
          onChange={(v) => setValor('ap_periodicidade', v)}
        />
        <CampoValor
          label="Melhor horário para o atendimento"
          valor={getValor('ap_horario')}
          editavel={editavel}
          onChange={(v) => setValor('ap_horario', v)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-neutral-900">Dias da semana</span>
        <div className="flex flex-wrap gap-2">
          {DIAS.map((dia) => {
            const selecionado = selecionados.includes(dia)
            return (
              <button
                key={dia}
                type="button"
                disabled={!editavel}
                onClick={() => alternarDia(dia)}
                className={cn(
                  'flex h-8 items-center gap-2 rounded-lg px-3 text-sm transition-colors disabled:cursor-default',
                  selecionado ? 'bg-[#EDF4FF] text-[#01496A]' : 'bg-neutral-100 text-neutral-500',
                  editavel && 'cursor-pointer',
                )}
              >
                {dia}
                {selecionado && <X className="size-3.5 text-[#01496A]" />}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}