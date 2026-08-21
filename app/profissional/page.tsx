'use client'

import { useState } from 'react'

import { CarteiraProfissional } from '@/components/profissional/carteira-profissional'
import { LoginProfissional } from '@/components/profissional/login-profissional'

export default function ProfissionalPage() {
  const [logado, setLogado] = useState(false)

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4">
      <img
        src="/background-alongamento.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
      />

      <div className="relative z-10 flex w-full flex-1 items-center justify-center">
        {logado ? (
          <CarteiraProfissional onSair={() => setLogado(false)} />
        ) : (
          <LoginProfissional onEntrar={() => setLogado(true)} onVoltar={() => null} />
        )}
      </div>
    </main>
  )
}