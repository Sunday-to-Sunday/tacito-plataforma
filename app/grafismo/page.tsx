import Link from "next/link";
import { Bloco, Capitulo, CardAtivo, Pendente, Proposta } from "@/components/ui";
import { ATIVOS } from "@/lib/brand";

export const metadata = { title: "Grafismo" };
export default function Page() {
  return (
    <Capitulo slug="grafismo" regra="O fio é Vino sobre Carbone, fino e discreto. Ele é fundo: nunca compete com o logo ou com o texto.">
      <Bloco id="sistema" titulo="Como funciona" sub="Dois elementos gráficos formam o sistema.">
        <div className="prosa">
          <p><b>Os fios.</b> Linhas orgânicas finas, cor de vinho sobre Carbone, como fios de molho desenhados à mão. São quase da cor do fundo: percebe-se mais do que se vê.</p>
          <p><b>A assinatura cortada.</b> O logo em tamanho gigante, sangrando para fora da peça. Aparece nos key visuals como elemento gráfico, não como assinatura.</p>
        </div>
        <p style={{ marginTop: 16 }}><Link className="btn cheio" href="/estudio">Gerar um grafismo novo no Estúdio →</Link></p>
      </Bloco>
      <Bloco id="baixar" titulo="Grafismos prontos" sub="Três composições oficiais. PNG já vem sobre Carbone; SVG vem só o fio, com fundo transparente.">
        <div className="grade larga">{ATIVOS.filter((a) => a.categoria === "Grafismo").map((a) => <CardAtivo key={a.id} a={a} />)}</div>
        <div style={{ marginTop: 16 }}>
          <Pendente titulo="Grafismos 04 e 05">Os dois últimos grafismos da apresentação estão vazios no arquivo de origem. Entram aqui quando forem exportados.</Pendente>
        </div>
      </Bloco>
      <Bloco id="ilustracoes" titulo="Ilustrações" sub="Desenho a pincel, no mesmo traço do logo. A primeira vem da identidade; as outras quatro foram feitas no Estúdio Tácito.">
        <div className="grade">{ATIVOS.filter((a) => a.categoria === "Ilustração").map((a) => <CardAtivo key={a.id} a={a} />)}</div>
        <div className="cta">
          <b>Quer criar mais ilustrações como essas?</b>
          <Link className="btn cheio" href="/estudio">Abrir o Estúdio Tácito →</Link>
        </div>
      </Bloco>
      <Bloco id="regras" titulo="Regras de uso">
        <p style={{ marginBottom: 12 }}><Proposta /></p>
        <div className="prosa">
          <ul>
            <li><b>Cor:</b> fio Vino sobre Carbone. Não use o fio em Pomodoro: ele vira ruído.</li>
            <li><b>Escala:</b> o fio atravessa a peça de ponta a ponta. Não reduza a um detalhe de canto.</li>
            <li><b>Respiro:</b> deixe área lisa para o logo e para o texto. Se o fio passa por trás do texto, afaste ou gere outra variação.</li>
            <li><b>Quantidade:</b> um grafismo por peça. Não combine com foto no mesmo plano.</li>
          </ul>
        </div>
      </Bloco>
    </Capitulo>
  );
}
