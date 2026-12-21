"use client";
import { useMemo, useState } from "react";
import { ATIVOS, DICIONARIO, PACOTES, urlAtivo } from "@/lib/brand";
import Copiar from "./Copiar";

const sem = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function Mandar() {
  const ids = Object.keys(PACOTES).filter((k) => k !== "completo");
  const [id, setId] = useState(ids[0]);
  const p = PACOTES[id];
  const itens = ATIVOS.filter((a) => p.ids.includes(a.id));
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="chips" role="group" aria-label="Para quem você vai mandar">
        {ids.map((k) => <button key={k} className="chip" aria-pressed={k === id} onClick={() => setId(k)}>{PACOTES[k].nome.replace("Para ", "").replace(/^./, (c) => c.toUpperCase())}</button>)}
      </div>
      <div className="duas">
        <div>
          <h3>{p.nome}</h3>
          <p className="muted" style={{ fontSize: 14 }}>{p.quem} · {itens.length} itens</p>
          <ul style={{ listStyle: "none", padding: 0, marginTop: 12, display: "grid", gap: 6, fontSize: 15 }}>
            {itens.map((a) => <li key={a.id}>✓ {a.nome} <span className="muted" style={{ fontSize: 13 }}>({a.arquivos.map((f) => f.formato).join(", ")})</span></li>)}
          </ul>
          <div className="linha" style={{ marginTop: 16 }}>
            <a className="btn cheio" href={`/api/kit?pacote=${id}`}>Baixar pacote (ZIP)</a>
            <Copiar texto={itens.map((a) => `• ${a.nome}`).join("\n")} rotulo="Copiar lista" className="btn" />
          </div>
        </div>
        <div>
          <span className="mono muted">Mensagem pronta</span>
          <p style={{ marginTop: 8, padding: 14, border: "1px solid var(--line)", fontSize: 15 }}>{p.mensagem}</p>
          <div className="linha" style={{ marginTop: 12 }}>
            <Copiar texto={p.mensagem} rotulo="Copiar mensagem" className="btn" />
            <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(p.mensagem)}`} target="_blank" rel="noreferrer">WhatsApp ↗</a>
            <a className="btn" href={`mailto:?subject=${encodeURIComponent("Arquivos da marca Tácito")}&body=${encodeURIComponent(p.mensagem)}`}>E-mail</a>
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 10 }}>Anexe o ZIP na conversa. Este site pede senha, então não envie o link no lugar dos arquivos.</p>
        </div>
      </div>
    </div>
  );
}

export function Inventario() {
  const cats = ["Tudo", ...Array.from(new Set(ATIVOS.map((a) => a.categoria)))];
  const [cat, setCat] = useState("Tudo");
  const [q, setQ] = useState("");
  const lista = useMemo(() => {
    const t = sem(q).split(/\s+/).filter(Boolean);
    return ATIVOS.filter((a) => (cat === "Tudo" || a.categoria === cat) && t.every((x) => sem(`${a.nome} ${a.busca} ${a.arquivos.map((f) => f.formato).join(" ")}`).includes(x)));
  }, [cat, q]);
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div className="linha">
        <input className="busca" style={{ maxWidth: 320 }} type="search" placeholder="Filtrar: logo, png, fundo…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filtrar arquivos" />
        <div className="chips">{cats.map((c) => <button key={c} className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      </div>
      <p className="muted" style={{ fontSize: 14 }} aria-live="polite">{lista.length} de {ATIVOS.length} itens</p>
      <div className="rolagem">
        <table>
          <thead><tr><th>Arquivo</th><th>Tipo</th><th>Quando usar</th><th>Baixar</th></tr></thead>
          <tbody>
            {lista.map((a) => (
              <tr key={a.id}>
                <td>{a.nome}</td><td>{a.categoria}</td><td className="muted">{a.quando}</td>
                <td><div className="linha">{a.arquivos.map((f) => <a key={f.caminho} className="btn peq" href={urlAtivo(f.caminho, true)} download title={f.para}>{f.formato}</a>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Dicionario() {
  const [q, setQ] = useState("");
  const lista = DICIONARIO.filter((d) => sem(`${d.termo} ${d.explica} ${d.usa}`).includes(sem(q)));
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <input className="busca" style={{ maxWidth: 320 }} type="search" placeholder="Buscar um termo: png, cmyk, vetor…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar no dicionário" />
      <dl className="grade">
        {lista.map((d) => (
          <div key={d.termo} style={{ border: "1px solid var(--line)", padding: 14 }}>
            <dt style={{ fontWeight: 500, fontSize: 18 }}>{d.termo}</dt>
            <dd style={{ margin: "6px 0 0", fontSize: 15 }}>{d.explica}</dd>
            <dd style={{ margin: "8px 0 0", fontSize: 14 }} className="muted"><b>Usa em:</b> {d.usa}</dd>
          </div>
        ))}
      </dl>
      {!lista.length ? <p className="muted">Nenhum termo encontrado.</p> : null}
    </div>
  );
}
