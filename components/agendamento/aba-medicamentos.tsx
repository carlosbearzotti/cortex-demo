import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'

const MEDICAMENTOS = [
  {
    nome: 'Losartana',
    apelido: 'Pressão',
    posologia: '50 mg comprimido, Diariamente, às 08:00, Início: 01/08/2026 até 31/12/2026',
    recomendacao: 'Após a refeição',
  },
  {
    nome: 'Metformina',
    apelido: 'Diabetes',
    posologia: '500 mg comprimido, Diariamente, às 07:00 e 19:00, Início: 15/07/2026',
    recomendacao: 'Durante a refeição',
  },
]

export function AbaMedicamentos() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SecaoTitulo
          titulo="Medicamentos e posologia"
          descricao="Quais medicamentos o paciente faz uso?"
        />
        <Button variant="secondary" size="sm" className="text-neutral-600">
          <Plus className="size-4" />
          Adicionar medicamento
        </Button>
      </div>
      <TabelaSimples
        colunas={[
          { cabecalho: 'Nome comercial' },
          { cabecalho: 'Apelido' },
          { cabecalho: 'Posologia' },
          { cabecalho: 'Recomendação' },
        ]}
        linhas={MEDICAMENTOS.map((medicamento) => [
          medicamento.nome,
          medicamento.apelido,
          medicamento.posologia,
          medicamento.recomendacao,
        ])}
      />
    </div>
  )
}