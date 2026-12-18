import type { CredencialPayload } from './credencial'

/**
 * Sessões de credencial (QR Code) guardadas em cache local, na memória do servidor.
 * Cada sessão expira após 10 minutos. Por ser uma demonstração, não há banco externo:
 * reiniciar o servidor limpa as sessões.
 */
const SESSION_TTL_MS = 10 * 60 * 1000

type Sessao = { payload: CredencialPayload; expiraEm: number }

const globalForCredenciais = globalThis as typeof globalThis & {
  __credenciaisSessoes?: Map<string, Sessao>
}

const credenciaisSessoes = globalForCredenciais.__credenciaisSessoes ?? new Map<string, Sessao>()

globalForCredenciais.__credenciaisSessoes = credenciaisSessoes

export async function buscarCredencialSessao(id: string) {
  const sessao = credenciaisSessoes.get(id)
  if (!sessao) return null
  if (sessao.expiraEm < Date.now()) {
    credenciaisSessoes.delete(id)
    return null
  }
  return sessao.payload
}

export async function salvarCredencialSessao(id: string, payload: CredencialPayload) {
  credenciaisSessoes.set(id, { payload, expiraEm: Date.now() + SESSION_TTL_MS })
}
