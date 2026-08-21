import { Battery, SignalHigh, Wifi } from 'lucide-react'
import { ReactNode } from 'react'

export function CelularFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center bg-neutral-950 p-0 sm:p-4">
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-neutral-100 shadow-2xl sm:max-w-[400px] sm:h-[min(820px,94vh)] sm:rounded-[2.5rem] sm:border-[10px] sm:border-neutral-900">
        <div className="absolute left-1/2 top-0 z-20 hidden h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-neutral-900 sm:block" />
        {children}
      </div>
    </div>
  )
}

export function BarraStatus() {
  return (
    <div className="flex h-9 shrink-0 items-center justify-between px-5 pt-1 text-neutral-900">
      <span className="text-xs font-bold">09:41</span>
      <div className="flex items-center gap-1.5">
        <SignalHigh className="size-3.5" />
        <Wifi className="size-3.5" />
        <Battery className="size-4" />
      </div>
    </div>
  )
}