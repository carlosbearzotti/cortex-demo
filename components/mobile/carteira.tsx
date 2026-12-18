'use client'

import {
  ChevronRight,
  ClipboardCheck,
  Droplet,
  FileHeart,
  FileText,
  Fingerprint,
  HeartHandshake,
  IdCard,
  LogOut,
  PhoneCall,
  ScanLine,
  Stethoscope,
} from 'lucide-react'

import {
  listarCredenciaisPaciente,
  type CredencialCarteira,
  type TipoCredencialCarteira,
} from '@/lib/carteira'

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
  if (tipo === 'maioridade') return 'bg-[#F7F2FE] text-[#542CC8]'
  if (tipo === 'receita') return 'bg-[#FFF7E6] text-[#803301]'
  if (tipo === 'convenio') return 'bg-[#E8F5E9] text-[#1D6F00]'
  if (tipo === 'sus') return 'bg-[#E3F5FA] text-[#31587F]'
  if (tipo === 'resumo-clinico') return 'bg-[#FFF0F3] text-[#A4123F]'
  if (tipo === 'laudo-psicologico') return 'bg-[#EEF2FF] text-[#4338CA]'
  if (tipo === 'tipo-sanguineo') return 'bg-[#FFE8E8] text-[#B42318]'
  if (tipo === 'emergencia') return 'bg-[#FEF3C7] text-[#92400E]'
  return 'bg-[#E3F5FA] text-[#31587F]'
}

interface CarteiraProps {
  onAbrir: (credencial: CredencialCarteira) => void
  onLerCredencial: () => void
  onSair: () => void
}

export function Carteira({ onAbrir, onLerCredencial, onSair }: CarteiraProps) {
  const credenciais = listarCredenciaisPaciente()

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-neutral-100">
      <div className="bg-[#542CC8] px-4 pb-5 pt-3 text-white">
        <p className="text-sm font-semibold text-white/80">Rede Saúde ID</p>
        <p className="mt-0.5 text-lg font-bold">Minhas credenciais</p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-3">
          {credenciais.map((credencial) => {
            const Icone = getIconeCredencial(credencial.tipo)
            return (
              <button
                key={credencial.id}
                type="button"
                onClick={() => onAbrir(credencial)}
                className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-left transition-colors hover:bg-neutral-50"
              >
                <div
                  className={`flex size-12 shrink-0 items-center justify-center rounded-full ${getCorCredencial(
                    credencial.tipo,
                  )}`}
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
