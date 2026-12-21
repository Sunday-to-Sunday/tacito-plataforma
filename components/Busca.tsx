"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ATIVOS, CAPITULOS, CORES, DICIONARIO, TAREFAS } from "@/lib/brand";

type Item = { rotulo: string; tipo: string; href?: string; copiar?: string; chaves: string };
const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const CAMINHO: Record<string, string> = { Logo: "/logo#baixar", Grafismo: "/grafismo", "Ilustração": "/grafismo#ilustracoes", "Key visual": "/key-visuals", "Aplicação": "/aplicacoes", Tipografia: "/tipografia" };

const INDICE: Item[] = [
  ...TAREFAS.map((t) => ({ rotulo: t.titulo, tipo: "Tarefa", href: t.href, chaves: `${t.titulo} ${t.apoio} ${t.busca}` })),
  ...CAPITULOS.map((c) => ({ rotulo: c.titulo, tipo: "Capítulo", href: `/${c.slug}`, chaves: `${c.titulo} ${c.leigo} ${c.busca}` })),
  ...CORES.map((c) => ({ rotulo: `${c.nome} ${c.hex}`, tipo: "Cor · copiar", copiar: c.hex, chaves: `cor ${c.nome} ${c.hex} ${c.papel}` })),
  ...ATIVOS.map((a) => ({ rotulo: a.nome, tipo: a.categoria, href: CAMINHO[a.categoria], chaves: `${a.nome} ${a.busca}` })),
  ...DICIONARIO.map((d) => ({ rotulo: d.termo, tipo: "Dicionário", href: "/downloads#dicionario", chaves: `${d.termo} ${d.explica}` })),
].map((i) => ({ ...i, chaves: semAcento(i.chaves) }));

export default function Busca() {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [copiado, setCopiado] = useState("");
  const abrir = () => { setQ(""); setCopiado(""); ref.current?.showModal(); };
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const emCampo = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !emCampo)) { e.preventDefault(); abrir(); }
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);
  const resultados = useMemo(() => {
    const termos = semAcento(q).split(/\s+/).filter(Boolean);
    if (!termos.length) return INDICE.filter((i) => i.tipo === "Tarefa");
    return INDICE.filter((i) => termos.every((t) => i.chaves.includes(t))).slice(0, 12);
  }, [q]);
  const usar = async (i: Item) => {
    if (i.copiar) { await navigator.clipboard.writeText(i.copiar); setCopiado(i.copiar); return; }
    ref.current?.close();
    if (i.href) router.push(i.href);
  };
  return (
    <>
      <button className="btn buscabtn" onClick={abrir}>
        <span>Buscar</span><span className="mono">/</span>
      </button>
      <dialog ref={ref} className="busca" aria-label="Buscar na plataforma" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
        <input autoFocus type="search" placeholder="logo branco, cor vermelha, fundo, cardápio…" value={q} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && resultados[0]) usar(resultados[0]); }} aria-label="O que você procura" />
        {resultados.length ? (
          <ul>
            {resultados.map((i, n) => (
              <li key={i.tipo + i.rotulo}>
                <button className={n === 0 && q ? "ativo" : undefined} onClick={() => usar(i)}>
                  <span>{i.rotulo}</span>
                  <small>{copiado && copiado === i.copiar ? "Copiado" : i.tipo}</small>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>Nada encontrado para “{q}”. Tente “logo”, “cor”, “fundo” ou “gráfica”.</p>
        )}
      </dialog>
    </>
  );
}
