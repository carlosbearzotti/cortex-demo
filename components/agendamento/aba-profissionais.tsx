import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'

const PROFISSIONAIS = [
  { nome: 'Dra. Ana Souza', telefone: '(11) 98888-0001', especialidade: 'Cardiologia' },
  { nome: 'Dr. Bruno Lima', telefone: '(11) 97777-0002', especialidade: 'Clínica Médica' },
]

export function AbaProfissionais() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SecaoTitulo
          titulo="Acompanhamento profissional"
          descricao="Você é acompanhado por algum profissional da saúde? (opcional)"
        />
        <Button variant="secondary" size="sm" className="text-neutral-600">
          <Plus className="size-4" />
          Adicionar profissional
        </Button>
      </div>
      <TabelaSimples
        colunas={[{ cabecalho: 'Nome' }, { cabecalho: 'Telefone' }, { cabecalho: 'Especialidade' }]}
        linhas={PROFISSIONAIS.map((profissional) => [
          profissional.nome,
          profissional.telefone,
          profissional.especialidade,
        ])}
      />
    </div>
  )
}