import Carrossel from "@/components/Carrossel";
import { FerramentaFaixa, FerramentaFrase } from "@/components/FerramentasKV";
import { Bloco, Capitulo } from "@/components/ui";
import { ATIVOS, urlAtivo } from "@/lib/brand";

export const metadata = { title: "Key visuals" };
export default function Page() {
  const kvs = ATIVOS.filter((a) => a.categoria === "Key visual");
  const figma = process.env.FIGMA_KV_URL;
  return (
    <Capitulo slug="key-visuals" regra="Os key visuals são modelo de composição. Para uma peça nova, parta de um deles em vez de começar do zero.">
      <Bloco id="pecas" titulo="As seis peças-mãe" sub="Mostram como logo, cor, tipografia, foto e grafismo se combinam. Passe para o lado e baixe a que precisar.">
        <Carrossel rotulo="Key visuals"
          itens={kvs.map((a) => ({ src: urlAtivo(a.previa!), alt: a.nome, titulo: a.nome.replace("Key visual · ", ""), baixar: urlAtivo(a.arquivos[0].caminho, true), formato: "PNG" }))} />
        <p className="aviso" style={{ marginTop: 16 }}>Os textos, preços e fotos dentro dos key visuals são ilustrativos. Antes de publicar uma peça derivada, troque pelo conteúdo real e por fotos próprias.</p>
      </Bloco>

      <Bloco id="frase" titulo="Crie com a sua frase" sub="O key visual “O silêncio” como ferramenta: escreva outra frase, troque as cores e baixe a imagem.">
        <FerramentaFrase />
      </Bloco>

      <Bloco id="faixa" titulo="Crie uma faixa de palavras" sub="O key visual “Faixa Tácito” como ferramenta: troque a palavra, o tamanho e o fundo, por cor ou por foto.">
        <FerramentaFaixa />
      </Bloco>

      <Bloco id="editavel" titulo="Arquivo editável" sub="Para quem trabalha no Figma: os key visuals em camadas, prontos para duplicar e adaptar.">
        {figma ? (
          <div className="cta" style={{ marginTop: 0 }}>
            <b>Acesse no Figma o arquivo editável</b>
            <a className="btn cheio" href={figma} target="_blank" rel="noreferrer">Abrir no Figma ↗</a>
          </div>
        ) : (
          <p className="muted">O link do arquivo editável ainda não foi configurado.</p>
        )}
        <p className="muted" style={{ fontSize: 14, marginTop: 12, maxWidth: "64ch" }}>No Figma, use “Duplicar para os seus rascunhos” antes de editar, para não alterar o arquivo original da marca. Instale a fonte Ashcroft antes de abrir.</p>
      </Bloco>
    </Capitulo>
  );
}
