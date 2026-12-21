import { Bloco, Capitulo } from "@/components/ui";
import { urlAtivo } from "@/lib/brand";

export const metadata = { title: "Fotografia" };
const FACA = ["Luz quente e baixa, com sombras profundas", "Grão de filme e profundidade curta", "Pessoas implícitas: mãos, sombras, rostos cortados ou desfocados", "Pizza napoletana autêntica, em mesa real", "Movimento e imperfeição"];
const EVITE = ["Fundo branco de delivery", "Luz clínica, de estúdio", "Gente posando ou olhando para a câmera", "Queijo puxando encenado", "Filtro, HDR e cor saturada"];

export default function Page() {
  return (
    <Capitulo slug="fotografia" regra="Luz baixa e quente, pessoas implícitas, pizza de verdade em mesa real. Ninguém posa.">
      <Bloco id="linguagem" titulo="A linguagem" sub="As pranchas de direção da identidade.">
        <div className="grade larga">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={urlAtivo(`prev/fotografia_0${i}.jpg`)} alt={`Prancha de linguagem fotográfica ${i}`} loading="lazy" style={{ border: "1px solid var(--line)" }} />
          ))}
        </div>
        <p className="aviso" style={{ marginTop: 16 }}>
          <b>Estas imagens são referência de direção.</b> Elas mostram o clima a buscar, mas a origem e a licença de cada foto ainda não foram confirmadas. Não publique nem imprima nenhuma delas. Para peças reais, fotografe na casa ou gere imagens novas seguindo as regras abaixo.
        </p>
      </Bloco>
      <Bloco id="faca-evite" titulo="Faça e evite">
        <div className="duas">
          <div><span className="mono muted">Faça</span><ul style={{ paddingLeft: 18, marginTop: 10, display: "grid", gap: 8 }}>{FACA.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><span className="mono muted">Evite</span><ul style={{ paddingLeft: 18, marginTop: 10, display: "grid", gap: 8, color: "var(--muted)" }}>{EVITE.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </Bloco>
      <Bloco id="direcao" titulo="Para quem vai fotografar" sub="Um roteiro curto para entregar ao fotógrafo.">
        <div className="prosa">
          <ul>
            <li>Fotografe à noite ou com a casa escurecida. A luz vem das luminárias e do forno.</li>
            <li>Chegue perto: mãos na massa, a borda da pizza, a taça. O rosto fica fora do quadro ou fora de foco.</li>
            <li>Deixe a mesa como ela é: migalhas, farinha, guardanapo usado.</li>
            <li>Entregue as fotos sem tratamento pesado. Grão é bem-vindo; pele lisa e brilho artificial, não.</li>
          </ul>
        </div>
      </Bloco>
    </Capitulo>
  );
}
