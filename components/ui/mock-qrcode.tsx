"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

export function MockQrCode({ conteudo, size = 224 }: { conteudo?: string; size?: number }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;
    const alvo = conteudo ?? `${window.location.origin}/mobile`;
    QRCode.toDataURL(alvo, {
      width: size,
      margin: 1,
      errorCorrectionLevel: "M",
    }).then(
      (url) => {
        if (ativo) setSrc(url);
      },
      () => {
        if (ativo) setSrc(null);
      },
    );
    return () => {
      ativo = false;
    };
  }, [conteudo, size]);

  return (
    <div
      aria-label="QR Code"
      className="flex aspect-square w-[min(14rem,calc(100vw-5rem))] items-center justify-center rounded-2xl border border-neutral-200 bg-white p-3"
      style={{ maxWidth: size }}
    >
      {src ? (
        <img src={src} alt="QR Code" className="size-full" />
      ) : (
        <div className="size-full animate-pulse rounded-lg bg-neutral-100" />
      )}
    </div>
  );
}
