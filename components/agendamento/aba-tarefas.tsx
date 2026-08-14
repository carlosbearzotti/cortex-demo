import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'

const TAREFAS = [
  { tipo: 'Caminhada', frequencia: 'Diariamente', horarios: '07:00' },
  {
    tipo: 'Beber água',
    frequencia: 'Diariamente',
    horarios: '09:00, 12:00, 15:00, 18:00',
  },
]

export function AbaTarefas() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SecaoTitulo
          titulo="Tarefas não farmacológicas"
          descricao="Quais as tarefas não farmacológicas o paciente realiza no dia-a-dia?"
        />
        <Button variant="secondary" size="sm" className="text-neutral-600">
          <Plus className="size-4" />
          Adicionar tarefa
        </Button>
      </div>
      <TabelaSimples
        colunas={[{ cabecalho: 'Tipo da tarefa' }, { cabecalho: 'Frequência' }, { cabecalho: 'Horário' }]}
        linhas={TAREFAS.map((tarefa) => [tarefa.tipo, tarefa.frequencia, tarefa.horarios])}
      />
    </div>
  )
}