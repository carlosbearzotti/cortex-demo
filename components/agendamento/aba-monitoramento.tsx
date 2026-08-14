import { Heart, Info, Plus } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import {
  CampoHorarios,
  CampoValor,
  CheckBox,
  OpcaoCheck,
  RadioSimNao,
  SeletorValor,
} from '@/components/agendamento/form-campos'

const PARAMETROS_AUTOMATICOS = [
  'Frequência cardíaca',
  'Oximetria',
  'Qualidade do sono',
  'Quantidade de passos',
]

interface SecaoParametroProps {
  titulo: string
  ativo: boolean
  children: ReactNode
}

function SecaoParametro({ titulo, ativo, children }: SecaoParametroProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <div className="flex items-center gap-3 px-4 py-3">
        <CheckBox ativo={ativo} />
        <span className="text-sm font-medium text-neutral-900">{titulo}</span>
      </div>
      {ativo && (
        <div className="flex flex-col gap-6 border-t border-neutral-200 px-4 py-4">
          {children}
        </div>
      )}
    </div>
  )
}

function FrequenciaMedida({ frequencia, horarios }: { frequencia: string; horarios: string[] }) {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <SeletorValor label="Frequência de medida" valor={frequencia} />
      <CampoHorarios horarios={horarios} />
    </div>
  )
}

function ColunaPressao({
  nome,
  alarmeLabel,
  alarmeValor,
  desejavelLabel,
  desejavelValor,
}: {
  nome: string
  alarmeLabel: string
  alarmeValor: string
  desejavelLabel: string
  desejavelValor: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-base font-bold text-neutral-900">{nome}</span>
      <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
      <CampoValor label={alarmeLabel} valor={alarmeValor} sufixo="mmHg" />
      <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
      <CampoValor label={desejavelLabel} valor={desejavelValor} sufixo="mmHg" />
    </div>
  )
}

function FaixaComDoisValores({
  valores,
  sufixo,
}: {
  valores: { rotulo: string; valor: string }[]
  sufixo: string
}) {
  return (
    <div className="flex flex-wrap gap-6">
      {valores.map((valor) => (
        <CampoValor key={valor.rotulo} label={valor.rotulo} valor={valor.valor} sufixo={sufixo} />
      ))}
    </div>
  )
}

export function AbaMonitoramento() {
  return (
    <div className="flex flex-col gap-6">
      <SecaoTitulo
        titulo="Parâmetros de saúde"
        descricao="Quais parâmetros de saúde serão acompanhados no plano de cuidados?"
        icone={Heart}
      />

      <div className="flex flex-wrap items-start gap-8">
        <SeletorValor label="Modelo da pulseira" valor="Galaxy Fit 3" />
        <RadioSimNao label="Dispositivo wearable ativo?" valor="Sim" />
        <Button variant="secondary" size="sm" className="mt-6 text-neutral-600">
          Histórico de medições
          <Plus className="size-4" />
        </Button>
      </div>

      <div className="flex w-full max-w-[420px] flex-col gap-1 rounded-lg bg-[#EDF4FF] p-3 text-[#01496A]">
        <div className="flex items-center gap-1">
          <Info className="size-5 shrink-0" />
          <span className="text-sm font-medium">Parâmetros monitorados automaticamente:</span>
        </div>
        <ul className="ml-10 list-disc space-y-0.5 text-sm">
          {PARAMETROS_AUTOMATICOS.map((parametro) => (
            <li key={parametro}>{parametro}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <SecaoParametro titulo="Pressão arterial" ativo>
          <div className="grid gap-6 sm:grid-cols-2">
            <ColunaPressao
              nome="Sistólica"
              alarmeLabel="Maior ou igual"
              alarmeValor="140"
              desejavelLabel="Menor ou igual"
              desejavelValor="120"
            />
            <ColunaPressao
              nome="Diastólica"
              alarmeLabel="Maior que"
              alarmeValor="90"
              desejavelLabel="Menor ou igual"
              desejavelValor="80"
            />
          </div>
          <FrequenciaMedida frequencia="Diariamente" horarios={['08:00', '20:00']} />
        </SecaoParametro>

        <SecaoParametro titulo="Glicemia" ativo>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores
              sufixo="mg/dl"
              valores={[
                { rotulo: 'Menor que', valor: '70' },
                { rotulo: 'Maior que', valor: '180' },
              ]}
            />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="mg/dl"
              valores={[
                { rotulo: 'Entre', valor: '70' },
                { rotulo: 'e', valor: '130' },
              ]}
            />
          </div>
          <FrequenciaMedida frequencia="Diariamente" horarios={['07:00', '12:00', '19:00']} />
        </SecaoParametro>

        <SecaoParametro titulo="Frequência cardíaca" ativo>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores
              sufixo="bpm"
              valores={[
                { rotulo: 'Menor que', valor: '50' },
                { rotulo: 'Maior que', valor: '120' },
              ]}
            />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="bpm"
              valores={[
                { rotulo: 'Entre', valor: '60' },
                { rotulo: 'e', valor: '100' },
              ]}
            />
          </div>
          <FrequenciaMedida frequencia="Diariamente" horarios={['08:00']} />
        </SecaoParametro>

        <SecaoParametro titulo="Oximetria" ativo>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores sufixo="%" valores={[{ rotulo: 'Menor que', valor: '90' }]} />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="%"
              valores={[{ rotulo: 'Maior ou igual', valor: '95' }]}
            />
          </div>
          <FrequenciaMedida frequencia="Diariamente" horarios={['08:00']} />
        </SecaoParametro>

        <SecaoParametro titulo="Temperatura corporal" ativo={false}>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores
              sufixo="°C"
              valores={[{ rotulo: 'Maior ou igual', valor: '37,8' }]}
            />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="°C"
              valores={[{ rotulo: 'Menor ou igual', valor: '36,8' }]}
            />
          </div>
          <FrequenciaMedida frequencia="Diariamente" horarios={['08:00']} />
        </SecaoParametro>

        <OpcaoCheck label="Qualidade do sono" ativo />
        <OpcaoCheck label="Quantidade de passos" ativo />
      </div>
    </div>
  )
}