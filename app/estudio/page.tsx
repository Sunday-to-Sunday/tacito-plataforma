import { Bloco, Capitulo } from "@/components/ui";
import Estudio from "@/components/Estudio";

export const metadata = { title: "Estúdio Tácito" };

export default function Page() {
  return (
    <Capitulo slug="estudio" regra="O Estúdio só usa cores, fontes e logo oficiais. Se algo sair da regra, ele avisa e sugere a correção.">
      <Bloco id="criar" titulo="Criar uma peça" sub="Escolha um modelo pronto ou ajuste os controles. A peça aparece na hora e sai no tamanho certo para postar ou imprimir.">
        <Estudio />
      </Bloco>
      <Bloco id="pendente" titulo="O que ainda não está aqui" sub="O Estúdio está na primeira versão. Estes itens entram nas próximas.">
        <div className="prosa">
          <ul>
            <li><b>Biblioteca de ilustrações para combinar.</b> Hoje o Estúdio compõe com fios, logo e frase. As ilustrações da marca ainda são baixadas em Downloads.</li>
            <li><b>Exportação em PDF.</b> Para a gráfica, por enquanto exporte o SVG ou o PNG em A4.</li>
            <li><b>Fonte Aschcroft.</b> A fonte de títulos ainda não está disponível aqui. As frases usam DM Sans ou DM Mono.</li>
          </ul>
        </div>
      </Bloco>
    </Capitulo>
  );
}
