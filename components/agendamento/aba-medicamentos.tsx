import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'
import { ModalAdicionarItem } from '@/components/agendamento/modal-adicionar-item'
import {
  adicionarMedicamento,
  removerMedicamento,
  useProntuario,
} from '@/lib/prontuario-store'

const CAMPOS = [
  { nome: 'nome', rotulo: 'Nome comercial' },
  { nome: 'apelido', rotulo: 'Apelido' },
  { nome: 'posologia', rotulo: 'Posologia' },
  { nome: 'recomendacao', rotulo: 'Recomendação' },
]

export function AbaMedicamentos({ editavel = false }: { editavel?: boolean }) {
  const { medicamentos } = useProntuario()
  const [modalAberto, setModalAberto] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SecaoTitulo
          titulo="Medicamentos e posologia"
          descricao="Quais medicamentos o paciente faz uso?"
        />
        <Button
          variant="secondary"
          size="sm"
          className="text-neutral-600"
          disabled={!editavel}
          onClick={() => setModalAberto(true)}
        >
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
          ...(editavel ? [{ cabecalho: '' }] : []),
        ]}
        linhas={medicamentos.map((medicamento) => [
          medicamento.nome,
          medicamento.apelido,
          medicamento.posologia,
          medicamento.recomendacao,
          ...(editavel
            ? [
                <button
                  key="remover"
                  type="button"
                  aria-label={`Remover ${medicamento.nome}`}
                  onClick={() => removerMedicamento(medicamento.id)}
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
        titulo="Adicionar medicamento"
        descricao="Preencha os dados do novo medicamento."
        campos={CAMPOS}
        onConfirmar={(valores) =>
          adicionarMedicamento({
            nome: valores.nome,
            apelido: valores.apelido,
            posologia: valores.posologia,
            recomendacao: valores.recomendacao,
          })
        }
        onFechar={() => setModalAberto(false)}
      />
    </div>
  )
}