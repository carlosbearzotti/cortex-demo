import { CalendarDays, HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react'

export type AbaMobile = 'agenda' | 'pulseira' | 'atendimento' | 'credenciais'

const ABAS: { id: AbaMobile; rotulo: string; icone: typeof CalendarDays }[] = [
  { id: 'agenda', rotulo: 'Agenda', icone: CalendarDays },
  { id: 'pulseira', rotulo: 'Pulseira', icone: HeartPulse },
  { id: 'atendimento', rotulo: 'Atendimento', icone: Stethoscope },
  { id: 'credenciais', rotulo: 'Credenciais', icone: ShieldCheck },
]

export function NavegacaoAbas({
  ativa,
  onChange,
}: {
  ativa: AbaMobile
  onChange: (aba: AbaMobile) => void
}) {
  return (
    <nav className="flex min-h-16 shrink-0 items-stretch border-t border-neutral-200 bg-white pb-[env(safe-area-inset-bottom)]">
      {ABAS.map(({ id, rotulo, icone: Icone }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-current={ativa === id}
          className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium transition-colors min-[360px]:text-[11px] ${
            ativa === id ? 'text-[#31587F]' : 'text-neutral-500'
          }`}
        >
          <Icone className="size-5" />
          <span className="max-w-full truncate">{rotulo}</span>
        </button>
      ))}
    </nav>
  )
}
