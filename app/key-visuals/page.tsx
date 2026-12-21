import Carrossel from "@/components/Carrossel";
import { Bloco, Capitulo } from "@/components/ui";
import { ATIVOS, urlAtivo } from "@/lib/brand";

export const metadata = { title: "Key visuals" };
export default function Page() {
  const kvs = ATIVOS.filter((a) => a.categoria === "Key visual");
  return (
    <Capitulo slug="key-visuals" regra="Os key visuals são modelo de composição. Para uma peça nova, parta de um deles em vez de começar do zero.">
      <Bloco id="pecas" titulo="As seis peças-mãe" sub="Mostram como logo, cor, tipografia, foto e grafismo se combinam. Passe para o lado e baixe a que precisar.">
        <Carrossel rotulo="Key visuals"
          itens={kvs.map((a) => ({ src: urlAtivo(a.previa!), alt: a.nome, titulo: a.nome.replace("Key visual · ", ""), baixar: urlAtivo(a.arquivos[0].caminho, true), formato: "PNG" }))} />
        <p className="aviso" style={{ marginTop: 16 }}>Os textos, preços e fotos dentro dos key visuals são ilustrativos. Antes de publicar uma peça derivada, troque pelo conteúdo real e por fotos próprias.</p>
      </Bloco>
    </Capitulo>
  );
}
