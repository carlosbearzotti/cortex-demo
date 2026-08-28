'use client'

import {
  ArrowLeft,
  BadgeCheck,
  ClipboardCheck,
  Droplet,
  FileHeart,
  FileText,
  Fingerprint,
  HeartHandshake,
  IdCard,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'

import type { CredencialCarteira, TipoCredencialCarteira } from '@/lib/carteira'

function getIconeCredencial(tipo: TipoCredencialCarteira) {
  if (tipo === 'maioridade') return Fingerprint
  if (tipo === 'receita') return FileText
  if (tipo === 'convenio') return HeartHandshake
  if (tipo === 'sus') return IdCard
  if (tipo === 'resumo-clinico') return FileHeart
  if (tipo === 'laudo-psicologico') return ClipboardCheck
  if (tipo === 'tipo-sanguineo') return Droplet
  if (tipo === 'emergencia') return PhoneCall
  return Stethoscope
}

function getCorCredencial(tipo: TipoCredencialCarteira) {
  if (tipo === 'maioridade') return 'bg-[#542CC8]'
  if (tipo === 'receita') return 'bg-[#803301]'
  if (tipo === 'convenio') return 'bg-[#1D6F00]'
  if (tipo === 'sus') return 'bg-[#31587F]'
  if (tipo === 'resumo-clinico') return 'bg-[#A4123F]'
  if (tipo === 'laudo-psicologico') return 'bg-[#4338CA]'
  if (tipo === 'tipo-sanguineo') return 'bg-[#B42318]'
  if (tipo === 'emergencia') return 'bg-[#92400E]'
  return 'bg-[#31587F]'
}

interface DetalheCredencialProps {
  credencial: CredencialCarteira
  onVoltar: () => void
}

export function DetalheCredencial({ credencial, onVoltar }: DetalheCredencialProps) {
  const Icone = getIconeCredencial(credencial.tipo)

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-neutral-100">
      <div className="flex h-12 shrink-0 items-center gap-2 px-4">
        <button
          type="button"
          onClick={onVoltar}
          aria-label="Voltar"
          className="text-neutral-600"
        >
          <ArrowLeft className="size-5" />
        </button>
        <p className="text-base font-bold text-neutral-900">Credencial</p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6">
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div
            className={`flex flex-col gap-2 px-5 py-6 text-white ${getCorCredencial(
              credencial.tipo,
            )}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex size-12 items-center justify-center rounded-full bg-white/15">
                <Icone className="size-6" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                <BadgeCheck className="size-3.5" />
                {credencial.validade}
              </span>
            </div>

            <p className="mt-3 text-lg font-bold">{credencial.titulo}</p>
            <p className="text-sm text-white/80">{credencial.emissor}</p>
          </div>

          <div className="flex flex-col gap-1 px-5 py-5">
            {credencial.dados.map((dado) => (
              <div
                key={dado.rotulo}
                className="flex items-center justify-between gap-4 border-b border-neutral-100 py-2.5 last:border-b-0"
              >
                <span className="text-sm text-neutral-500">{dado.rotulo}</span>
                <span className="text-right text-sm font-semibold text-neutral-900">
                  {dado.valor}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-4">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#31587F]" />
          <p className="text-xs leading-relaxed text-neutral-600">
            Esta credencial é uma simulação (mock) para fins de demonstração do fluxo de prova de
            atributos.
          </p>
        </div>
      </div>
    </div>
  )
}
