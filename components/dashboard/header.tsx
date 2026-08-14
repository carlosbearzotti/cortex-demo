export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-4">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-lime to-brand-green">
          <span className="text-lg font-bold text-white">C</span>
        </div>
        <span className="text-lg font-semibold text-foreground">
          Saúde mental em foco
        </span>
      </div>

      <div
        className="flex size-9 items-center justify-center rounded-full bg-[#c9c4e8] text-sm font-semibold text-[#4b4577]"
        aria-label="Usuário AT"
      >
        AT
      </div>
    </header>
  )
}
