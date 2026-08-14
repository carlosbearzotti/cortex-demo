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
    <div className="overflow-hidden rounded-lg border border-neutral-200">
      <table className="w-full border-collapse bg-white">
        <thead>
          <tr className="border-b border-neutral-200">
            {colunas.map((coluna) => (
              <th
                key={coluna.cabecalho}
                className="px-4 py-3 text-left text-sm font-semibold text-[#333]"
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
                <td key={colunaIndice} className="px-4 py-2.5 text-sm text-[#4F4F4F]">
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
