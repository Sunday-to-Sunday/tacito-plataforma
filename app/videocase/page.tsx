import { Bloco, Capitulo, Pendente } from "@/components/ui";

export const metadata = { title: "Videocase" };
export default function Page() {
  return (
    <Capitulo slug="videocase">
      <Bloco id="video" titulo="O vídeo da identidade" sub="O case em vídeo: do conceito à marca aplicada.">
        <Pendente titulo="Videocase em produção">O vídeo ainda não foi finalizado. Quando estiver pronto, toca aqui em destaque e fica disponível para baixar em três versões: completa, curta para redes e vertical para story, cada uma com duração, resolução e tamanho do arquivo indicados antes do clique.</Pendente>
      </Bloco>
    </Capitulo>
  );
}
