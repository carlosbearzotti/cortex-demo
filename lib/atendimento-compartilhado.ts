'use client'

import { useEffect, useState, useCallback } from 'react'

export type StatusAtendimentoAtivo = 'AGUARDANDO' | 'EM_ANDAMENTO' | 'CONCLUIDO'

export interface AtendimentoAtivo {
  ticketId: string
  paciente: string
  tipo: string
  rotulo: string
  status: StatusAtendimentoAtivo
  atualizadoEm: number
}

export const CHAVE_ATENDIMENTO_ATIVO = 'atendimento_ativo_redesaude'
const CANAL_ATENDIMENTO = 'atendimento_redesaude'

let canal: BroadcastChannel | null = null

function getCanal(): BroadcastChannel {
  if (!canal && typeof window !== 'undefined') {
    canal = new BroadcastChannel(CANAL_ATENDIMENTO)
  }
  return canal!
}

export function gravarAtendimentoAtivo(atendimento: AtendimentoAtivo) {
  localStorage.setItem(CHAVE_ATENDIMENTO_ATIVO, JSON.stringify(atendimento))
  if (typeof window !== 'undefined') {
    try {
      getCanal().postMessage({ type: 'NOVO_ATENDIMENTO', atendimento })
    } catch {
      // noop
    }
  }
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

export function useAtendimentoAcao() {
  const atendimento = useAtendimentoAtivo()

  const abrirMeet = useCallback(() => {
    window.open('https://meet.google.com/new', '_blank', 'width=1024,height=768,noopener,noreferrer')
    if (atendimento?.status === 'AGUARDANDO') {
      gravarAtendimentoAtivo({ ...atendimento, status: 'EM_ANDAMENTO', atualizadoEm: Date.now() })
    }
  }, [atendimento])

  return { atendimento, abrirMeet }
}

export function useNotificacaoAtendimento(
  onNovaSolicitacao: (atendimento: AtendimentoAtivo) => void
) {
  const callbackRef = useCallback(onNovaSolicitacao, [onNovaSolicitacao])

  useEffect(() => {
    if (typeof window === 'undefined') return

    let canalLocal: BroadcastChannel
    try {
      canalLocal = getCanal()
    } catch {
      return
    }

    const handler = (event: MessageEvent) => {
      if (event.data?.type === 'NOVO_ATENDIMENTO' && event.data.atendimento) {
        callbackRef(event.data.atendimento)
      }
    }

    canalLocal.addEventListener('message', handler)
    return () => {
      canalLocal.removeEventListener('message', handler)
    }
  }, [callbackRef])
}