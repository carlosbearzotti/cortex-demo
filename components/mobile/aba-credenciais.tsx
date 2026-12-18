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
  PhoneCall,
  QrCode,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'

import {
  listarCredenciaisPaciente,
  type CredencialCarteira,
  type TipoCredencialCarteira,
} from '@/lib/carteira'
import { papelRotulo, type Solicitacao } from '@/lib/solicitacao'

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

export function AbaCredenciais({
  solicitacao,
  fluxoCompartilhamento = false,
  leituraFalhou = false,
  onLimparAviso,
  onLerQr,
  onVisualizarPedido,
  onAbrirCredencial,
}: {
  solicitacao: Solicitacao | null
  fluxoCompartilhamento?: boolean
  leituraFalhou?: boolean
  onLimparAviso?: () => void
  onLerQr: () => void
  onVisualizarPedido: () => void
  onAbrirCredencial: (credencial: CredencialCarteira) => void
}) {
  const credenciais = listarCredenciaisPaciente()

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-neutral-100">
      <div className="bg-[#542CC8] px-4 pb-5 pt-3 text-white">
        <p className="text-sm font-semibold text-white/80">Rede Saúde ID</p>
        <p className="mt-0.5 text-lg font-bold">Credenciais e autorizações</p>
      </div>

      <div className="flex flex-col gap-3 px-4 py-4">
        {leituraFalhou && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-sm font-semibold text-red-700">Nenhum pedido encontrado</p>
            <p className="mt-0.5 text-xs text-red-600">
              O QR Code lido não contém uma solicitação de prova válida. Tente novamente.
            </p>
            {onLimparAviso && (
              <button
                type="button"
                onClick={onLimparAviso}
                className="mt-2 text-xs font-semibold text-red-700 underline"
              >
                Entendi
              </button>
            )}
          </div>
        )}

        {solicitacao && (
          <div className="rounded-2xl border border-[#E2D5F7] bg-[#F7F2FE] p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#542CC8]/10">
                <ShieldCheck className="size-6 text-[#542CC8]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-neutral-900">
                  {fluxoCompartilhamento
                    ? 'Compartilhamento de dados solicitado'
                    : 'Novo pedido de prova'}
                </p>
                <p className="mt-0.5 text-sm text-neutral-600">
                  {fluxoCompartilhamento
                    ? `${solicitacao.profissional.nome} solicitou autorização para acessar seus dados.`
                    : `${solicitacao.profissional.nome} (${papelRotulo(
                        solicitacao.profissional.papel,
                      )}) solicitou acesso ao seu prontuário.`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onVisualizarPedido}
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#542CC8] text-sm font-semibold text-white transition-colors hover:bg-[#6B3FDC]"
            >
              {fluxoCompartilhamento ? 'Autorizar dados' : 'Visualizar pedido'}
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}

        {!solicitacao && (
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F7F2FE]">
                <QrCode className="size-6 text-[#542CC8]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-neutral-900">Aguardando solicitação</p>
                <p className="mt-0.5 text-sm text-neutral-600">
                  Quando um médico ou psicólogo solicitar acesso, você receberá um pedido aqui.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLerQr}
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#542CC8] px-5 text-sm font-semibold text-[#542CC8] transition-colors hover:bg-[#F7F2FE]"
            >
              <QrCode className="size-4" />
              Ler QR Code
            </button>
          </div>
        )}

        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-neutral-900">Minhas credenciais</p>
              <p className="mt-0.5 text-xs text-neutral-500">
                Dados e documentos autorizáveis do paciente.
              </p>
            </div>
            <span className="rounded-full bg-[#F7F2FE] px-2.5 py-1 text-xs font-bold text-[#542CC8]">
              {credenciais.length}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {credenciais.map((credencial) => {
              const Icone = getIconeCredencial(credencial.tipo)
              return (
                <button
                  key={credencial.id}
                  type="button"
                  onClick={() => onAbrirCredencial(credencial)}
                  className="flex w-full items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50 p-3 text-left transition-colors hover:bg-neutral-100"
                >
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full ${getCorCredencial(
                      credencial.tipo,
                    )}`}
                  >
                    <Icone className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-neutral-900">
                      {credencial.titulo}
                    </p>
                    <p className="truncate text-xs text-neutral-500">{credencial.subtitulo}</p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-neutral-400" />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
