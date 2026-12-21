import Testador from "@/components/Testador";
import { Bloco, Capitulo, Proposta } from "@/components/ui";
import { urlAtivo } from "@/lib/brand";

export const metadata = { title: "Tipografia" };

export default function Page() {
  return (
    <Capitulo slug="tipografia" regra="Ashcroft nos títulos. DM Sans nos textos. DM Mono, em caixa-alta, nos detalhes: preços, rótulos e descritores.">
      <Bloco id="fontes" titulo="As três fontes" sub="Cada uma tem um papel. Não troque os papéis.">
        <div className="grade larga">
          <article className="card">
            <div className="previa" style={{ aspectRatio: "16/9" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urlAtivo("tipografia/tacito_tipografia_ashcroft_especime_v1.png")} alt="Espécime da fonte Ashcroft" loading="lazy" />
            </div>
            <div className="corpo">
              <span className="mono muted">Títulos e frases</span>
              <h3>Ashcroft</h3>
              <p>Tipografia marcante para títulos e textos de impacto. Fonte desenvolvida por Peregrin Studio. Os títulos desta plataforma já usam a Ashcroft.</p>
              <p>A Tácito tem os direitos de uso da Ashcroft. Use só em peças da marca.</p>
              <a className="btn peq" href={urlAtivo("fonte/tacito_fonte_ashcroft_v1.zip", true)} download>Baixar a fonte (ZIP)</a>
            </div>
          </article>
          <article className="card">
            <div className="previa" style={{ aspectRatio: "16/9" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urlAtivo("tipografia/tacito_tipografia_dm-sans_especime_v1.png")} alt="Espécime da fonte DM Sans" loading="lazy" />
            </div>
            <div className="corpo">
              <span className="mono muted">Textos</span>
              <h3>DM Sans</h3>
              <p>Sem serifa geométrica, de formas abertas e espaçamento generoso. Assume o texto corrido: cardápio, ingredientes, legendas, tudo o que precisa ser lido sem esforço. Não chama atenção para si. Essa é a função.</p>
              <a className="btn peq" href="https://fonts.google.com/specimen/DM+Sans" target="_blank" rel="noreferrer">Baixar no Google Fonts ↗</a>
            </div>
          </article>
          <article className="card">
            <div className="previa" style={{ aspectRatio: "16/9" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urlAtivo("tipografia/tacito_tipografia_dm-mono_especime_v1.png")} alt="Espécime da fonte DM Mono" loading="lazy" />
            </div>
            <div className="corpo">
              <span className="mono muted">Detalhes</span>
              <h3>DM Mono</h3>
              <p>Parente monoespaçada da DM Sans: cada letra ocupa a mesma largura, como numa ficha técnica. Cuida dos números e dos detalhes: preços, horários, endereço, horas de fermentação. É o lado técnico da Tácito, escrito sem enfeite.</p>
              <a className="btn peq" href="https://fonts.google.com/specimen/DM+Mono" target="_blank" rel="noreferrer">Baixar no Google Fonts ↗</a>
            </div>
          </article>
        </div>
      </Bloco>

      <Bloco id="testar" titulo="Teste sua manchete" sub="Escreva o texto e veja como fica antes de aplicar.">
        <Testador />
      </Bloco>

      <Bloco id="hierarquia" titulo="Hierarquia em uso" sub="Como as fontes se combinam numa peça real: o cardápio.">
        <div style={{ background: "#fff", border: "1px solid var(--line)", color: "var(--carbone)", padding: "clamp(20px, 5vw, 48px)", maxWidth: 560 }}>
          <p style={{ fontFamily: "var(--display)", fontSize: 30, lineHeight: 1.05, marginBottom: 14 }}>Pizzas assinadas</p>
          <p style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", color: "#980c14" }}>MARGHERITA</p>
          <p style={{ fontSize: 15, marginTop: 6, maxWidth: "38ch" }}>Molho de tomate pelati, fior di latte, folhas de manjericão fresco, parmesão e azeite.</p>
          <p style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.1em", marginTop: 8 }}>R$ 00</p>
        </div>
        <div className="rolagem" style={{ marginTop: 18 }}>
          <table>
            <thead><tr><th>Nível</th><th>Fonte</th><th>Uso</th><th>Tamanho de partida</th></tr></thead>
            <tbody>
              <tr><td>Título</td><td>Ashcroft</td><td>Manchetes, frases, nome das seções</td><td>A partir de 32px</td></tr>
              <tr><td>Texto</td><td>DM Sans Regular</td><td>Descrições, legendas, parágrafos</td><td>15 a 18px</td></tr>
              <tr><td>Rótulo</td><td>DM Mono, caixa-alta</td><td>Nome do prato, preço, descritor, data</td><td>11 a 13px, espaçamento aberto</td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 12 }}><Proposta /> <span className="muted" style={{ fontSize: 14 }}>Os tamanhos são ponto de partida, ainda não validados. O preço acima é um exemplo de formato, não um valor real.</span></p>
      </Bloco>

      <Bloco id="instalar" titulo="Como instalar" sub="As fontes DM são gratuitas. A Ashcroft é licenciada pela Tácito: baixe o ZIP acima e instale os arquivos .otf do mesmo jeito.">
        <div className="grade">
          <div className="prosa"><h3>No Mac</h3><p className="muted">Baixe a fonte, abra cada arquivo (.otf ou .ttf) e clique em “Instalar”. Reabra o programa em que vai usar.</p></div>
          <div className="prosa"><h3>No Windows</h3><p className="muted">Baixe, clique com o botão direito no arquivo (.otf ou .ttf) e escolha “Instalar para todos os usuários”.</p></div>
          <div className="prosa"><h3>No Canva</h3><p className="muted">DM Sans e DM Mono já existem no Canva: procure pelo nome. A Ashcroft precisa ser enviada em “Kit de marca”, recurso do Canva Pro.</p></div>
        </div>
      </Bloco>
    </Capitulo>
  );
}
