"use client";
import { useState } from "react";
import { ASSINATURAS, FUNDO_DA_COR, NOME_COR, type Assinatura, type CorLogo, cor, urlAtivo } from "@/lib/brand";

function Cartao({ a }: { a: Assinatura }) {
  const [c, setC] = useState<CorLogo>(a.cores[0]);
  const base = `logo/tacito_logo_${a.id}_${c}_v1`;
  return (
    <article className="card" id={`logo-${a.id}`}>
      <div className="previa" style={{ background: cor(FUNDO_DA_COR[c]).hex }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={urlAtivo(`${base}.svg`)} alt={`Logo ${a.nome} em ${NOME_COR[c]}`} loading="lazy" className="contido" />
      </div>
      <div className="corpo">
        <h3>{a.nome}</h3>
        <p>{a.quando}</p>
        <div className="chips" role="group" aria-label={`Cor do logo ${a.nome}`}>
          {a.cores.map((x) => (
            <button key={x} className="chip" aria-pressed={x === c} onClick={() => setC(x)}>{NOME_COR[x]}</button>
          ))}
        </div>
        <p style={{ fontSize: 13 }}>{c === "vino" ? "Vino: sobre fundos claros." : c === "pomodoro" ? "Pomodoro: sobre fundos escuros." : c === "semola" ? "Semola: sobre San Marzano, Vino ou Carbone." : "Crosta: sobre Carbone ou Vino."}</p>
        <div className="linha">
          <a className="btn peq" href={urlAtivo(`${base}.png`, true)} download title="PNG: para redes sociais e apresentações">Baixar PNG</a>
          <a className="btn peq" href={urlAtivo(`${base}.svg`, true)} download title="SVG: para gráfica, designer e site">Baixar SVG</a>
        </div>
      </div>
    </article>
  );
}

export default function Assinaturas() {
  return <div className="grade">{ASSINATURAS.map((a) => <Cartao key={a.id} a={a} />)}</div>;
}
