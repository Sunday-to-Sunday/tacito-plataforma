import Link from "next/link";
import { Pagina } from "@/components/ui";
import { CAPITULOS, TAREFAS, VERSAO, urlAtivo } from "@/lib/brand";

export default function Home() {
  return (
    <Pagina>
      <header className="hero">
        <div className="assinatura" style={{ backgroundImage: `url(${urlAtivo("grafismo/tacito_grafismo_01_vino_v1.svg")})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={urlAtivo("logo/tacito_logo_vertical_pomodoro_v1.svg")} alt="Tácito, signature pizzeria" />
        </div>
        <span className="mono muted">Tácito · Signature pizzeria · Identidade visual</span>
        <h1>A marca inteira, num link só.</h1>
        <p>Logo, cores, fontes, grafismos e peças da Tácito, prontos para baixar e usar. Chegue com uma necessidade e saia com o arquivo certo.</p>
        <div className="linha">
          <Link className="btn cheio" href="/estudio">Abrir o Estúdio Tácito</Link>
          <a className="btn" href="/api/kit?pacote=completo">Baixar o kit completo (ZIP)</a>
        </div>
      </header>

      <section className="bloco" aria-labelledby="tarefas">
        <h2 id="tarefas">O que você precisa agora?</h2>
        <p className="sub">Atalhos para as tarefas mais comuns. Se preferir, aperte / e busque do seu jeito: “logo branco”, “cor vermelha”, “fundo”.</p>
        <div className="tarefas">
          {TAREFAS.map((t) => (
            <Link key={t.titulo} className="tarefa" href={t.href}>
              <b>{t.titulo}</b>
              <span>{t.apoio} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bloco" aria-labelledby="pecas">
        <h2 id="pecas">A marca em peças</h2>
        <p className="sub">Da fachada à caixa de pizza: a identidade aplicada.</p>
        <div className="faixa">
          {["fachada", "pizza-box", "avental"].map((k) => (
            <Link key={k} href="/aplicacoes" aria-label="Ver as aplicações da marca">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urlAtivo(`prev/aplicacao_${k}.jpg`)} alt="" loading="lazy" />
            </Link>
          ))}
        </div>
      </section>

      <section className="bloco" aria-labelledby="capitulos">
        <h2 id="capitulos">Ou conheça a marca por capítulo</h2>
        <p className="sub">Para quem quer entender a identidade antes de usar.</p>
        <div className="indice">
          {CAPITULOS.map((c, i) => (
            <Link key={c.slug} href={`/${c.slug}`}>
              <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>
              <b>{c.titulo}</b>
              <span>{c.tese}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bloco" aria-labelledby="como">
        <h2 id="como">Como usar em 30 segundos</h2>
        <div className="prosa" style={{ marginTop: 14 }}>
          <ul>
            <li><b>Logo vermelho</b> vai sobre fundo escuro. <b>Logo vinho</b> vai sobre fundo claro.</li>
            <li><b>Um acento por peça:</b> o vermelho Pomodoro aparece uma vez, não em tudo.</li>
            <li><b>PNG</b> para redes e apresentações. <b>SVG</b> para gráfica e site.</li>
            <li>Na dúvida, não altere o arquivo: baixe de novo aqui. Este link sempre tem a versão atual.</li>
          </ul>
          <p className="muted" style={{ marginTop: 18, fontSize: 14 }}>Versão {VERSAO.numero} · {VERSAO.data}. Itens marcados como “Em produção” ainda não foram entregues; itens marcados como “Proposta” aguardam validação.</p>
        </div>
      </section>
    </Pagina>
  );
}
