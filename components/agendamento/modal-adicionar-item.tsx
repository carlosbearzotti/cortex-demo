'use client'

import { useEffect, useState } from 'react'

import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Input } from '@/components/ui/input'

export interface CampoFormulario {
  nome: string
  rotulo: string
}

interface ModalAdicionarItemProps {
  aberto: boolean
  titulo: string
  descricao: string
  campos: CampoFormulario[]
  onConfirmar: (valores: Record<string, string>) => void
  onFechar: () => void
}

export function ModalAdicionarItem({
  aberto,
  titulo,
  descricao,
  campos,
  onConfirmar,
  onFechar,
}: ModalAdicionarItemProps) {
  const [valores, setValores] = useState<Record<string, string>>({})

  useEffect(() => {
    if (aberto) {
      setValores(Object.fromEntries(campos.map((campo) => [campo.nome, ''])))
    }
  }, [aberto, campos])

  const preenchido = campos.every((campo) => (valores[campo.nome] ?? '').trim() !== '')

  return (
    <ConfirmDialog
      aberto={aberto}
      titulo={titulo}
      descricao={descricao}
      confirmarTexto="Adicionar"
      cancelarTexto="Cancelar"
      confirmarDesabilitado={!preenchido}
      onConfirmar={() => {
        onConfirmar(valores)
        onFechar()
      }}
      onFechar={onFechar}
    >
      <div className="mt-4 flex flex-col gap-4">
        {campos.map((campo) => (
          <label key={campo.nome} className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-neutral-900">{campo.rotulo}</span>
            <Input
              value={valores[campo.nome] ?? ''}
              onChange={(e) =>
                setValores((v) => ({ ...v, [campo.nome]: e.target.value }))
              }
            />
          </label>
        ))}
      </div>
    </ConfirmDialog>
  )
}