import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { CampoValor, RadioSimNao, SeletorValor } from '@/components/agendamento/form-campos'
import { getValor, setValor, useProntuario } from '@/lib/prontuario-store'

const OPCOES_FREQ_AFERICAO = ['Diária', 'Semanal', 'Mensal']
const OPCOES_ALIMENTACAO = [
  'Excelente (alimentação equilibrada)',
  'Regular (mistura de alimentos frescos e industrializados)',
  'Ruim (alimentação com muitos industrializados)',
]
const OPCOES_FUMO = ['Nunca fumou', 'Ex-fumante', 'Fumante atual']
const OPCOES_ALCOOL = ['Não consome', 'Ocasional', 'Frequente']
const OPCOES_LOCAL_AFERICAO = ['Casa', 'Farmácia', 'Posto de saúde', 'Consultório']

function CabecalhoSecao({ titulo }: { titulo: string }) {
  return (
    <div className="flex items-center gap-2">
      <ArrowRight className="size-5 text-[#542CC8]" />
      <h4 className="text-xl font-bold text-[#4F4F4F]">{titulo}</h4>
    </div>
  )
}

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <CabecalhoSecao titulo={titulo} />
      <div className="flex flex-col gap-5">{children}</div>
      <hr className="border-border" />
    </div>
  )
}

