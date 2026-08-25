import { LoginCard } from "@/components/login-card";

export default function Page() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-y-auto p-3 sm:p-4">
      {/* Background image (já contém o overlay em gradiente verde) */}
      <img
        src="/background-alongamento.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
      />

      {/* Login card */}
      <div className="relative z-10 flex w-full flex-1 items-center justify-center py-4">
        <LoginCard />
      </div>

      {/* Footer */}
      <footer className="relative z-10 flex w-full items-center justify-between px-4 py-3 text-xs text-white/90 sm:text-sm">
        {/* <span>Versão 1.2.1</span>
        <span className="text-right">
          © 2025 - Todos os direitos reservados. Distribuído por CPQD
        </span> */}
      </footer>
    </main>
  );
}
