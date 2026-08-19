'use client'

import { useEffect, useState } from 'react'

export type StatusAtendimentoAtivo = 'AGUARDANDO' | 'EM_ANDAMENTO' | 'CONCLUIDO'

export interface AtendimentoAtivo {
  ticketId: string
  paciente: string
  tipo: string
  rotulo: string
  status: StatusAtendimentoAtivo
  atualizadoEm: number
}

export const CHAVE_ATENDIMENTO_ATIVO = 'atendimento_ativo_5gsaude'

export function gravarAtendimentoAtivo(atendimento: AtendimentoAtivo) {
  localStorage.setItem(CHAVE_ATENDIMENTO_ATIVO, JSON.stringify(atendimento))
}

export function lerAtendimentoAtivo(): AtendimentoAtivo | null {
  const bruto = localStorage.getItem(CHAVE_ATENDIMENTO_ATIVO)
  if (!bruto) return null
  try {
    return JSON.parse(bruto) as AtendimentoAtivo
  } catch {
    return null
  }
}

export function limparAtendimentoAtivo() {
  localStorage.removeItem(CHAVE_ATENDIMENTO_ATIVO)
}

export function useAtendimentoAtivo() {
  const [dado, setDado] = useState<AtendimentoAtivo | null>(lerAtendimentoAtivo)

  useEffect(() => {
    const aoReceber = (e: StorageEvent) => {
      if (e.key !== CHAVE_ATENDIMENTO_ATIVO) return
      if (e.newValue == null) {
        setDado(null)
        return
      }
      try {
        setDado(JSON.parse(e.newValue) as AtendimentoAtivo)
      } catch {
        // noop
      }
    }
    window.addEventListener('storage', aoReceber)
    return () => window.removeEventListener('storage', aoReceber)
  }, [])

  return dado
}