export function AbaQuestionario({ editavel = false }: { editavel?: boolean }) {
  useProntuario()

  return (
    <div className="flex flex-col gap-6">
      <Secao titulo="Dados básicos de saúde">
        <CampoValor
          label="Circunferência abdominal"
          valor={getValor('q_circ_abdominal')}
          sufixo="cm"
          editavel={editavel}
          onChange={(v) => setValor('q_circ_abdominal', v)}
        />
        <div className="flex flex-wrap gap-6">
          <CampoValor
            label="Pressão arterial - Sistólica"
            valor={getValor('q_pa_sistolica')}
            sufixo="mmHg"
            editavel={editavel}
            onChange={(v) => setValor('q_pa_sistolica', v)}
          />
          <CampoValor
            label="Pressão arterial - Diastólica"
            valor={getValor('q_pa_diastolica')}
            sufixo="mmHg"
            editavel={editavel}
            onChange={(v) => setValor('q_pa_diastolica', v)}
          />
          <CampoValor
            label="Data da aferição"
            valor={getValor('q_data_afericao')}
            editavel={editavel}
            onChange={(v) => setValor('q_data_afericao', v)}
          />
          <SeletorValor
            label="Frequência de aferição"
            valor={getValor('q_freq_afericao')}
            editavel={editavel}
            opcoes={OPCOES_FREQ_AFERICAO}
            onChange={(v) => setValor('q_freq_afericao', v)}
          />
        </div>
        <div className="flex flex-wrap items-start gap-10">
          <RadioSimNao
            label="Usa medicamentos para hipertensão?"
            valor={getValor('q_usa_med_hipertensao') === 'Sim' ? 'Sim' : 'Não'}
            editavel={editavel}
            onChange={(v) => setValor('q_usa_med_hipertensao', v)}
          />
          <RadioSimNao
            label="Faz acompanhamento médico regular?"
            valor={getValor('q_acompanhamento_regular') === 'Sim' ? 'Sim' : 'Não'}
            editavel={editavel}
            onChange={(v) => setValor('q_acompanhamento_regular', v)}
          />
        </div>
      </Secao>

      <Secao titulo="Histórico de saúde e hábitos de vida">
        <div className="flex flex-wrap items-start gap-10">
          <RadioSimNao
            label="Pratica atividade física regularmente?"
            valor={getValor('q_pratica_atividade') === 'Sim' ? 'Sim' : 'Não'}
            editavel={editavel}
            onChange={(v) => setValor('q_pratica_atividade', v)}
          />
          <div className="min-w-0 flex-1 sm:min-w-[254px]">
            <CampoValor
              label="Tipo da atividade e frequência"
              valor={getValor('q_tipo_atividade')}
              editavel={editavel}
              onChange={(v) => setValor('q_tipo_atividade', v)}
            />
          </div>
        </div>
        <SeletorValor
          label="Como avalia sua alimentação?"
          valor={getValor('q_alimentacao')}
          editavel={editavel}
          opcoes={OPCOES_ALIMENTACAO}
          onChange={(v) => setValor('q_alimentacao', v)}
        />
        <div className="flex flex-wrap gap-6">
          <CampoValor
            label="Média de sono por noite"
            valor={getValor('q_sono')}
            sufixo="Horas"
            editavel={editavel}
            onChange={(v) => setValor('q_sono', v)}
          />
          <CampoValor
            label="Ingestão de água por dia"
            valor={getValor('q_agua')}
            sufixo="Litros"
            editavel={editavel}
            onChange={(v) => setValor('q_agua', v)}
          />
          <CampoValor
            label="Nível de estresse percebido (0–10)"
            valor={getValor('q_estresse')}
            editavel={editavel}
            onChange={(v) => setValor('q_estresse', v)}
          />
          <CampoValor
            label="Percepção de bem-estar geral(0–10)"
            valor={getValor('q_bem_estar')}
            editavel={editavel}
            onChange={(v) => setValor('q_bem_estar', v)}
          />
        </div>
        <div className="flex flex-col gap-4">
          <RadioSimNao
            label="Participa de programas corporativos de saúde?"
            valor={getValor('q_programas_corporativos') === 'Sim' ? 'Sim' : 'Não'}
            editavel={editavel}
            onChange={(v) => setValor('q_programas_corporativos', v)}
          />
          <RadioSimNao
            label="Histórico familiar de doença cardiovascular precoce?"
            valor={getValor('q_historico_familiar') === 'Sim' ? 'Sim' : 'Não'}
            editavel={editavel}
            onChange={(v) => setValor('q_historico_familiar', v)}
          />
        </div>
        <div className="flex flex-wrap gap-6">
          <SeletorValor
            label="Você possui o hábito de fumar?"
            valor={getValor('q_fumo')}
            editavel={editavel}
            opcoes={OPCOES_FUMO}
            onChange={(v) => setValor('q_fumo', v)}
          />
          <SeletorValor
            label="Você possui o hábito de ingerir bebida alcoólica?"
            valor={getValor('q_alcool')}
            editavel={editavel}
            opcoes={OPCOES_ALCOOL}
            onChange={(v) => setValor('q_alcool', v)}
          />
        </div>
      </Secao>

      <Secao titulo="Histórico de hipertensão arterial">
        <div className="flex flex-wrap gap-6">
          <CampoValor
            label="Data do diagnóstico"
            valor={getValor('q_data_diagnostico')}
            editavel={editavel}
            onChange={(v) => setValor('q_data_diagnostico', v)}
          />
          <CampoValor label="Tempo de diagnóstico" valor={getValor('q_tempo_diagnostico')} desabilitado />
        </div>
        <div className="flex flex-wrap gap-6">
          <CampoValor
            label="Média da pressão arterial Sistólica"
            valor={getValor('q_media_pa_sistolica')}
            sufixo="mmHg"
            editavel={editavel}
            onChange={(v) => setValor('q_media_pa_sistolica', v)}
          />
          <CampoValor
            label="Média da pressão arterial Diastólica"
            valor={getValor('q_media_pa_diastolica')}
            sufixo="mmHg"
            editavel={editavel}
            onChange={(v) => setValor('q_media_pa_diastolica', v)}
          />
          <SeletorValor label="Nível de risco atual" valor={getValor('q_nivel_risco')} desabilitado />
          <SeletorValor
            label="Local de aferição"
            valor={getValor('q_local_afericao')}
            editavel={editavel}
            opcoes={OPCOES_LOCAL_AFERICAO}
            onChange={(v) => setValor('q_local_afericao', v)}
          />
        </div>
        <div className="flex flex-wrap items-start gap-10">
          <RadioSimNao
            label="Episódios graves ou internação no último ano?"
            valor={getValor('q_episodios_graves') === 'Sim' ? 'Sim' : 'Não'}
            editavel={editavel}
            onChange={(v) => setValor('q_episodios_graves', v)}
          />
          <RadioSimNao
            label="Faz acompanhamento médico regular?"
            valor={getValor('q_acomp_regular_2') === 'Sim' ? 'Sim' : 'Não'}
            editavel={editavel}
            onChange={(v) => setValor('q_acomp_regular_2', v)}
          />
        </div>
      </Secao>
    </div>
  )
}
