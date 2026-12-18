'use client'

import { Activity, Battery, Bluetooth, Footprints, Moon, Thermometer, Watch } from 'lucide-react'

const METRICAS = [
  { rotulo: 'Frequência cardíaca', valor: '72', unidade: 'bpm', status: 'Normal' },
  { rotulo: 'Saturação de oxigênio', valor: '98', unidade: '%', status: 'Normal' },
  { rotulo: 'Pressão arterial', valor: '120/80', unidade: 'mmHg', status: 'Normal' },
  { rotulo: 'Temperatura corporal', valor: '36,5', unidade: '°C', status: 'Normal' },
]

export function AbaPulseira() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-neutral-100">
      <div className="bg-[#0B3B2D] px-4 pb-5 pt-3 text-white">
        <p className="text-sm font-semibold text-white/80">Pulseira conectada</p>
        <p className="mt-0.5 text-lg font-bold">Seus sinais vitais</p>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#E3F5FA] text-[#0B3B2D]">
              <Watch className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-neutral-900">Pulseira Rede Saúde</p>
              <p className="text-xs text-neutral-500">Sincronizado há 2 minutos</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="flex items-center gap-1 text-xs font-semibold text-[#1D6F00]">
              <Bluetooth className="size-3" /> Conectada
            </span>
            <span className="flex items-center gap-1 text-xs text-neutral-500">
              <Battery className="size-3" /> 82%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {METRICAS.map(({ rotulo, valor, unidade, status }) => (
            <div key={rotulo} className="rounded-2xl border border-neutral-200 bg-white p-4">
              <div className="flex items-center gap-2">
                <Activity className="size-4 text-[#31587F]" />
                <p className="text-xs font-medium text-neutral-500">{rotulo}</p>
              </div>
              <p className="mt-2 text-2xl font-bold text-neutral-900">
                {valor}
                <span className="ml-1 text-xs font-normal text-neutral-500">{unidade}</span>
              </p>
              <span className="mt-1 inline-block rounded-full bg-[#DBEFC3] px-2 py-0.5 text-[11px] font-semibold text-[#1D6F00]">
                {status}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Moon className="size-4 text-[#542CC8]" />
              <p className="text-sm font-bold text-neutral-900">Sono da última noite</p>
            </div>
            <span className="text-sm font-bold text-neutral-900">7h 20m</span>
          </div>
          <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-neutral-200">
            <div className="w-1/3 bg-[#542CC8]" />
            <div className="w-1/4 bg-[#B99DE8]" />
            <div className="w-1/6 bg-neutral-300" />
            <div className="w-1/4 bg-[#7B5BBD]" />
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-neutral-500">
            <span>Profundo</span>
            <span>Leve</span>
            <span>REM</span>
            <span>Desperto</span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#FFF3D4] text-[#803301]">
              <Footprints className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-neutral-900">6.432 passos</p>
              <p className="text-xs text-neutral-500">Meta diária: 8.000 passos</p>
            </div>
          </div>
          <div className="flex h-2 w-20 overflow-hidden rounded-full bg-neutral-200">
            <div className="w-[80%] bg-[#803301]" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#F3E7FB] text-[#542CC8]">
              <Thermometer className="size-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-neutral-900">Tendência dos sinais</p>
              <p className="text-xs text-neutral-500">Estável nas últimas 24 horas</p>
            </div>
          </div>
          <span className="rounded-full bg-[#DBEFC3] px-2 py-0.5 text-[11px] font-semibold text-[#1D6F00]">
            Normal
          </span>
        </div>
      </div>
    </div>
  )
}