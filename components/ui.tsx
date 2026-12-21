import Link from "next/link";
import { CAPITULOS, type Ativo, cor, urlAtivo } from "@/lib/brand";
import Nav from "./Nav";

export function Pagina({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Nav />
      <main id="conteudo" className="main">{children}</main>
    </div>
  );
}

export function Capitulo({ slug, regra, children }: { slug: string; regra?: string; children: React.ReactNode }) {
  const i = CAPITULOS.findIndex((c) => c.slug === slug);
  const c = CAPITULOS[i];
  const prox = CAPITULOS[i + 1];
  return (
    <Pagina>
      <header className="cap">
        <span className="mono muted"><Link href="/">Início</Link> / {String(i + 1).padStart(2, "0")} · {c.grupo}</span>
        <h1>{c.titulo}</h1>
        <p className="tese">{c.tese}</p>
        {regra ? <p className="regra"><b>Regra rápida:</b> {regra}</p> : null}
      </header>
      {children}
      {prox ? (
        <p style={{ borderTop: "1px solid var(--line)", paddingTop: 24 }}>
          <Link className="btn" href={`/${prox.slug}`}>Próximo: {prox.titulo} →</Link>
        </p>
      ) : null}
    </Pagina>
  );
}

export function Bloco({ id, titulo, sub, children }: { id: string; titulo: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="bloco" id={id} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{titulo}</h2>
      {sub ? <p className="sub">{sub}</p> : <div style={{ height: 14 }} />}
      {children}
    </section>
  );
}

export function Pendente({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="pendente">
      <span className="selo">Em produção</span>
      <h3>{titulo}</h3>
      <p className="muted">{children}</p>
    </div>
  );
}

export function Proposta() {
  return <span className="selo proposta" title="Ainda não validado pelo autor da identidade">Proposta</span>;
}

export function CardAtivo({ a }: { a: Ativo }) {
  const fundo = a.fundo ? cor(a.fundo).hex : undefined;
  const imagem = a.previa ?? a.arquivos[0].caminho;
  return (
    <article className="card" id={a.id}>
      <div className="previa" style={{ background: fundo, aspectRatio: a.categoria === "Ilustração" ? "1" : undefined }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={urlAtivo(imagem)} alt={a.nome} loading="lazy" className={a.previa ? undefined : "contido"} />
      </div>
      <div className="corpo">
        <h3>{a.nome}</h3>
        <p>{a.quando}</p>
        <div className="linha">
          {a.arquivos.map((f) => (
            <a key={f.caminho} className="btn peq" href={urlAtivo(f.caminho, true)} title={f.para} download>
              Baixar {f.formato}
            </a>
          ))}
        </div>
        <p style={{ fontSize: 13 }}>{a.arquivos.map((f) => f.para).join(" ")}</p>
      </div>
    </article>
  );
}
