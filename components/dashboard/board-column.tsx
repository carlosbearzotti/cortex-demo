import { AttendanceCard, type Attendance } from './attendance-card'

interface BoardColumnProps {
  title: string
  attendances: Attendance[]
}

export function BoardColumn({ title, attendances }: BoardColumnProps) {
  return (
    <section className="flex flex-col rounded-xl bg-muted/60 p-3">
      <h2 className="px-1 py-2 text-sm font-semibold text-foreground">
        {title}
      </h2>
      <div className="flex flex-col gap-3">
        {attendances.map((attendance) => (
          <AttendanceCard key={attendance.id} attendance={attendance} />
        ))}
      </div>
    </section>
  )
}
