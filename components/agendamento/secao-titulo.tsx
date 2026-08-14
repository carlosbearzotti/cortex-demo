import type { LucideIcon } from 'lucide-react'

interface SecaoTituloProps {
  titulo?: string
  descricao?: string
  icone?: LucideIcon
}

export function SecaoTitulo({ titulo, descricao, icone: Icone }: SecaoTituloProps) {
  return (
    <div>
      {(Icone || titulo) && (
        <div className="flex items-center gap-2">
          {Icone && <Icone className="size-5 text-purple-500" />}
          {titulo && <h3 className="text-lg font-bold text-neutral-700">{titulo}</h3>}
        </div>
      )}
      {descricao && <p className="pl-8 text-sm text-neutral-700">{descricao}</p>}
    </div>
  )
}
