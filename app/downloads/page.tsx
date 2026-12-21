import { Dicionario, Inventario, Mandar } from "@/components/Downloads";
import { Bloco, Capitulo } from "@/components/ui";
import { ATIVOS } from "@/lib/brand";

export const metadata = { title: "Downloads" };
export default function Page() {
  const n = ATIVOS.reduce((s, a) => s + a.arquivos.length, 0);
  return (
    <Capitulo slug="downloads" regra="PNG para redes e apresentações. SVG para gráfica e site. Na dúvida, baixe o kit completo.">
      <Bloco id="kit" titulo="Kit completo" sub={`Todos os arquivos que existem hoje, num ZIP só: ${ATIVOS.length} itens, ${n} arquivos.`}>
        <a className="btn cheio" href="/api/kit?pacote=completo">Baixar o kit completo (ZIP)</a>
      </Bloco>
      <Bloco id="mandar" titulo="O que mandar para quem" sub="Escolha o destinatário. A plataforma monta o pacote e a mensagem.">
        <Mandar />
      </Bloco>
      <Bloco id="arquivos" titulo="Todos os arquivos" sub="Inventário completo, com filtro por tipo.">
        <Inventario />
      </Bloco>
      <Bloco id="dicionario" titulo="Dicionário de arquivos" sub="O que significa cada sigla, em português simples.">
        <Dicionario />
      </Bloco>
    </Capitulo>
  );
}
