'use client'

export function MockCamera({ lendo = true }: { lendo?: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.55)_70%)]" />

      <div className="relative flex h-60 w-60 items-center justify-center">
        <span className="absolute left-0 top-0 h-10 w-10 rounded-tl-2xl border-l-4 border-t-4 border-emerald-400" />
        <span className="absolute right-0 top-0 h-10 w-10 rounded-tr-2xl border-r-4 border-t-4 border-emerald-400" />
        <span className="absolute bottom-0 left-0 h-10 w-10 rounded-bl-2xl border-b-4 border-l-4 border-emerald-400" />
        <span className="absolute bottom-0 right-0 h-10 w-10 rounded-br-2xl border-b-4 border-r-4 border-emerald-400" />
        {lendo && (
          <span className="animate-qr-scan absolute left-4 right-4 top-[10%] h-0.5 rounded bg-emerald-400 shadow-[0_0_12px_2px_rgba(52,211,153,0.8)]" />
        )}
      </div>

      <div className="absolute bottom-16 flex flex-col items-center gap-1.5 px-8 text-center">
        <p className="text-sm font-semibold text-white">Lendo QR Code...</p>
        <p className="text-xs text-neutral-400">
          Aponte a câmera do celular para o QR Code na tela do profissional
        </p>
      </div>
    </div>
  )
}