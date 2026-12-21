import Copiar from "@/components/Copiar";
import { Bloco, Capitulo } from "@/components/ui";
import { PROMPT_FOTO, PROMPT_LEGENDA, RESUMO_MD } from "@/lib/ia";

export const metadata = { title: "Arquivos para IA" };
const Caixa = ({ texto }: { texto: string }) => (
  <pre style={{ whiteSpace: "pre-wrap", border: "1px solid var(--line)", padding: 16, fontFamily: "var(--mono)", fontSize: 13, lineHeight: 1.6, maxHeight: 360, overflow: "auto", maxWidth: "80ch" }} tabIndex={0}>{texto}</pre>
);
export default function Page() {
  return (
    <Capitulo slug="ia" regra="A IA escreve e compõe dentro das regras. Ela não desenha o logo: o logo é sempre o arquivo oficial.">
      <Bloco id="resumo" titulo="Resumo da marca" sub="Cole no início da conversa com qualquer assistente (ChatGPT, Claude, Gemini) antes de pedir uma peça ou um texto.">
        <div className="linha" style={{ marginBottom: 12 }}>
          <Copiar texto={RESUMO_MD} rotulo="Copiar resumo" className="btn cheio" />
          <a className="btn" href={`data:text/markdown;charset=utf-8,${encodeURIComponent(RESUMO_MD)}`} download="tacito_marca_resumo.md">Baixar .md</a>
        </div>
        <Caixa texto={RESUMO_MD} />
      </Bloco>
      <Bloco id="foto" titulo="Prompt de fotografia" sub="Para gerar imagens no clima da marca. Revise o resultado: a IA erra mãos, comida e textos.">
        <div className="linha" style={{ marginBottom: 12 }}><Copiar texto={PROMPT_FOTO} rotulo="Copiar prompt" className="btn" /></div>
        <Caixa texto={PROMPT_FOTO} />
      </Bloco>
      <Bloco id="legenda" titulo="Prompt de legenda" sub="Para textos de rede social na voz da casa.">
        <div className="linha" style={{ marginBottom: 12 }}><Copiar texto={PROMPT_LEGENDA} rotulo="Copiar prompt" className="btn" /></div>
        <Caixa texto={PROMPT_LEGENDA} />
      </Bloco>
    </Capitulo>
  );
}
