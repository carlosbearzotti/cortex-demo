'use client'

import { ChevronRight, Fingerprint, LogOut, ScanLine, Stethoscope } from 'lucide-react'

import {
  listarCredenciaisCarteira,
  type CredencialCarteira,
} from '@/lib/carteira'

interface CarteiraProps {
  onAbrir: (credencial: CredencialCarteira) => void
  onLerCredencial: () => void
  onSair: () => void
}

export function Carteira({ onAbrir, onLerCredencial, onSair }: CarteiraProps) {
  const credenciais = listarCredenciaisCarteira()

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-neutral-100">
      <div className="bg-[#542CC8] px-4 pb-5 pt-3 text-white">
        <p className="text-sm font-semibold text-white/80">Saúde iD</p>
        <p className="mt-0.5 text-lg font-bold">Minhas credenciais</p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-3">
          {credenciais.map((credencial) => {
            const Icone = credencial.tipo === 'maioridade' ? Fingerprint : Stethoscope
            return (
              <button
                key={credencial.id}
                type="button"
                onClick={() => onAbrir(credencial)}
                className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-left transition-colors hover:bg-neutral-50"
              >
                <div
                  className={`flex size-12 shrink-0 items-center justify-center rounded-full ${
                    credencial.tipo === 'maioridade'
                      ? 'bg-[#F7F2FE] text-[#542CC8]'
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
      </div>

      <div className="shrink-0 border-t border-neutral-200 bg-white px-4 py-4">
        <button
          type="button"
          onClick={onLerCredencial}
          className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-[#542CC8] text-white shadow-lg transition-colors hover:bg-[#6B3FDC]"
          aria-label="Ler credencial"
        >
          <ScanLine className="size-6" />
        </button>

        <button
          type="button"
          onClick={onSair}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
        >
          <LogOut className="size-4" />
          Sair
        </button>
      </div>
    </div>
  )
}