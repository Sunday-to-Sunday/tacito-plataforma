"use client";
import { useState } from "react";

export default function Copiar({ texto, rotulo = "Copiar", className = "btn peq" }: { texto: string; rotulo?: string; className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button className={className} aria-live="polite"
      onClick={async () => { await navigator.clipboard.writeText(texto); setOk(true); setTimeout(() => setOk(false), 1600); }}>
      {ok ? "Copiado ✓" : rotulo}
    </button>
  );
}
