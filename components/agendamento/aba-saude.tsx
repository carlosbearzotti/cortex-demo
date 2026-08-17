import { alternarCondicao, getListaValores, useProntuario } from '@/lib/prontuario-store'
import { cn } from '@/lib/utils'

const CONDICOES = [
  'Anemia',
  'Ansiedade',
  'Arritmia Cardíaca',
  'Artrite',
  'Artrose',
  'Asma',
  'AVC (derrame cerebral)',
  'Câncer de bexiga',
  'Câncer de pele',
  'Câncer de estômago',
  'Câncer de intestino',
  'Câncer de mama',
  'Câncer de próstata',
  'Câncer de pulmão',
  'Catarata',
  'Depressão',
  'Diabetes',
  'Dislipidemia (colesterol alto)',
  'Doença de Alzheimer e outras demências',
  'Doença de Parkinson',
  'Gastrite',
  'Glaucoma',
  'Hipertensão arterial',
  'Hipertireoidismo',
  'Hipotireoidismo',
  'Infarto miocárdico (do coração)',
  'Insuficiência cardíaca',
  'Insuficiência renal',
  'Neoplasia (tumores)',
  'Úlcera gastrica',
  'Outros',
]

export function AbaSaude({ editavel = false }: { editavel?: boolean }) {
  useProntuario()
  const selecionadas = getListaValores('s_condicoes')

  return (
    <div className="flex flex-col gap-4">
      <p className="pl-8 text-sm text-neutral-700">
        Quais doenças ou transtornos o paciente apresenta? (opcional)
      </p>
      <div className="flex flex-wrap gap-2 pl-8">
        {CONDICOES.map((condicao) => {
          const selecionada = selecionadas.includes(condicao)
          return (
            <button
              key={condicao}
              type="button"
              disabled={!editavel}
              onClick={() => alternarCondicao(condicao)}
              className={cn(
                'cursor-pointer rounded-full border px-5 py-2 text-sm transition-colors disabled:cursor-default',
                selecionada
                  ? 'border-transparent bg-[#0066CC] font-medium text-white'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50',
              )}
            >
              {condicao}
            </button>
          )
        })}
      </div>
    </div>
  )
}