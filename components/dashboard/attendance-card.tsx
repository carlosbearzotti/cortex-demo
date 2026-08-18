import { Clock, User } from 'lucide-react'

export type TagVariant = 'green' | 'blue' | 'purple' | 'orange'

const tagStyles: Record<TagVariant, string> = {
  green: 'bg-[#e4f2d0] text-[#4a7a1f]',
  blue: 'bg-[#dce9f5] text-[#2b5f8f]',
  purple: 'bg-[#ece3f7] text-[#6b3fa0]',
  orange: 'bg-[#fbecd2] text-[#a5701a]',
}

export interface Attendance {
  id: string
  tag: string
  tagVariant: TagVariant
  patient: string
  datetime: string
}

export function AttendanceCard({ attendance }: { attendance: Attendance }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <span
        className={`inline-block rounded-md px-2 py-1 text-xs font-medium ${tagStyles[attendance.tagVariant]}`}
      >
        {attendance.tag}
      </span>

      <div className="mt-3 flex items-center gap-2">
        <User className="size-4 shrink-0 text-foreground" aria-hidden="true" />
        <span className="font-bold text-foreground">{attendance.patient}</span>
      </div>

      <div className="mt-2 flex items-center gap-2 text-muted-foreground">
        <Clock className="size-4 shrink-0" aria-hidden="true" />
        <span className="text-sm">{attendance.datetime}</span>
      </div>
    </article>
  )
}
