import Carrossel from "@/components/Carrossel";
import { Bloco, Capitulo } from "@/components/ui";
import { urlAtivo } from "@/lib/brand";

export const metadata = { title: "Fotografia" };
const FACA = ["Luz quente e baixa, com sombras profundas", "Grão de filme e profundidade curta", "Pessoas implícitas: mãos, sombras, rostos cortados ou desfocados", "Pizza napoletana autêntica, em mesa real", "Movimento e imperfeição"];
const EVITE = ["Fundo branco de delivery", "Luz clínica, de estúdio", "Gente posando ou olhando para a câmera", "Queijo puxando encenado", "Filtro, HDR e cor saturada"];
const GUIA: [string, string, string][] = [
  ["Luz", "Quente e baixa", "A luz vem de dentro da cena: luminárias, velas, a boca do forno. Uma fonte só, de lado ou por trás. Não use flash direto nem luz branca de teto. O que não está iluminado fica no escuro, e tudo bem."],
  ["Sombra", "Chiaroscuro", "A sombra é metade da foto. Deixe áreas inteiras sem informação: é ali que o logo e o texto respiram depois. Não levante as sombras na edição para “mostrar tudo”."],
  ["Enquadramento", "Perto e cortado", "Chegue perto. Corte a pizza na borda do quadro, corte o braço, corte a taça. Prefira o detalhe ao plano geral. Quando abrir o plano, deixe a cena acontecer no fundo, vista de fora."],
  ["Foco e blur", "Profundidade curta e movimento", "Abertura grande (f/1.8 a f/2.8): um plano nítido, o resto desfocado. Borrão de movimento é bem-vindo, com obturador lento (1/15 a 1/30) em mãos que servem, gente que passa, a pá que entra no forno. O borrão conta que a casa está viva."],
  ["Pessoas", "Implícitas", "Mãos, costas, silhuetas, sombras na parede. Rosto só de perfil, cortado ou fora de foco. Ninguém posa, ninguém olha para a câmera, ninguém sorri para a foto."],
  ["Comida", "De verdade", "Pizza napoletana como sai do forno: borda alta, manchas de queimado, molho irregular. Mesa real, com migalha, farinha e guardanapo usado. Sem produção de comida, sem queijo puxando, sem vapor falso."],
  ["Cor", "A paleta da casa", "Marrons quase pretos, vinho, vermelho de tomate, tons de trigo. Evite azul e verde frios dominando o quadro. O vermelho aparece em um ponto, não na foto toda."],
  ["Textura", "Grão de filme", "Grão visível, como filme 35mm de ISO alto. Não aplique nitidez artificial, pele lisa nem filtro de aplicativo. Entregue as fotos com tratamento leve."],
];

export default function Page() {
  return (
    <Capitulo slug="fotografia" regra="Luz baixa e quente, pessoas implícitas, pizza de verdade em mesa real. Ninguém posa.">
      <Bloco id="linguagem" titulo="A linguagem" sub="As pranchas de direção da identidade. Passe para o lado para ver todas.">
        <Carrossel rotulo="Pranchas de linguagem fotográfica"
          itens={[1, 2, 3, 4, 5, 6, 7].map((i) => ({ src: urlAtivo(`prev/fotografia_0${i}.jpg`), alt: `Prancha de linguagem fotográfica ${i} de 7` }))} />
        <p className="aviso" style={{ marginTop: 16 }}>
          <b>Estas imagens são referência de direção.</b> Elas mostram o clima a buscar, mas a origem e a licença de cada foto ainda não foram confirmadas. Não publique nem imprima nenhuma delas. Para peças reais, fotografe na casa ou gere imagens novas seguindo o guia abaixo.
        </p>
      </Bloco>
      <Bloco id="guia" titulo="Guia para quem fotografa" sub="Oito decisões que fazem uma foto parecer Tácito. Entregue esta página ao fotógrafo antes da sessão.">
        <div className="guia">
          {GUIA.map(([rot, tit, txt]) => (
            <div key={rot}>
              <span className="mono muted">{rot}</span>
              <h3>{tit}</h3>
              <p>{txt}</p>
            </div>
          ))}
        </div>
      </Bloco>
      <Bloco id="faca-evite" titulo="Faça e evite">
        <div className="duas">
          <div><span className="mono muted">Faça</span><ul style={{ paddingLeft: 18, marginTop: 10, display: "grid", gap: 8 }}>{FACA.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><span className="mono muted">Evite</span><ul style={{ paddingLeft: 18, marginTop: 10, display: "grid", gap: 8, color: "var(--muted)" }}>{EVITE.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </Bloco>
    </Capitulo>
  );
}
