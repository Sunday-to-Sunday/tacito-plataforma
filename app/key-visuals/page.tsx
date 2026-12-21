import { Bloco, Capitulo, CardAtivo } from "@/components/ui";
import { ATIVOS } from "@/lib/brand";

export const metadata = { title: "Key visuals" };
export default function Page() {
  return (
    <Capitulo slug="key-visuals" regra="Os key visuals são modelo de composição. Para uma peça nova, parta de um deles em vez de começar do zero.">
      <Bloco id="pecas" titulo="As seis peças-mãe" sub="Mostram como logo, cor, tipografia, foto e grafismo se combinam.">
        <div className="grade larga">{ATIVOS.filter((a) => a.categoria === "Key visual").map((a) => <CardAtivo key={a.id} a={a} />)}</div>
        <p className="aviso" style={{ marginTop: 16 }}>Os textos, preços e fotos dentro dos key visuals são ilustrativos. Antes de publicar uma peça derivada, troque pelo conteúdo real e por fotos próprias.</p>
      </Bloco>
    </Capitulo>
  );
}
