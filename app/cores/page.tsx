import Copiar from "@/components/Copiar";
import { Bloco, Capitulo, Proposta } from "@/components/ui";
import { CORES, cmykReferencia, contraste, cor, hexToRgb } from "@/lib/brand";

export const metadata = { title: "Cores" };
const PARES: [string, string][] = [
  ["fior-di-latte", "carbone"], ["fior-di-latte", "vino"], ["fior-di-latte", "san-marzano"], ["semola", "carbone"], ["semola", "vino"],
  ["pomodoro", "carbone"], ["pomodoro", "vino"], ["carbone", "fior-di-latte"], ["vino", "fior-di-latte"], ["carbone", "semola"],
  ["vino", "semola"], ["carbone", "crosta"], ["pomodoro", "san-marzano"], ["pomodoro", "fior-di-latte"], ["vino", "carbone"],
];
const nota = (r: number) => (r >= 4.5 ? "Texto de qualquer tamanho" : r >= 3 ? "Só títulos grandes e logo" : "Só grafismo, nunca texto");

export default function Page() {
  return (
    <Capitulo slug="cores" regra="Fundos escuros (Carbone, Vino) com texto Fior di Latte. O vermelho Pomodoro aparece uma vez por peça.">
      <Bloco id="paleta" titulo="As sete cores" sub="Clique em um código para copiar. HEX é para tela e Canva. CMYK é para gráfica.">
        <div className="grade">
          {CORES.map((c) => {
            const [r, g, b] = hexToRgb(c.hex);
            const cmyk = cmykReferencia(c.hex).join(", ");
            return (
              <article className="cor" key={c.id} id={c.id}>
                <div className="tom" style={{ background: c.hex, color: c.clara ? "#2e120e" : "#ebe7db" }}>{c.nome}</div>
                <div className="dados">
                  <p className="muted">{c.papel}</p>
                  <div className="codigo"><span>HEX {c.hex}</span><Copiar texto={c.hex} /></div>
                  <div className="codigo"><span>RGB {r}, {g}, {b}</span><Copiar texto={`${r}, ${g}, ${b}`} /></div>
                  <div className="codigo"><span>CMYK {cmyk}</span><Copiar texto={cmyk} /></div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="aviso" style={{ marginTop: 18 }}>
          <b>Sobre o CMYK:</b> os valores acima são uma conversão matemática de referência, calculada a partir do HEX. Não são uma especificação de gráfica. Antes de imprimir, peça uma prova de cor e valide com quem assina a identidade. A Tácito ainda não tem Pantone definido.
        </p>
      </Bloco>

      <Bloco id="papeis" titulo="Quanto usar de cada uma" sub="A marca é escura e quente. O vermelho é tempero, não base.">
        <p style={{ marginBottom: 14 }}><Proposta /></p>
        <div style={{ display: "flex", height: 72, border: "1px solid var(--line)" }} role="img" aria-label="Proporção sugerida: Carbone 50%, Fior di Latte 20%, Vino 12%, Semola 8%, San Marzano 4%, Crosta 3%, Pomodoro 3%">
          {[["carbone", 50], ["fior-di-latte", 20], ["vino", 12], ["semola", 8], ["san-marzano", 4], ["crosta", 3], ["pomodoro", 3]].map(([id, p]) => (
            <div key={id} style={{ background: cor(id as string).hex, width: `${p}%` }} title={`${cor(id as string).nome} ${p}%`} />
          ))}
        </div>
        <p className="muted" style={{ fontSize: 14, marginTop: 10, maxWidth: "64ch" }}>Carbone domina. Fior di Latte carrega o texto e as peças claras. Vino e Semola apoiam. San Marzano, Crosta e Pomodoro entram em pequenas doses.</p>
      </Bloco>

      <Bloco id="contraste" titulo="Combinações de texto e fundo" sub="Contraste medido pela regra de acessibilidade WCAG. Quanto maior o número, mais fácil de ler.">
        <div className="grade">
          {PARES.map(([t, f]) => {
            const r = contraste(cor(t).hex, cor(f).hex);
            return (
              <div className="par" key={t + f} style={{ background: cor(f).hex, color: cor(t).hex }}>
                <b>Tácito</b>
                <span>{cor(t).nome} sobre {cor(f).nome}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{r.toFixed(1)}:1 · {nota(r)}</span>
              </div>
            );
          })}
        </div>
      </Bloco>
    </Capitulo>
  );
}
