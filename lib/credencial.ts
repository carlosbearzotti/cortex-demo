export type Papel = 'medico' | 'psicologo'

export interface CredencialPayload {
  autorizado: boolean
  profissional: {
    nome: string
    especialidade: string
    documento: string
    papel: Papel
  }
  paciente: string
  enviadoEm: number
}

export const CHAVE_CREDENCIAL = 'credencial_redesaude'

export function enviarCredencial(payload: CredencialPayload) {
  localStorage.setItem(CHAVE_CREDENCIAL, JSON.stringify(payload))
}

export function lerCredencial(): CredencialPayload | null {
  const bruto = localStorage.getItem(CHAVE_CREDENCIAL)
  if (!bruto) return null
  try {
    return JSON.parse(bruto) as CredencialPayload
  } catch {
    return null
  }
}

export function limparCredencial() {
  localStorage.removeItem(CHAVE_CREDENCIAL)
}