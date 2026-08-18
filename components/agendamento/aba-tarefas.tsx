import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'
import { ModalAdicionarItem } from '@/components/agendamento/modal-adicionar-item'
import { adicionarTarefa, removerTarefa, useProntuario } from '@/lib/prontuario-store'

const CAMPOS = [
  { nome: 'tipo', rotulo: 'Tipo da tarefa' },
  { nome: 'frequencia', rotulo: 'Frequência' },
  { nome: 'horarios', rotulo: 'Horário' },
]

export function AbaTarefas({ editavel = false }: { editavel?: boolean }) {
  const { tarefas } = useProntuario()
  const [modalAberto, setModalAberto] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SecaoTitulo
          titulo="Tarefas não farmacológicas"
          descricao="Quais as tarefas não farmacológicas o paciente realiza no dia-a-dia?"
        />
        <Button
          variant="secondary"
          size="sm"
          className="text-neutral-600"
          disabled={!editavel}
          onClick={() => setModalAberto(true)}
        >
          <Plus className="size-4" />
          Adicionar tarefa
        </Button>
      </div>
      <TabelaSimples
        colunas={[
          { cabecalho: 'Tipo da tarefa' },
          { cabecalho: 'Frequência' },
          { cabecalho: 'Horário' },
          ...(editavel ? [{ cabecalho: '' }] : []),
        ]}
        linhas={tarefas.map((tarefa) => [
          tarefa.tipo,
          tarefa.frequencia,
          tarefa.horarios,
          ...(editavel
            ? [
                <button
                  key="remover"
                  type="button"
                  aria-label={`Remover ${tarefa.tipo}`}
                  onClick={() => removerTarefa(tarefa.id)}
                  className="flex size-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="size-4" />
                </button>,
              ]
            : []),
        ])}
      />
      <ModalAdicionarItem
        aberto={modalAberto}
        titulo="Adicionar tarefa"
        descricao="Preencha os dados da nova tarefa."
        campos={CAMPOS}
        onConfirmar={(valores) =>
          adicionarTarefa({
            tipo: valores.tipo,
            frequencia: valores.frequencia,
            horarios: valores.horarios,
          })
        }
        onFechar={() => setModalAberto(false)}
      />
    </div>
  )
}