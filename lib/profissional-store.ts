export const PROFISSIONAL_MOCK = {
  nome: 'Dra. Ana Souza',
  especialidade: 'Psicóloga Clínica',
  documento: 'CRM-SP 123456',
}

let verificado = false
const ouvintes = new Set<() => void>()

function notificar() {
  ouvintes.forEach((fn) => fn())
}

export function isProfissionalVerificado() {
  return verificado
}

export function setProfissionalVerificado() {
  verificado = true
  notificar()
}

export function subscribe(listener: () => void) {
  ouvintes.add(listener)
  return () => {
    ouvintes.delete(listener)
  }
}
