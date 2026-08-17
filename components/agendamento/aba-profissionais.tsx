import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { SecaoTitulo } from '@/components/agendamento/secao-titulo'
import { TabelaSimples } from '@/components/agendamento/tabela-simples'
import { ModalAdicionarItem } from '@/components/agendamento/modal-adicionar-item'
import {
  adicionarProfissional,
  removerProfissional,
  useProntuario,
} from '@/lib/prontuario-store'

const CAMPOS = [
  { nome: 'nome', rotulo: 'Nome' },
  { nome: 'telefone', rotulo: 'Telefone' },
  { nome: 'especialidade', rotulo: 'Especialidade' },
]

export function AbaProfissionais({ editavel = false }: { editavel?: boolean }) {
  const { profissionais } = useProntuario()
  const [modalAberto, setModalAberto] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SecaoTitulo
          titulo="Acompanhamento profissional"
          descricao="Você é acompanhado por algum profissional da saúde? (opcional)"
        />
        <Button
          variant="secondary"
          size="sm"
          className="text-neutral-600"
          disabled={!editavel}
          onClick={() => setModalAberto(true)}
        >
          <Plus className="size-4" />
          Adicionar profissional
        </Button>
      </div>
      <TabelaSimples
        colunas={[
          { cabecalho: 'Nome' },
          { cabecalho: 'Telefone' },
          { cabecalho: 'Especialidade' },
          ...(editavel ? [{ cabecalho: '' }] : []),
        ]}
        linhas={profissionais.map((profissional) => [
          profissional.nome,
          profissional.telefone,
          profissional.especialidade,
          ...(editavel
            ? [
                <button
                  key="remover"
                  type="button"
                  aria-label={`Remover ${profissional.nome}`}
                  onClick={() => removerProfissional(profissional.id)}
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
        titulo="Adicionar profissional"
        descricao="Preencha os dados do novo profissional."
        campos={CAMPOS}
        onConfirmar={(valores) =>
          adicionarProfissional({
            nome: valores.nome,
            telefone: valores.telefone,
            especialidade: valores.especialidade,
          })
        }
        onFechar={() => setModalAberto(false)}
      />
    </div>
  )
}