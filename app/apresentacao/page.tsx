'use client'

import { QrApresentacao } from '@/components/apresentacao/qr-apresentacao'

export default function ApresentacaoPage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-y-auto p-4 sm:p-8">
      <img
        src="/background-alongamento.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 py-8">
        <img src="/cortex-logo.svg" alt="Cortex" className="h-10 w-auto sm:h-12" />

        <QrApresentacao />

        <div className="mt-4 text-center">
          <p className="text-xs text-neutral-400">
            Cortex · Saúde Mental em foco · Demonstração
          </p>
        </div>
      </div>
    </main>
  )
}
