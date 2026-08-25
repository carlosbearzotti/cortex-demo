import { Mail, MapPin, Pencil, Phone } from 'lucide-react'

export interface CondicaoSaude {
  label: string
}

export interface InformacoesPacienteProps {
  nome: string
  idade: number
  telefone: string
  email: string
  sexo: string
  peso: string
  imc: string
  endereco: string
  condicoes?: CondicaoSaude[]
  status?: string
  onEditar?: () => void
}

export function InformacoesPaciente({
  nome,
  idade,
  telefone,
  email,
  sexo,
  peso,
  imc,
  endereco,
  condicoes = [],
  status = 'Agendamento',
  onEditar,
}: InformacoesPacienteProps) {
  const iniciais = nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('')

  return (
    <section className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-start sm:gap-8 sm:rounded-2xl sm:p-6">
      {/* Avatar */}
      <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-brand-green/10 text-xl font-bold text-brand-green sm:size-20 sm:text-2xl">
        {iniciais || 'P'}
      </div>

      {/* Dados principais */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-4">
            <h2 className="min-w-0 text-lg font-bold text-neutral-900 sm:text-xl">
              {nome} {idade > 0 ? `- ${idade} anos` : ''}
            </h2>

            <div className="flex min-w-0 items-center gap-1.5 rounded-md bg-[#EDF4FF] px-2 py-1">
              <Phone className="size-4 text-[#01496A]" />
              <span className="truncate text-sm font-semibold text-[#01496A]">{telefone}</span>
            </div>

            <div className="flex min-w-0 items-center gap-1.5 rounded-md bg-[#EDF4FF] px-2 py-1">
              <Mail className="size-4 text-[#01496A]" />
              <span className="truncate text-sm font-semibold text-[#01496A]">{email}</span>
            </div>

            {onEditar && (
              <button
                type="button"
                onClick={onEditar}
                aria-label="Editar perfil"
                className="flex size-9 items-center justify-center rounded-xl border border-border bg-background text-[#31587F] transition-colors hover:bg-muted"
              >
                <Pencil className="size-4" />
              </button>
            )}
          </div>

          {status && (
            <span className="inline-flex h-7 items-center rounded-md bg-[#B9E5F3] px-3 text-sm font-medium text-[#31587F]">
              {status}
            </span>
          )}
        </div>

        {/* Dados secundários */}
        <div className="flex w-full flex-wrap gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 rounded-md bg-neutral-100 px-3 py-1.5 text-sm text-neutral-600">
            <span>
              Sexo: <b className="font-semibold capitalize text-neutral-900">{sexo}</b> |
            </span>
            <span>
              Peso: <b className="font-semibold text-neutral-900">{peso} kg</b> |
            </span>
            <span>
              IMC: <b className="font-semibold text-neutral-900">{imc} kg/m2</b>
            </span>
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-neutral-100 px-3 py-1.5 text-sm text-neutral-600">
            <MapPin className="size-4 shrink-0 text-neutral-500" />
            <span className="truncate">{endereco}</span>
          </div>

          {condicoes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-md bg-neutral-100 px-3 py-1.5">
              {condicoes.map((condicao) => (
                <span
                  key={condicao.label}
                  className="max-w-[100px] truncate rounded bg-[#F3E7FB] px-2 py-0.5 text-sm text-[#542CC8]"
                >
                  {condicao.label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
