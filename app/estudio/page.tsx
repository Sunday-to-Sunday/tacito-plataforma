import { Bloco, Capitulo } from "@/components/ui";

export const metadata = { title: "Estúdio Tácito" };

export default function Page() {
  return (
    <Capitulo slug="estudio" regra="Crie grafismos, ilustrações e padronagens com o traço da marca. As cores e o logo já são os oficiais.">
      <Bloco id="criar" titulo="Ateliê" sub="Gere um grafismo, polvilhe grãos de farinha, escolha uma ilustração ou desenhe com a bisnaga. Depois baixe em PNG ou SVG, ou grave um vídeo do desenho.">
        <p style={{ marginBottom: 12 }}>
          <a className="btn" href="/estudio/app" target="_blank" rel="noreferrer">Abrir em tela cheia ↗</a>
        </p>
        <iframe className="atelie" src="/estudio/app" title="Tácito Studio" allow="clipboard-write" />
      </Bloco>
      <Bloco id="dicas" titulo="Para começar">
        <div className="prosa">
          <ul>
            <li><b>Folha:</b> escolha o formato (post, story, A4, caixa de pizza) e a combinação de papel e tinta da marca.</li>
            <li><b>Grafismo:</b> clique em “Gerar” e sorteie até gostar. Ajuste tamanho dos laços e densidade.</li>
            <li><b>Logo na folha:</b> ligue na aba Folha. Ele sai no PNG, no SVG e nos vídeos.</li>
            <li>No celular, use “Abrir em tela cheia”.</li>
          </ul>
        </div>
      </Bloco>
    </Capitulo>
  );
}
