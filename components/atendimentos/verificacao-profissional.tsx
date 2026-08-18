'use client'

import { BadgeCheck, Loader2, ShieldCheck, UserCheck } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { MockQrCode } from '@/components/ui/mock-qrcode'
import { PROFISSIONAL_MOCK, setProfissionalVerificado } from '@/lib/profissional-store'

type Fase = 'qr' | 'verificando' | 'verificado' | 'paciente'

interface VerificacaoProfissionalProps {
  aberto: boolean
  nomePaciente: string
  onConfirmar: () => void
  onFechar: () => void
}

export function VerificacaoProfissional({
  aberto,
  nomePaciente,
  onConfirmar,
  onFechar,
}: VerificacaoProfissionalProps) {
  const [fase, setFase] = useState<Fase>('qr')

  useEffect(() => {
    if (!aberto) return
    setFase('qr')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto, onFechar])

  if (!aberto) return null

  const simularLeitura = () => {
    setFase('verificando')
    window.setTimeout(() => {
      setProfissionalVerificado()
      setFase('verificado')
    }, 1500)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1200] flex items-center justify-center p-4"
    >
      <div aria-hidden="true" onClick={onFechar} className="absolute inset-0 bg-black/40" />

      <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
        {fase === 'qr' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#EDF4FF]">
              <ShieldCheck className="size-6 text-[#01496A]" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">
              Verificação de identidade profissional
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Antes de abrir o Prontuário Digital, escaneie o QR Code com o app{' '}
              <strong>Saúde iD</strong> para confirmar que você é um profissional de saúde
              habilitado.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="relative rounded-2xl border border-neutral-200 p-3">
                <MockQrCode />
                <button
                  type="button"
                  onClick={simularLeitura}
                  aria-label="Simular leitura do QR Code"
                  className="absolute inset-0 cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-brand-green/10 px-4 py-3 text-sm text-brand-green">
              Use o app Saúde iD para autenticar sua identidade profissional.
            </div>
          </>
        )}

        {fase === 'verificando' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-green/10">
              <Loader2 className="size-6 animate-spin text-brand-green" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">Verificando identidade...</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Confirmando suas credenciais profissionais junto ao Saúde iD.
            </p>
          </>
        )}

        {fase === 'verificado' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-lime/20">
              <BadgeCheck className="size-6 text-brand-green" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">Identidade verificada</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Credencial profissional confirmada com sucesso.
            </p>

            <div className="mt-5 rounded-xl bg-neutral-100 p-4 text-left">
              <p className="text-sm font-semibold text-neutral-900">{PROFISSIONAL_MOCK.nome}</p>
              <p className="mt-1 text-sm text-neutral-600">{PROFISSIONAL_MOCK.especialidade}</p>
              <p className="mt-1 text-sm font-medium text-brand-green">
                {PROFISSIONAL_MOCK.documento}
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={onFechar}>
                Voltar
              </Button>
              <Button
                className="bg-brand-lime text-brand-lime-foreground hover:brightness-95"
                onClick={() => setFase('paciente')}
              >
                Continuar
              </Button>
            </div>
          </>
        )}

        {fase === 'paciente' && (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#EDF4FF]">
              <UserCheck className="size-6 text-[#01496A]" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-neutral-900">Autorização do paciente</h2>
            <p className="mt-2 text-sm text-neutral-600">
              A paciente <strong>{nomePaciente}</strong> deve autorizar o acesso ao seu
              prontuário para que o atendimento seja iniciado.
            </p>

            <div className="mt-5 rounded-xl bg-neutral-100 p-4 text-left">
              <p className="text-sm text-neutral-600">Credencial solicitando acesso</p>
              <p className="mt-1 text-sm font-semibold text-neutral-900">
                {PROFISSIONAL_MOCK.nome}
              </p>
              <p className="mt-1 text-sm text-neutral-600">
                {PROFISSIONAL_MOCK.especialidade} · {PROFISSIONAL_MOCK.documento}
              </p>
            </div>

            <div className="mt-4 rounded-xl bg-brand-green/10 px-4 py-3 text-sm text-brand-green">
              Simule o aceite da paciente no app Saúde iD.
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={onFechar}>
                Recusar
              </Button>
              <Button
                className="bg-brand-lime text-brand-lime-foreground hover:brightness-95"
                onClick={onConfirmar}
              >
                Aceitar
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
