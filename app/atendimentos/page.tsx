import { PainelAtendimentos } from '@/components/atendimentos/painel-atendimentos'
import { AppShell } from '@/components/app-shell'

export default function AtendimentosPage() {
  return (
    <AppShell>
      <div className="flex items-center justify-between py-2">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Atendimentos</h1>
          <p className="text-sm text-neutral-700">
            Visualize os atendimentos disponíveis no painel e cadastre novos pacientes.
          </p>
        </div>
      </div>

      <section className="rounded-xl bg-white p-3 shadow-sm sm:rounded-2xl sm:p-6">
        <PainelAtendimentos />
      </section>
    </AppShell>
  )
}
