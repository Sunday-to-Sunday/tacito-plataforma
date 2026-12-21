import { Bloco, Capitulo } from "@/components/ui";

export const metadata = { title: "Referências" };
const REFS: [string, string, string][] = [
  ["Central da Marca POV Pocket (Verso)", "https://verso.company/povpocket/", "Entrada por tarefa, “O que mandar para quem” e o dicionário de arquivos."],
  ["Manual Ordo 360", "https://manuais.tec.capital/manual/ordo-360", "Versão e data visíveis, download ao lado de cada versão e o selo de proposta."],
  ["Portal Orbelo (@soni.axion)", "https://www.instagram.com/reels/DhEt0U1Inc7/", "O playground de fundos e o tamanho mínimo em escala real."],
  ["James Cannella", "https://www.jamescannella.com/services/brand-guidelines", "O critério de funcionar no meio da tarefa e os arquivos para IA."],
  ["Dropbox Brand", "https://brand.dropbox.com", "Uma frase-tese abrindo cada capítulo."],
  ["Uber Brand", "https://brand.uber.com", "Nomes de arquivo padronizados."],
  ["Crustology", "https://crustology.pizza/style-guide", "Um papel e um limite para cada cor; a lista do que nunca fazer."],
  ["Port & Pie", "https://dekebowman.com/port-and-pie/brand/", "Logo, regra de uso e download no mesmo cartão."],
];
export default function Page() {
  return (
    <Capitulo slug="referencias">
      <Bloco id="refs" titulo="O que foi aproveitado de cada referência" sub="Nenhum layout, texto ou identidade foi copiado. O que veio de cada uma foi a ideia de funcionamento.">
        <div className="rolagem"><table>
          <thead><tr><th>Referência</th><th>O que inspirou</th></tr></thead>
          <tbody>{REFS.map(([n, u, o]) => <tr key={n}><td><a href={u} target="_blank" rel="noreferrer">{n} ↗</a></td><td className="muted">{o}</td></tr>)}</tbody>
        </table></div>
      </Bloco>
      <Bloco id="creditos" titulo="Créditos">
        <div className="prosa">
          <p>Identidade visual: Sunday to Sunday. Cliente: Tácito. Dezembro de 2026.</p>
          <p className="muted">Fonte Aschcroft: Peregrin Studio. DM Sans e DM Mono: Colophon Foundry, distribuídas pelo Google Fonts.</p>
        </div>
      </Bloco>
    </Capitulo>
  );
}
