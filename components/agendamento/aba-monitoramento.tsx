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
import { getValor, setValor, useProntuario } from '@/lib/prontuario-store'

const PARAMETROS_AUTOMATICOS = [
  'Frequência cardíaca',
  'Oximetria',
  'Qualidade do sono',
  'Quantidade de passos',
]

const OPCOES_MODELO = ['Galaxy Fit 3', 'Mi Band 8', 'Apple Watch', 'Outro']
const OPCOES_FREQUENCIA = ['Diariamente', 'Diária', 'Semanalmente', 'Mensalmente']

interface SecaoParametroProps {
  titulo: string
  ativo: boolean
  editavel: boolean
  onToggle: (ativo: boolean) => void
  children: ReactNode
}

function SecaoParametro({ titulo, ativo, editavel, onToggle, children }: SecaoParametroProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <div
        className="flex items-center gap-3 px-3 py-3 sm:px-4"
        onClick={editavel ? () => onToggle(!ativo) : undefined}
      >
        <CheckBox ativo={ativo} editavel={editavel} onChange={onToggle} />
        <span className="min-w-0 text-sm font-medium text-neutral-900">{titulo}</span>
      </div>
      {ativo && (
        <div className="flex flex-col gap-6 border-t border-neutral-200 px-3 py-4 sm:px-4">
          {children}
        </div>
      )}
    </div>
  )
}

function FrequenciaMedida({
  frequenciaCampo,
  horariosCampo,
  editavel,
}: {
  frequenciaCampo: string
  horariosCampo: string
  editavel: boolean
}) {
  const horarios = getValor(horariosCampo)
    ? getValor(horariosCampo)
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean)
    : []

  return (
    <div className="flex flex-wrap items-end gap-4 sm:gap-6">
      <SeletorValor
        label="Frequência de medida"
        valor={getValor(frequenciaCampo)}
        editavel={editavel}
        opcoes={OPCOES_FREQUENCIA}
        onChange={(v) => setValor(frequenciaCampo, v)}
      />
      <CampoHorarios
        horarios={horarios}
        editavel={editavel}
        onChange={(novos) => setValor(horariosCampo, novos.join(','))}
      />
    </div>
  )
}

function ColunaPressao({
  nome,
  alarmeCampo,
  alarmeLabel,
  desejavelCampo,
  desejavelLabel,
  editavel,
}: {
  nome: string
  alarmeCampo: string
  alarmeLabel: string
  desejavelCampo: string
  desejavelLabel: string
  editavel: boolean
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-base font-bold text-neutral-900">{nome}</span>
      <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
      <CampoValor
        label={alarmeLabel}
        valor={getValor(alarmeCampo)}
        sufixo="mmHg"
        editavel={editavel}
        onChange={(v) => setValor(alarmeCampo, v)}
      />
      <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
      <CampoValor
        label={desejavelLabel}
        valor={getValor(desejavelCampo)}
        sufixo="mmHg"
        editavel={editavel}
        onChange={(v) => setValor(desejavelCampo, v)}
      />
    </div>
  )
}

function FaixaComDoisValores({
  valores,
  sufixo,
  editavel,
}: {
  valores: { rotulo: string; campo: string }[]
  sufixo: string
  editavel: boolean
}) {
  return (
    <div className="flex flex-wrap gap-4 sm:gap-6">
      {valores.map((valor) => (
        <CampoValor
          key={valor.campo}
          label={valor.rotulo}
          valor={getValor(valor.campo)}
          sufixo={sufixo}
          editavel={editavel}
          onChange={(v) => setValor(valor.campo, v)}
        />
      ))}
    </div>
  )
}

