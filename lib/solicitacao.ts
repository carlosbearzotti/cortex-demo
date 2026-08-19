import { PROFISSIONAIS } from '@/lib/profissional-store'
import type { ProfissionalInfo } from '@/lib/profissional-store'

export interface Solicitacao {
  profissional: ProfissionalInfo
  paciente: string
}

export function parseSolicitacao(conteudo: string): Solicitacao | null {
  const ehUrl = conteudo.startsWith('http://') || conteudo.startsWith('https://')
  const params = new URLSearchParams(
    ehUrl ? new URL(conteudo).search : conteudo.replace(/^\?/, ''),
  )
  const papel = params.get('papel')
  if (papel !== 'medico' && papel !== 'psicologo') return null
  const base = PROFISSIONAIS[papel]
  return {
    profissional: {
      papel,
      nome: params.get('profissional') || base.nome,
      especialidade: params.get('especialidade') || base.especialidade,
      documento: params.get('documento') || base.documento,
    },
    paciente: params.get('paciente') || '',
  }
}

export function lerSolicitacao(): Solicitacao | null {
  return parseSolicitacao(window.location.search)
}

export function papelRotulo(papel: string) {
  return papel === 'medico' ? 'Médico' : 'Psicólogo'
}