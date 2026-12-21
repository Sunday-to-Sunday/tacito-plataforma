import Assinaturas from "@/components/Assinaturas";
import LogoPlayground from "@/components/LogoPlayground";
import { Bloco, Capitulo, Proposta } from "@/components/ui";
import { CORES, LOGO_SOBRE, urlAtivo } from "@/lib/brand";

export const metadata = { title: "Logo" };
const ERROS: { nome: string; estilo: React.CSSProperties; fundo?: string; arq?: string }[] = [
  { nome: "Não esticar nem achatar", estilo: { transform: "scaleX(1.5)" } },
  { nome: "Não inclinar nem girar", estilo: { transform: "rotate(-14deg)" } },
  { nome: "Não trocar a cor por uma fora da paleta", estilo: { filter: "hue-rotate(200deg)" } },
  { nome: "Não aplicar sombra, brilho ou contorno", estilo: { filter: "drop-shadow(4px 6px 0 #000)" } },
  { nome: "Não usar o logo Vino sobre fundo escuro", estilo: {}, arq: "logo/tacito_logo_vertical_vino_v1.svg" },
  { nome: "Não colocar o logo dentro de uma caixa", estilo: { background: "#fff", padding: 14 } },
];

export default function Page() {
  return (
    <Capitulo slug="logo" regra="Logo vermelho (Pomodoro) sobre fundo escuro. Logo Vino sobre fundo claro. Nunca redesenhe: baixe o arquivo.">
      <Bloco id="playground" titulo="Teste antes de usar" sub="Escolha o fundo e a plataforma mostra a versão correta do logo para ele.">
        <LogoPlayground />
      </Bloco>

      <Bloco id="baixar" titulo="As assinaturas" sub="Sete versões, cada uma para um tipo de espaço. Escolha a versão pelo espaço e a cor pelo fundo.">
        <Assinaturas />
        <figure style={{ margin: "18px 0 0", alignItems: "center" }} className="duas completa">
          <div style={{ background: "var(--fior)", border: "1px solid var(--line)", padding: "10%", display: "grid", placeItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={urlAtivo("logo/tacito_logo_completa_pomodoro_v1.svg")} alt="Assinatura completa da Tácito, com descritor, ano, frase e cidade" loading="lazy" />
          </div>
          <figcaption className="prosa">
            <h3>Assinatura completa</h3>
            <p className="muted">A versão mais extensa, com descritor, ano, a frase “Pizza para quem não se satisfaz com o comum”, cidade e handle. Para vitrine, sacola e parede.</p>
            <p className="aviso" style={{ marginTop: 10 }}><b>Download em espera.</b> O arquivo oficial desta versão está com “SIGANTURE” no lugar de “SIGNATURE”. Ela volta para os downloads assim que o desenho for corrigido.</p>
          </figcaption>
        </figure>
      </Bloco>

      <Bloco id="fundos" titulo="A versão certa para cada fundo" sub="As seis combinações definidas na identidade.">
        <div className="grade">
          {CORES.filter((c) => c.id !== "pomodoro").map((c) => (
            <figure key={c.id} style={{ margin: 0 }}>
              <div style={{ background: c.hex, aspectRatio: "16/10", display: "grid", placeItems: "center", border: "1px solid var(--line)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={urlAtivo(`logo/tacito_logo_vertical_${LOGO_SOBRE[c.id]}_v1.svg`)} alt="" style={{ width: "42%" }} loading="lazy" />
              </div>
              <figcaption style={{ fontSize: 14, marginTop: 8 }}>
                Sobre {c.nome}: logo {LOGO_SOBRE[c.id] === "pomodoro" ? "Pomodoro" : "Vino"}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="muted" style={{ fontSize: 14, marginTop: 14, maxWidth: "64ch" }}>
          O logo Pomodoro sobre San Marzano é uma combinação tom sobre tom, de baixo contraste. Use em peças grandes e de impacto, não em tamanhos pequenos.
        </p>
      </Bloco>

      <Bloco id="protecao" titulo="Área de proteção e tamanho mínimo" sub="Área de proteção é o espaço vazio que sobra em volta do logo para ele respirar. Tamanho mínimo é o menor tamanho em que ele ainda se lê.">
        <p style={{ marginBottom: 14 }}><Proposta /> <span className="muted" style={{ fontSize: 14 }}>Estes valores ainda não estão na identidade oficial. São uma sugestão de trabalho até serem validados.</span></p>
        <div className="duas">
          <div style={{ background: "var(--fior)", border: "1px solid var(--line)", padding: "12%", display: "grid", placeItems: "center" }}>
            <div style={{ outline: "1px dashed #980c14", outlineOffset: "calc(2.2vw + 10px)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urlAtivo("logo/tacito_logo_vertical_vino_v1.svg")} alt="Logo com área de proteção indicada por linha tracejada" style={{ width: 200 }} />
            </div>
          </div>
          <div className="prosa">
            <p><b>Respiro:</b> deixe em volta do logo, no mínimo, a altura da letra T da assinatura. Nada entra nessa área: nem texto, nem borda, nem foto com detalhe.</p>
            <p><b>Tamanho mínimo em tela:</b> 96px de largura na versão vertical. Abaixo disso, use só a assinatura, até 56px.</p>
            <p><b>Tamanho mínimo impresso:</b> 25mm de largura na versão vertical.</p>
            <div className="linha" style={{ alignItems: "flex-end", marginTop: 14, border: "1px solid var(--line)", padding: 16 }}>
              {[160, 120, 96].map((w) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={w} src={urlAtivo("logo/tacito_logo_vertical_vino_v1.svg")} alt={`Logo a ${w}px`} style={{ width: w }} />
              ))}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urlAtivo("logo/tacito_logo_wordmark_vino_v1.svg")} alt="Assinatura a 56px" style={{ width: 56 }} />
            </div>
            <p className="muted" style={{ fontSize: 13 }}>Tamanhos reais em tela: 160, 120 e 96px (vertical) e 56px (só assinatura).</p>
          </div>
        </div>
      </Bloco>

      <Bloco id="nao" titulo="O que não fazer" sub="Seis erros comuns. Se a peça pede algum deles, o problema está na peça, não no logo.">
        <p style={{ marginBottom: 14 }}><Proposta /></p>
        <div className="grade">
          {ERROS.map((e) => (
            <figure key={e.nome} style={{ margin: 0 }}>
              <div style={{ background: "var(--carbone)", border: "1px solid var(--line)", aspectRatio: "16/10", display: "grid", placeItems: "center", overflow: "hidden", position: "relative" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={urlAtivo(e.arq ?? "logo/tacito_logo_vertical_pomodoro_v1.svg")} alt="" style={{ width: "40%", ...e.estilo }} loading="lazy" />
                <span aria-hidden style={{ position: "absolute", top: 10, right: 12, color: "var(--fior)", fontSize: 20 }}>✕</span>
              </div>
              <figcaption style={{ fontSize: 14, marginTop: 8 }}>{e.nome}</figcaption>
            </figure>
          ))}
        </div>
      </Bloco>
    </Capitulo>
  );
}
