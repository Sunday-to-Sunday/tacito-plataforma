"use client";
import { useEffect, useRef, useState } from "react";

export type Slide = { src: string; alt: string; titulo?: string; baixar?: string; formato?: string };

export default function Carrossel({ itens, rotulo }: { itens: Slide[]; rotulo: string }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const aoRolar = () => setI(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", aoRolar, { passive: true });
    return () => el.removeEventListener("scroll", aoRolar);
  }, []);
  const ir = (n: number) => {
    const el = trilho.current;
    if (!el) return;
    const alvo = Math.max(0, Math.min(itens.length - 1, n));
    el.scrollTo({ left: alvo * el.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const atual = itens[i] ?? itens[0];
  return (
    <div className="carrossel" role="group" aria-roledescription="carrossel" aria-label={rotulo}>
      <div className="trilho" ref={trilho} tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); ir(i + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); ir(i - 1); } }}>
        {itens.map((s, n) => (
          <figure key={s.src} aria-label={`${n + 1} de ${itens.length}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} />
          </figure>
        ))}
      </div>
      <div className="barra">
        <div className="linha">
          <button className="btn peq" onClick={() => ir(i - 1)} disabled={i === 0} aria-label="Imagem anterior">←</button>
          <button className="btn peq" onClick={() => ir(i + 1)} disabled={i === itens.length - 1} aria-label="Próxima imagem">→</button>
          <span className="mono muted" aria-live="polite">{String(i + 1).padStart(2, "0")} / {String(itens.length).padStart(2, "0")}</span>
          {atual.titulo ? <b style={{ fontWeight: 500 }}>{atual.titulo}</b> : null}
        </div>
        {atual.baixar ? <a className="btn peq" href={atual.baixar} download>Baixar {atual.formato ?? "imagem"}</a> : null}
      </div>
      <div className="miniaturas">
        {itens.map((s, n) => (
          <button key={s.src} onClick={() => ir(n)} aria-label={`Ir para a imagem ${n + 1}`} aria-current={n === i ? "true" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
