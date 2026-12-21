import { Bloco, Capitulo } from "@/components/ui";

export const metadata = { title: "Conceito" };
const SIM = ["Discreta", "Precisa", "Artesanal", "Contemporânea"];
const NAO = ["Extrovertida", "Tradicional", "Massificada", "Improvisada", "Industrial", "Autopromocional", "Ostentosa", "Complicada", "Distante"];

export default function Page() {
  return (
    <Capitulo slug="conceito" regra="Na dúvida entre mostrar mais ou menos, a Tácito mostra menos.">
      <Bloco id="o-que-e" titulo="O que é a Tácito">
        <div className="prosa">
          <p>A Tácito é uma pizzaria contemporânea em fase de lançamento. Uma casa pequena, de produção limitada, criada por quem sempre trabalhou sozinho e em silêncio.</p>
          <p>O nome vem dessa experiência: o que se espera do produto está implícito, não precisa ser explicado. Do latim <i>tacitus</i>.</p>
          <p>A identidade transmite uma ideia rara hoje, a confiança sem autopromoção. Uma marca moderna, discreta e confiável, que não tenta agradar a todos e deixa a pizza falar por si.</p>
        </div>
      </Bloco>
      <Bloco id="assinatura" titulo="Signature pizzeria" sub="A ideia que organiza a identidade.">
        <div className="prosa">
          <p style={{ fontSize: 24, lineHeight: 1.25, fontWeight: 300 }}>Assim como um artista tem sua obra reconhecida pela sua assinatura, o nosso logo é a nossa.</p>
          <p className="muted">Por isso o logo é um traço de pincel, e não uma fonte: toda obra termina em uma assinatura.</p>
        </div>
      </Bloco>
      <Bloco id="atributos" titulo="O que a marca é, e o que não é" sub="Use como filtro: se uma peça parece com a coluna da direita, ela não é Tácito.">
        <div className="duas">
          <div>
            <span className="mono muted">É</span>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 10, display: "grid", gap: 6, fontSize: 22, fontWeight: 300 }}>
              {SIM.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div>
            <span className="mono muted">Não é</span>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 10, display: "grid", gap: 4, color: "var(--muted)" }}>
              {NAO.map((s) => <li key={s}><s>{s}</s></li>)}
            </ul>
          </div>
        </div>
      </Bloco>
    </Capitulo>
  );
}
