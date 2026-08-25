import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  href?: string
  current?: boolean
  onClick?: (e: React.MouseEvent) => void
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <span key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
            {index > 0 && <ChevronRight className="size-4 text-neutral-400" />}
            {item.current || isLast ? (
              <span className="min-w-0 truncate font-medium text-neutral-900" aria-current="page">
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                onClick={item.onClick}
                className="min-w-0 truncate font-medium text-neutral-500 transition-colors hover:text-brand-green"
              >
                {item.label}
              </a>
            )}
          </span>
        )
      })}
    </nav>
  )
}
