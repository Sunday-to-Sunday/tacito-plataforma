import Link from "next/link";
import { Bloco, Capitulo, Pendente } from "@/components/ui";

export const metadata = { title: "Aplicações" };
const ITENS = ["Fachada e sinalização", "Caixa de pizza e embalagens", "Cardápio impresso", "Papelaria e cartão", "Posts e stories", "Uniforme e enxoval"];
export default function Page() {
  return (
    <Capitulo slug="aplicacoes" regra="Mockup é simulação para aprovar uma ideia. Não é arquivo de produção.">
      <Bloco id="mockups" titulo="A marca no mundo real" sub="Os mockups são feitos a partir dos elementos oficiais.">
        <div className="grade">{ITENS.map((i) => <Pendente key={i} titulo={i}>Mockup ainda não produzido.</Pendente>)}</div>
        <p style={{ marginTop: 20 }} className="muted">Enquanto os mockups não chegam, dá para montar peças simples no <Link href="/estudio">Estúdio Tácito</Link> e ver as composições de referência em <Link href="/key-visuals">Key visuals</Link>.</p>
      </Bloco>
    </Capitulo>
  );
}
