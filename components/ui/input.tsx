import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-10 w-full min-w-0 rounded-lg border border-input bg-neutral-100 px-3 py-2 text-sm text-neutral-900 shadow-none transition-colors outline-none',
        'placeholder:text-muted-foreground',
        'focus:bg-white focus:border-brand-green focus:ring-2 focus:ring-brand-green/30',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Input }