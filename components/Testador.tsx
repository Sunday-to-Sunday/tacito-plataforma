"use client";
import { useState } from "react";

const FONTES = [
  { id: "sans", nome: "DM Sans", familia: "var(--sans)" },
  { id: "mono", nome: "DM Mono", familia: "var(--mono)" },
];

export default function Testador() {
  const [texto, setTexto] = useState("Uma boa pizza, uma boa mesa e uma boa noite.");
  const [fonte, setFonte] = useState("sans");
  const [tamanho, setTamanho] = useState(44);
  const [peso, setPeso] = useState(300);
  const [caixa, setCaixa] = useState(false);
  const f = FONTES.find((x) => x.id === fonte)!;
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="linha">
        <div className="chips" role="group" aria-label="Fonte">
          {FONTES.map((x) => (
            <button key={x.id} className="chip" aria-pressed={fonte === x.id} onClick={() => { setFonte(x.id); if (x.id === "mono") { setCaixa(true); setPeso(400); } }}>{x.nome}</button>
          ))}
          <button className="chip" disabled title="O arquivo da fonte ainda não foi entregue" style={{ opacity: 0.5 }}>Aschcroft · em produção</button>
        </div>
      </div>
      <label className="campo"><span>Escreva sua manchete</span>
        <input type="text" value={texto} maxLength={120} onChange={(e) => setTexto(e.target.value)} />
      </label>
      <div className="linha" style={{ gap: 20 }}>
        <label className="campo" style={{ flex: "1 1 180px" }}><span>Tamanho: {tamanho}px</span>
          <input type="range" min={12} max={96} value={tamanho} onChange={(e) => setTamanho(+e.target.value)} /></label>
        <label className="campo" style={{ flex: "1 1 180px" }}><span>Peso: {peso}</span>
          <input type="range" min={300} max={fonte === "mono" ? 500 : 700} step={100} value={peso} onChange={(e) => setPeso(+e.target.value)} /></label>
        <button className="chip" aria-pressed={caixa} onClick={() => setCaixa(!caixa)}>CAIXA-ALTA</button>
      </div>
      <div className="palco" style={{ padding: 24, placeItems: "start", minHeight: 180 }}>
        <p style={{ fontFamily: f.familia, fontSize: tamanho, fontWeight: peso, lineHeight: 1.1, textTransform: caixa ? "uppercase" : "none", letterSpacing: caixa ? "0.08em" : "-0.02em", overflowWrap: "anywhere" }}>{texto || " "}</p>
      </div>
      {fonte === "mono" && !caixa ? <p className="aviso">A DM Mono é usada em caixa-alta, em textos curtos: descritores, preços, rótulos.</p> : null}
      {fonte === "mono" && tamanho > 28 ? <p className="aviso">Grande demais para a DM Mono. Ela é a fonte dos microtextos; para manchete, use a fonte de títulos.</p> : null}
    </div>
  );
}
