import { Search, Plus } from 'lucide-react'
import { Header } from '@/components/dashboard/header'
import { Sidebar } from '@/components/dashboard/sidebar'
import { BoardColumn } from '@/components/dashboard/board-column'
import type { Attendance } from '@/components/dashboard/attendance-card'
import { Button } from '@/components/ui/button'

const naoIniciado: Attendance[] = [
  {
    id: '1',
    tag: 'Agendamento',
    tagVariant: 'green',
    patient: 'Nome do Paciente',
    datetime: '00/00/0000, 00:00',
  },
  {
    id: '2',
    tag: 'Medição incomum',
    tagVariant: 'purple',
    patient: 'Nome do Paciente',
    datetime: '00/00/0000, 00:00',
  },
]

const emAtendimento: Attendance[] = [
  {
    id: '3',
    tag: 'Boas-vindas',
    tagVariant: 'blue',
    patient: 'Nome do Paciente',
    datetime: '00/00/0000, 00:00',
  },
]

const concluido: Attendance[] = [
  {
    id: '4',
    tag: 'Ausência de reporte',
    tagVariant: 'orange',
    patient: 'Nome do Paciente',
    datetime: '00/00/0000, 00:00',
  },
]

export default function HomePage() {
  return (
    <div className="flex h-screen flex-col bg-muted/40">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-auto p-6">
          <div className="w-full rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-foreground">Atendimentos</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Visualize os atendimentos disponíveis no painel e cadastre novos
              pacientes.
            </p>

            <div className="mt-6 flex flex-col gap-3 rounded-xl bg-muted/60 p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-brand-green"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  placeholder="Pesquisar atendimento por paciente"
                  aria-label="Pesquisar atendimento por paciente"
                  className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"
                />
              </div>

              <Button className="h-11 gap-2 rounded-lg bg-brand-lime px-5 font-semibold text-brand-lime-foreground hover:bg-brand-lime/90">
                <Plus className="size-4" aria-hidden="true" />
                Novo paciente
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <BoardColumn title="Não iniciado" attendances={naoIniciado} />
              <BoardColumn title="Em atendimento" attendances={emAtendimento} />
              <BoardColumn title="Concluído" attendances={concluido} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}