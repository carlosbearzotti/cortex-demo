import { FileText } from 'lucide-react'

export function CabecalhoProntuario() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-lg bg-[#e4f2d0] text-[#4a7a1f]">
        <FileText className="size-5" />
      </span>
      <div className="min-w-0">
        <h1 className="truncate text-xl font-bold text-neutral-900">Prontuário Digital</h1>
        <p className="text-sm text-neutral-600">
          Informações e plano de cuidado da paciente
        </p>
      </div>
    </div>
  )
}
