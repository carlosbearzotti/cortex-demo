import { ArrowRight, ClipboardList, Users } from 'lucide-react'

export function Sidebar() {
  return (
    <aside className="flex w-16 shrink-0 flex-col items-center border-r border-border bg-card py-6">
      <nav className="flex flex-col items-center gap-3">
        <button
          type="button"
          aria-label="Atendimentos"
          aria-current="page"
          className="flex size-10 items-center justify-center rounded-lg bg-[#e4f2d0] text-[#4a7a1f]"
        >
          <ClipboardList className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Pacientes"
          className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
        >
          <Users className="size-5" aria-hidden="true" />
        </button>
      </nav>

      <button
        type="button"
        aria-label="Expandir menu"
        className="mt-auto flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
      >
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
    </aside>
  )
}
