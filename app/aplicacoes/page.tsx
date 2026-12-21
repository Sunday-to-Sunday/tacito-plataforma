import Carrossel from "@/components/Carrossel";
import { Bloco, Capitulo } from "@/components/ui";
import { ATIVOS, urlAtivo } from "@/lib/brand";

export const metadata = { title: "Aplicações" };
export default function Page() {
  const apps = ATIVOS.filter((a) => a.categoria === "Aplicação");
  return (
    <Capitulo slug="aplicacoes" regra="Mockup é simulação para apresentar e aprovar uma ideia. Não é arquivo de produção.">
      <Bloco id="mockups" titulo="A marca no mundo real" sub={`${apps.length} aplicações: da fachada à nota fiscal. Passe para o lado e baixe a imagem que precisar.`}>
        <Carrossel rotulo="Aplicações da marca"
          itens={apps.map((a) => ({ src: urlAtivo(a.previa!), alt: a.nome, titulo: a.nome.replace("Aplicação · ", ""), baixar: urlAtivo(a.arquivos[0].caminho, true), formato: "JPG" }))} />
        <p className="aviso" style={{ marginTop: 16 }}>As imagens são simulações. Para produzir qualquer uma destas peças, use os arquivos de logo, cor e grafismo dos outros capítulos e peça uma prova ao fornecedor.</p>
      </Bloco>
    </Capitulo>
  );
}
