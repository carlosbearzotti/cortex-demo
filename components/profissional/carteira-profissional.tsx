'use client'

import {
  ArrowLeft,
  BadgeCheck,
  ChevronRight,
  FileText,
  Fingerprint,
  LogOut,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { useState } from 'react'

import { listarCredenciaisProfissional, type CredencialCarteira } from '@/lib/carteira'

interface CarteiraProfissionalProps {
  onSair: () => void
}

export function CarteiraProfissional({ onSair }: CarteiraProfissionalProps) {
  const credenciais = listarCredenciaisProfissional()
  const [selecionada, setSelecionada] = useState<CredencialCarteira | null>(null)

  if (selecionada) {
    const Icone = selecionada.tipo === 'maioridade' ? Fingerprint : selecionada.tipo === 'receita' ? FileText : Stethoscope
    return (
      <div className="w-full max-w-lg rounded-2xl bg-white p-5 text-neutral-900 shadow-2xl sm:p-8">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelecionada(null)}
            aria-label="Voltar"
            className="text-neutral-600 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="size-5" />
          </button>
          <p className="text-base font-bold">Credencial</p>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-neutral-200">
          <div
            className={`flex flex-col gap-2 px-6 py-7 text-white ${
              selecionada.tipo === 'maioridade' ? 'bg-[#542CC8]' : selecionada.tipo === 'receita' ? 'bg-[#803301]' : 'bg-[#31587F]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex size-12 items-center justify-center rounded-full bg-white/15">
                <Icone className="size-6" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                <BadgeCheck className="size-3.5" />
                {selecionada.validade}
              </span>
            </div>

            <p className="mt-3 text-lg font-bold">{selecionada.titulo}</p>
            <p className="text-sm text-white/80">{selecionada.emissor}</p>
          </div>

          <div className="flex flex-col gap-1 px-6 py-5">
            {selecionada.dados.map((dado) => (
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

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-neutral-50 p-4">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#31587F]" />
          <p className="text-xs leading-relaxed text-neutral-600">
            Esta credencial é uma simulação (mock) para fins de demonstração do fluxo de prova de
            atributos.
          </p>
        </div>
      </div>
    )
  }

  return (
      <div className="w-full max-w-lg rounded-2xl bg-white p-5 text-neutral-900 shadow-2xl sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#542CC8]">Rede Saúde ID</p>
          <p className="mt-0.5 text-xl font-bold">Minhas credenciais</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F2FE] px-3 py-1.5 text-xs font-semibold text-[#542CC8]">
          <Fingerprint className="size-4" />
          Profissional
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {credenciais.map((credencial) => {
          const Icone = credencial.tipo === 'maioridade' ? Fingerprint : credencial.tipo === 'receita' ? FileText : Stethoscope
          return (
            <button
              key={credencial.id}
              type="button"
              onClick={() => setSelecionada(credencial)}
              className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 p-4 text-left transition-colors hover:bg-neutral-50"
            >
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-full ${
                  credencial.tipo === 'maioridade'
                    ? 'bg-[#F7F2FE] text-[#542CC8]'
                    : credencial.tipo === 'receita'
                      ? 'bg-[#FFF7E6] text-[#803301]'
                      : 'bg-[#E3F5FA] text-[#31587F]'
                }`}
              >
                <Icone className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-neutral-900">{credencial.titulo}</p>
                <p className="truncate text-xs text-neutral-500">{credencial.subtitulo}</p>
                <p className="mt-1 text-[11px] font-semibold text-[#1D6F00]">
                  {credencial.validade}
                </p>
              </div>
              <ChevronRight className="size-5 shrink-0 text-neutral-400" />
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={onSair}
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
      >
        <LogOut className="size-4" />
        Sair
      </button>
    </div>
  )
}
