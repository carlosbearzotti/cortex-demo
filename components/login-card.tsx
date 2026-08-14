'use client'

import { useState } from 'react'
import { Eye, EyeOff, Plus } from 'lucide-react'

export function LoginCard() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="w-full max-w-md rounded-2xl bg-card p-8 shadow-2xl sm:p-10">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <img
          src="/cpqd-logo.png"
          alt="CPQD"
          className="h-14 w-auto"
        />
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-lime to-brand-teal px-4 py-1.5 text-sm font-semibold text-white">
          <Plus className="size-4" strokeWidth={3} />
          Saúde Mental em foco
        </div>
      </div>

      {/* Form */}
      <form
        className="mt-8 flex flex-col gap-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-foreground"
          >
            E-mail
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="h-12 w-full rounded-lg border border-input bg-card px-4 text-base text-foreground outline-none transition-colors focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-foreground"
          >
            Senha
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              className="h-12 w-full rounded-lg border border-input bg-card px-4 pr-12 text-base text-foreground outline-none transition-colors focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPassword ? (
                <Eye className="size-5" />
              ) : (
                <EyeOff className="size-5" />
              )}
            </button>
          </div>
        </div>

        <div className="text-center">
          <a
            href="#"
            className="text-sm font-semibold text-brand-green hover:underline"
          >
            Esqueci minha senha
          </a>
        </div>

        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-brand-lime text-base font-semibold text-brand-lime-foreground transition-colors hover:brightness-95"
        >
          Entrar
        </button>

        <button
          type="button"
          className="h-12 w-full rounded-lg bg-brand-navy text-base font-semibold text-white transition-colors hover:brightness-110"
        >
          Entrar com Saúde iD
        </button>
      </form>
    </div>
  )
}
