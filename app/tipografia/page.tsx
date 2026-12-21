import Instalar from "@/components/Instalar";
import Testador from "@/components/Testador";
import { Bloco, Capitulo, Proposta } from "@/components/ui";
import { urlAtivo } from "@/lib/brand";

export const metadata = { title: "Tipografia" };

type Fonte = { slug: string; papel: string; nome: string; uso: string; frase: string; estilo: React.CSSProperties; meta: string; acao: React.ReactNode };
const FONTES: Fonte[] = [
  {
    slug: "ashcroft", papel: "Títulos e frases", nome: "Ashcroft",
    uso: "Manchetes, frases de impacto e nomes de seção. Fonte da Peregrin Studio, licenciada pela Tácito.",
    frase: "Toda obra termina em uma assinatura.",
    estilo: { fontFamily: "var(--display)", fontSize: 26, lineHeight: 1.15 },
    meta: "16 estilos",
    acao: <a className="btn peq" href={urlAtivo("fonte/tacito_fonte_ashcroft_v1.zip", true)} download>Baixar a fonte (ZIP)</a>,
  },
  {
    slug: "dm-sans", papel: "Textos", nome: "DM Sans",
    uso: "Texto corrido: cardápio, ingredientes, legendas. Tudo o que precisa ser lido sem esforço.",
    frase: "Molho de tomate pelati, fior di latte e manjericão fresco.",
    estilo: { fontFamily: "var(--sans)", fontSize: 18, lineHeight: 1.4 },
    meta: "Gratuita",
    acao: <a className="btn peq" href="https://fonts.google.com/specimen/DM+Sans" target="_blank" rel="noreferrer">Google Fonts ↗</a>,
  },
  {
    slug: "dm-mono", papel: "Detalhes", nome: "DM Mono",
    uso: "Preços, horários, endereço, rótulos e descritores. Sempre em caixa-alta e em tamanho pequeno.",
    frase: "Signature pizzeria · São Paulo · 2026",
    estilo: { fontFamily: "var(--mono)", fontSize: 13, lineHeight: 1.6, letterSpacing: "0.12em", textTransform: "uppercase" },
    meta: "Gratuita",
    acao: <a className="btn peq" href="https://fonts.google.com/specimen/DM+Mono" target="_blank" rel="noreferrer">Google Fonts ↗</a>,
  },
];
const NIVEIS: [string, string, string, string][] = [
  ["Título", "Ashcroft", "Manchetes, frases, nome das seções", "A partir de 32px"],
  ["Texto", "DM Sans Regular", "Descrições, legendas, parágrafos", "15 a 18px"],
  ["Rótulo", "DM Mono, caixa-alta", "Nome do prato, preço, descritor, data", "11 a 13px, espaçamento aberto"],
];

export default function Page() {
  return (
    <Capitulo slug="tipografia" regra="Ashcroft nos títulos. DM Sans nos textos. DM Mono, em caixa-alta, nos detalhes: preços, rótulos e descritores.">
      <Bloco id="fontes" titulo="As três fontes" sub="As fontes são a voz visual da marca. Cada uma tem um papel; não troque os papéis.">
        <div className="fontes">
          {FONTES.map((f) => (
            <article className="fonte" key={f.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="especime" src={urlAtivo(`tipografia/tacito_tipografia_${f.slug}_especime_v1.png`)} alt={`Espécime da fonte ${f.nome}`} loading="lazy" />
              <div className="dentro">
                <span className="mono muted">{f.papel}</span>
                <h3>{f.nome}</h3>
                <p className="uso">{f.uso}</p>
                <p className="amostra-frase" style={f.estilo}>{f.frase}</p>
                <div className="pe">
                  <span className="muted">{f.meta}</span>
                  {f.acao}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Bloco>

      <Bloco id="hierarquia" titulo="Como combinar" sub="As três fontes juntas numa peça real: o cardápio.">
        <div className="combinar">
          <div className="peca">
            <p style={{ fontFamily: "var(--display)", fontSize: 30, lineHeight: 1.05, marginBottom: 14 }}>Pizzas assinadas</p>
            <p style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", color: "#980c14" }}>MARGHERITA</p>
            <p style={{ fontSize: 15, marginTop: 6, maxWidth: "38ch" }}>Molho de tomate pelati, fior di latte, folhas de manjericão fresco, parmesão e azeite.</p>
            <p style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.1em", marginTop: 8 }}>R$ 00</p>
          </div>
          <dl className="niveis">
            {NIVEIS.map(([nivel, fonte, uso, tam]) => (
              <div key={nivel}>
                <dt><span className="mono muted">{nivel}</span><b>{fonte}</b></dt>
                <dd>{uso}</dd>
                <dd className="muted">{tam}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p style={{ marginTop: 12 }}><Proposta /> <span className="muted" style={{ fontSize: 14 }}>Os tamanhos são ponto de partida, ainda não validados. O preço é um exemplo de formato, não um valor real.</span></p>
      </Bloco>

      <Bloco id="testar" titulo="Teste sua manchete" sub="Escreva o texto e veja como fica antes de aplicar.">
        <Testador />
      </Bloco>

      <Bloco id="instalar" titulo="Como instalar" sub="Leva menos de dois minutos.">
        <Instalar />
      </Bloco>
    </Capitulo>
  );
}
