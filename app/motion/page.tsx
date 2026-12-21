import { Bloco, Capitulo, Pendente, Proposta } from "@/components/ui";

export const metadata = { title: "Motion" };
export default function Page() {
  return (
    <Capitulo slug="motion" regra="O movimento da Tácito é lento e contínuo, como uma assinatura sendo escrita. Nada pisca, quica ou gira.">
      <Bloco id="arquivos" titulo="Animações da marca">
        <div className="grade larga">
          <Pendente titulo="Animação do logo">A assinatura sendo escrita a pincel. Existe o roteiro em quadros, mas o arquivo de vídeo ainda não foi exportado. Quando existir, toca aqui e fica disponível em MP4 e GIF.</Pendente>
          <Pendente titulo="Animação do grafismo e da paleta">Fios que se desenham e a paleta em rolagem. Aguardando os arquivos finais.</Pendente>
        </div>
      </Bloco>
      <Bloco id="principios" titulo="Princípios">
        <p style={{ marginBottom: 12 }}><Proposta /></p>
        <div className="prosa">
          <ul>
            <li><b>Tempo:</b> entradas entre 0,6 e 1,2 segundo. A marca não tem pressa.</li>
            <li><b>Curva:</b> começa devagar, termina devagar. Sem aceleração brusca.</li>
            <li><b>Entrada:</b> o traço se desenha da esquerda para a direita, como na escrita.</li>
            <li><b>Saída:</b> corte seco ou esmaecer. Nunca encolher, girar ou voar para fora.</li>
            <li><b>Nunca animar:</b> a proporção do logo, a cor do logo no meio do movimento, e o descritor letra por letra.</li>
          </ul>
        </div>
      </Bloco>
    </Capitulo>
  );
}