export function AbaMonitoramento({ editavel = false }: { editavel?: boolean }) {
  useProntuario()

  return (
    <div className="flex flex-col gap-6">
      <SecaoTitulo
        titulo="Parâmetros de saúde"
        descricao="Quais parâmetros de saúde serão acompanhados no plano de cuidados?"
        icone={Heart}
      />

      <div className="flex flex-wrap items-start gap-4 sm:gap-8">
        <SeletorValor
          label="Modelo da pulseira"
          valor={getValor('m_modelo_pulseira')}
          editavel={editavel}
          opcoes={OPCOES_MODELO}
          onChange={(v) => setValor('m_modelo_pulseira', v)}
        />
        <RadioSimNao
          label="Dispositivo wearable ativo?"
          valor={getValor('m_wearable_ativo') === 'Sim' ? 'Sim' : 'Não'}
          editavel={editavel}
          onChange={(v) => setValor('m_wearable_ativo', v)}
        />
        <Button variant="secondary" size="sm" className="w-full text-neutral-600 sm:mt-6 sm:w-auto">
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
        <SecaoParametro
          titulo="Pressão arterial"
          ativo={getValor('m_pa_ativo') === 'Sim'}
          editavel={editavel}
          onToggle={(v) => setValor('m_pa_ativo', v ? 'Sim' : 'Não')}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <ColunaPressao
              nome="Sistólica"
              alarmeCampo="m_pa_sis_alarme"
              alarmeLabel="Maior ou igual"
              desejavelCampo="m_pa_sis_desejavel"
              desejavelLabel="Menor ou igual"
              editavel={editavel}
            />
            <ColunaPressao
              nome="Diastólica"
              alarmeCampo="m_pa_dia_alarme"
              alarmeLabel="Maior que"
              desejavelCampo="m_pa_dia_desejavel"
              desejavelLabel="Menor ou igual"
              editavel={editavel}
            />
          </div>
          <FrequenciaMedida
            frequenciaCampo="m_pa_frequencia"
            horariosCampo="m_pa_horarios"
            editavel={editavel}
          />
        </SecaoParametro>

        <SecaoParametro
          titulo="Glicemia"
          ativo={getValor('m_glice_ativo') === 'Sim'}
          editavel={editavel}
          onToggle={(v) => setValor('m_glice_ativo', v ? 'Sim' : 'Não')}
        >
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores
              sufixo="mg/dl"
              editavel={editavel}
              valores={[
                { rotulo: 'Menor que', campo: 'm_glice_menor_alarme' },
                { rotulo: 'Maior que', campo: 'm_glice_maior_alarme' },
              ]}
            />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="mg/dl"
              editavel={editavel}
              valores={[
                { rotulo: 'Entre', campo: 'm_glice_entre' },
                { rotulo: 'e', campo: 'm_glice_e' },
              ]}
            />
          </div>
          <FrequenciaMedida
            frequenciaCampo="m_glice_frequencia"
            horariosCampo="m_glice_horarios"
            editavel={editavel}
          />
        </SecaoParametro>

        <SecaoParametro
          titulo="Frequência cardíaca"
          ativo={getValor('m_fc_ativo') === 'Sim'}
          editavel={editavel}
          onToggle={(v) => setValor('m_fc_ativo', v ? 'Sim' : 'Não')}
        >
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores
              sufixo="bpm"
              editavel={editavel}
              valores={[
                { rotulo: 'Menor que', campo: 'm_fc_menor' },
                { rotulo: 'Maior que', campo: 'm_fc_maior' },
              ]}
            />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="bpm"
              editavel={editavel}
              valores={[
                { rotulo: 'Entre', campo: 'm_fc_entre' },
                { rotulo: 'e', campo: 'm_fc_e' },
              ]}
            />
          </div>
          <FrequenciaMedida
            frequenciaCampo="m_fc_frequencia"
            horariosCampo="m_fc_horarios"
            editavel={editavel}
          />
        </SecaoParametro>

        <SecaoParametro
          titulo="Oximetria"
          ativo={getValor('m_oxi_ativo') === 'Sim'}
          editavel={editavel}
          onToggle={(v) => setValor('m_oxi_ativo', v ? 'Sim' : 'Não')}
        >
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores
              sufixo="%"
              editavel={editavel}
              valores={[{ rotulo: 'Menor que', campo: 'm_oxi_menor' }]}
            />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="%"
              editavel={editavel}
              valores={[{ rotulo: 'Maior ou igual', campo: 'm_oxi_maior' }]}
            />
          </div>
          <FrequenciaMedida
            frequenciaCampo="m_oxi_frequencia"
            horariosCampo="m_oxi_horarios"
            editavel={editavel}
          />
        </SecaoParametro>

        <SecaoParametro
          titulo="Temperatura corporal"
          ativo={getValor('m_temp_ativo') === 'Sim'}
          editavel={editavel}
          onToggle={(v) => setValor('m_temp_ativo', v ? 'Sim' : 'Não')}
        >
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#333]">Valor de alarme</span>
            <FaixaComDoisValores
              sufixo="°C"
              editavel={editavel}
              valores={[{ rotulo: 'Maior ou igual', campo: 'm_temp_maior' }]}
            />
            <span className="mt-2 text-sm font-semibold text-[#333]">Valor desejável</span>
            <FaixaComDoisValores
              sufixo="°C"
              editavel={editavel}
              valores={[{ rotulo: 'Menor ou igual', campo: 'm_temp_menor' }]}
            />
          </div>
          <FrequenciaMedida
            frequenciaCampo="m_temp_frequencia"
            horariosCampo="m_temp_horarios"
            editavel={editavel}
          />
        </SecaoParametro>

        <OpcaoCheck
          label="Qualidade do sono"
          ativo={getValor('m_qualidade_sono') === 'Sim'}
          editavel={editavel}
          onChange={(v) => setValor('m_qualidade_sono', v ? 'Sim' : 'Não')}
        />
        <OpcaoCheck
          label="Quantidade de passos"
          ativo={getValor('m_quantidade_passos') === 'Sim'}
          editavel={editavel}
          onChange={(v) => setValor('m_quantidade_passos', v ? 'Sim' : 'Não')}
        />
      </div>
    </div>
  )
}
