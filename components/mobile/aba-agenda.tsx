'use client'

import { Activity, Bell, Dumbbell, Pill, Thermometer } from 'lucide-react'
import { useAtendimentoAcao } from '@/lib/atendimento-compartilhado'
import { BotaoAtendimentoAtivo } from './botao-atendimento-ativo'

const EVENTOS = [
  {
    hora: '08:00',
    titulo: 'Medição de pressão',
    descricao: 'Medição em repouso',
    icone: Activity,
    cor: 'bg-[#EDF4FF] text-[#01496A]',
  },
  {
    hora: '12:30',
    titulo: 'Pausa para almoço',
    descricao: 'Retorno às 13:30',
    icone: Bell,
    cor: 'bg-[#FFF3D4] text-[#803301]',
  },
  {
    hora: '18:00',
    titulo: 'Tarefa não farmacológica',
    descricao: 'Caminhada de 30 minutos',
    icone: Dumbbell,
    cor: 'bg-[#E8F5E9] text-[#1D6F00]',
  },
  {
    hora: '21:00',
    titulo: 'Medicação noturna',
    descricao: '1 comprimido após o jantar',
    icone: Pill,
    cor: 'bg-[#F3E7FB] text-[#542CC8]',
  },
  {
    hora: '21:30',
    titulo: 'Sincronizar pulseira',
    descricao: 'Verificar dados do dia',
    icone: Thermometer,
    cor: 'bg-[#E3F5FA] text-[#31587F]',
  },
]

export function AbaAgenda() {
  const { atendimento, abrirMeet } = useAtendimentoAcao()

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-neutral-100">
      <div className="bg-[#31587F] px-4 pb-5 pt-3 text-white">
        <p className="text-sm font-semibold text-white/80">Olá, Maria</p>
        <p className="mt-0.5 text-lg font-bold">Sua agenda de hoje</p>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        {atendimento && (
          <BotaoAtendimentoAtivo atendimento={atendimento} onClick={abrirMeet} compacto />
        )}

        {EVENTOS.map(({ hora, titulo, descricao, icone: Icone, cor }) => (
          <div
            key={hora}
            className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4"
          >
            <div className="flex w-14 shrink-0 flex-col items-center">
              <span className="text-base font-bold text-neutral-900">{hora.split(':')[0]}</span>
              <span className="text-xs text-neutral-500">h{hora.split(':')[1]}</span>
            </div>
            <div className={`flex size-11 shrink-0 items-center justify-center rounded-full ${cor}`}>
              <Icone className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-neutral-900">{titulo}</p>
              <p className="text-xs text-neutral-500">{descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}