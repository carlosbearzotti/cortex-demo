'use client'

import { ArrowLeft } from 'lucide-react'

interface ConsentimentoProps {
  onVoltar: () => void
  onAceitar: () => void
}

const SECOES = [
  {
    titulo: 'Finalidade do Aplicativo',
    texto:
      'O aplicativo tem como finalidade apoiar o acompanhamento do plano de cuidados do usuário, permitindo o recebimento de notificações, registro de atividades, medicamentos e medições, bem como a visualização de dados provenientes de dispositivos wearable.',
  },
  {
    titulo: 'Login e Segurança',
    texto:
      'O acesso é restrito a usuários previamente cadastrados. O usuário é responsável por manter suas credenciais de acesso em sigilo, bem como por garantir a segurança do dispositivo utilizado.',
  },
  {
    titulo: 'Registro de Informações',
    texto:
      'Ao inserir dados manualmente (como pressão arterial e oximetria), o usuário declara que as informações são verídicas e atualizadas.',
  },
  {
    titulo: 'Privacidade e LGPD',
    texto:
      'O usuário consente expressamente com a coleta e o tratamento de seus dados pessoais, inclusive dados sensíveis de saúde, para fins de monitoramento e acompanhamento do plano de cuidados, nos termos da legislação vigente, especialmente a Lei nº 13.709/2018 (LGPD).',
  },
  {
    titulo: 'Aceite',
    texto:
      'Ao clicar em "Aceito", o usuário declara que leu, compreendeu e concorda integralmente com as presentes condições.',
  },
]

export function Consentimento({ onVoltar, onAceitar }: ConsentimentoProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <div className="flex h-12 shrink-0 items-center gap-2 px-4">
        <button
          type="button"
          onClick={onVoltar}
          aria-label="Voltar"
          className="text-[#31587F]"
        >
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-base font-bold text-neutral-900">Termos e política de dados</h1>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
        <p className="text-sm leading-relaxed text-neutral-700">
          Ao utilizar este Aplicativo de Monitoramento Remoto de Colaboradores (MRC), o usuário
          declara estar ciente e de acordo com as seguintes condições:
        </p>

        <div className="mt-4 flex flex-col gap-4">
          {SECOES.map((secao) => (
            <div key={secao.titulo}>
              <h2 className="text-sm font-bold text-[#31587F]">{secao.titulo}</h2>
              <p className="mt-1 text-sm leading-relaxed text-neutral-700">{secao.texto}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="shrink-0 border-t border-neutral-200 bg-white px-5 py-4">
        <button
          type="button"
          onClick={onAceitar}
          className="h-12 w-full rounded-xl bg-[#31587F] text-base font-semibold text-white transition-colors hover:bg-[#3C78A2]"
        >
          Aceitar e continuar
        </button>
      </div>
    </div>
  )
}