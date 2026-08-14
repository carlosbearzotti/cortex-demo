import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { CampoValor, RadioSimNao, SeletorValor } from '@/components/agendamento/form-campos'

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

export function AbaQuestionario() {
  return (
    <div className="flex flex-col gap-6">
      <Secao titulo="Dados básicos de saúde">
        <CampoValor label="Circunferência abdominal" valor="92" sufixo="cm" />
        <div className="flex flex-wrap gap-6">
          <CampoValor label="Pressão arterial - Sistólica" valor="135" sufixo="mmHg" />
          <CampoValor label="Pressão arterial - Diastólica" valor="85" sufixo="mmHg" />
          <CampoValor label="Data da aferição" valor="14/08/2026" />
          <SeletorValor label="Frequência de aferição" valor="Semanal" />
        </div>
        <div className="flex flex-wrap items-start gap-10">
          <RadioSimNao label="Usa medicamentos para hipertensão?" valor="Sim" />
          <RadioSimNao label="Faz acompanhamento médico regular?" valor="Sim" />
        </div>
      </Secao>

      <Secao titulo="Histórico de saúde e hábitos de vida">
        <div className="flex flex-wrap items-start gap-10">
          <RadioSimNao label="Pratica atividade física regularmente?" valor="Sim" />
          <div className="min-w-[254px] flex-1">
            <CampoValor
              label="Tipo da atividade e frequência"
              valor="Caminhada, 3x por semana, 30 min"
            />
          </div>
        </div>
        <SeletorValor
          label="Como avalia sua alimentação?"
          valor="Regular (mistura de alimentos frescos e industrializados)"
        />
        <div className="flex flex-wrap gap-6">
          <CampoValor label="Média de sono por noite" valor="7" sufixo="Horas" />
          <CampoValor label="Ingestão de água por dia" valor="2" sufixo="Litros" />
          <CampoValor label="Nível de estresse percebido (0–10)" valor="5" />
          <CampoValor label="Percepção de bem-estar geral(0–10)" valor="7" />
        </div>
        <div className="flex flex-col gap-4">
          <RadioSimNao label="Participa de programas corporativos de saúde?" valor="Não" />
          <RadioSimNao label="Histórico familiar de doença cardiovascular precoce?" valor="Sim" />
        </div>
        <div className="flex flex-wrap gap-6">
          <SeletorValor label="Você possui o hábito de fumar?" valor="Nunca fumou" />
          <SeletorValor
            label="Você possui o hábito de ingerir bebida alcoólica?"
            valor="Ocasional"
          />
        </div>
      </Secao>

      <Secao titulo="Histórico de hipertensão arterial">
        <div className="flex flex-wrap gap-6">
          <CampoValor label="Data do diagnóstico" valor="10/05/2024" />
          <CampoValor label="Tempo de diagnóstico" valor="2 anos, 3 meses" desabilitado />
        </div>
        <div className="flex flex-wrap gap-6">
          <CampoValor label="Média da pressão arterial Sistólica" valor="135" sufixo="mmHg" />
          <CampoValor label="Média da pressão arterial Diastólica" valor="85" sufixo="mmHg" />
          <SeletorValor label="Nível de risco atual" valor="Moderado" desabilitado />
          <SeletorValor label="Local de aferição" valor="Casa" />
        </div>
        <div className="flex flex-wrap items-start gap-10">
          <RadioSimNao label="Episódios graves ou internação no último ano?" valor="Não" />
          <RadioSimNao label="Faz acompanhamento médico regular?" valor="Sim" />
        </div>
      </Secao>
    </div>
  )
}