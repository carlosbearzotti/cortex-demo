import type { CredencialPayload, Papel } from './credencial'

export interface ProfissionalInfo {
  nome: string
  especialidade: string
  documento: string
  papel: Papel
}

export const PROFISSIONAIS: Record<Papel, ProfissionalInfo> = {
  medico: {
    nome: 'Dr. Carlos Almeida',
    especialidade: 'Clínico Geral',
    documento: 'CRM-SP 654321',
    papel: 'medico',
  },
  psicologo: {
    nome: 'Dra. Ana Souza',
    especialidade: 'Psicóloga Clínica',
    documento: 'CRP-06 12345',
    papel: 'psicologo',
  },
}

export const MEDICO_MOCK = PROFISSIONAIS.medico
export const PSICOLOGO_MOCK = PROFISSIONAIS.psicologo

let papelAtivo: Papel = 'medico'
let verificado = false
let credencialRecebida: CredencialPayload | null = null
const ouvintes = new Set<() => void>()

function notificar() {
  ouvintes.forEach((fn) => fn())
}

export function getPapelAtivo() {
  return papelAtivo
}

export function setPapelAtivo(papel: Papel) {
  if (papelAtivo === papel) return
  papelAtivo = papel
  verificado = false
  credencialRecebida = null
  notificar()
}

export function getProfissionalAtual(): ProfissionalInfo {
  return PROFISSIONAIS[papelAtivo]
}

export function isProfissionalVerificado() {
  return verificado
}

export function setProfissionalVerificado() {
  verificado = true
  notificar()
}

export function setCredencial(payload: CredencialPayload) {
  credencialRecebida = payload
  notificar()
}

export function getCredencial() {
  return credencialRecebida
}

export function resetarVerificacao() {
  verificado = false
  credencialRecebida = null
  notificar()
}

export function subscribe(listener: () => void) {
  ouvintes.add(listener)
  return () => {
    ouvintes.delete(listener)
  }
}