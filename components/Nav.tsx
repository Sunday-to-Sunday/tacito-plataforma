"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CAPITULOS, VERSAO } from "@/lib/brand";
import Busca from "./Busca";

const GRUPOS = ["Marca", "Arquivos", "Criar"] as const;
const ABAS = [
  { href: "/", rotulo: "Início" }, { href: "/logo", rotulo: "Logo" }, { href: "/cores", rotulo: "Cores" },
  { href: "/downloads", rotulo: "Baixar" }, { href: "/estudio", rotulo: "Estúdio" },
];

export default function Nav() {
  const path = usePathname();
  const [aberto, setAberto] = useState(false);
  const atual = (href: string) => (path === href ? "page" : undefined);
  return (
    <>
      <div className="topbar">
        <Link href="/">Tácito</Link>
        <button className="btn peq" onClick={() => setAberto(true)} aria-expanded={aberto} aria-controls="menu">Menu</button>
      </div>
      <aside id="menu" className={`side${aberto ? " aberto" : ""}`} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setAberto(false); }}>
        <div className="linha" style={{ justifyContent: "space-between" }}>
          <Link href="/" className="brand">
            <b>Tácito</b>
            <span className="mono muted">Plataforma da marca</span>
          </Link>
          {aberto ? <button className="btn peq" onClick={() => setAberto(false)}>Fechar</button> : null}
        </div>
        <Busca />
        <nav aria-label="Capítulos" style={{ display: "grid", gap: 20 }}>
          {GRUPOS.map((g) => (
            <div className="navgroup" key={g}>
              <span className="mono">{g}</span>
              {CAPITULOS.filter((c) => c.grupo === g).map((c) => (
                <Link key={c.slug} href={`/${c.slug}`} aria-current={atual(`/${c.slug}`)} className={c.slug === "estudio" ? "destaque" : undefined}>
                  {c.titulo}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <p className="rodape">
          Versão {VERSAO.numero} · atualizada em {VERSAO.data}.<br />
          Um link só, sempre a versão atual.
        </p>
      </aside>
      <nav className="tabs" aria-label="Atalhos">
        {ABAS.map((a) => (
          <Link key={a.href} href={a.href} aria-current={atual(a.href)}>{a.rotulo}</Link>
        ))}
      </nav>
    </>
  );
}
