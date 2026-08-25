import type { ReactNode } from 'react'

interface Coluna {
  cabecalho: string
}

interface TabelaSimplesProps {
  colunas: Coluna[]
  linhas: ReactNode[][]
}

export function TabelaSimples({ colunas, linhas }: TabelaSimplesProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200">
      <table className="min-w-[640px] w-full border-collapse bg-white">
        <thead>
          <tr className="border-b border-neutral-200">
            {colunas.map((coluna) => (
              <th
                key={coluna.cabecalho}
                className="px-3 py-3 text-left text-sm font-semibold text-[#333] sm:px-4"
              >
                {coluna.cabecalho}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha, indice) => (
            <tr
              key={indice}
              className="border-b border-neutral-200 last:border-b-0 hover:bg-[#F9F9F9]"
            >
              {linha.map((celula, colunaIndice) => (
                <td key={colunaIndice} className="px-3 py-2.5 text-sm text-[#4F4F4F] sm:px-4">
                  {celula}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
