import { Ticket, TicketCard } from './ticket-card'

interface StatusColunaProps {
  title: string
  emptyMessage: string
  tickets: Ticket[]
  buttonText?: (ticket: Ticket) => string | undefined
  onAcao?: (ticket: Ticket) => void
}

export function StatusColuna({
  title,
  emptyMessage,
  tickets,
  buttonText,
  onAcao,
}: StatusColunaProps) {
  return (
    <section className="flex min-w-[250px] flex-1 flex-col gap-3 rounded-lg bg-neutral-100 p-4">
      <h3 className="text-sm font-bold text-neutral-700">{title}</h3>

      {tickets.length === 0 ? (
        <div className="flex min-h-[132px] w-full items-center justify-center rounded-lg bg-neutral-200 p-4">
          <p className="text-sm text-center text-neutral-700">{emptyMessage}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              buttonText={buttonText?.(ticket)}
              onAcao={onAcao}
            />
          ))}
        </div>
      )}
    </section>
  )
}