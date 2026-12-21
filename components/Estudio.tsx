"use client";
import { useEffect, useMemo, useState } from "react";
import { zipSync } from "fflate";
import { LOGO_SOBRE, contraste, cor, urlAtivo } from "@/lib/brand";
import { gerarFios } from "@/lib/fios";

/* ---------- Regras fixas do Estúdio ---------- */

const FORMATOS = [
  { id: "post", nome: "Post quadrado", w: 1080, h: 1080, uso: "Feed do Instagram." },
  { id: "story", nome: "Story", w: 1080, h: 1920, uso: "Stories, Reels e status." },
  { id: "capa", nome: "Capa", w: 1920, h: 1080, uso: "Capa de apresentação, telão e site." },
  { id: "a4", nome: "A4", w: 2480, h: 3508, uso: "Folha A4 para imprimir (300 dpi)." },
] as const;
type FormatoId = (typeof FORMATOS)[number]["id"];

// Fundo → cor do fio. Só Carbone → Vino é oficial; as outras são propostas.
const FUNDOS = [
  { id: "carbone", fio: "vino", oficial: true },
  { id: "vino", fio: "san-marzano", oficial: false },
  { id: "san-marzano", fio: "vino", oficial: false },
  { id: "fior-di-latte", fio: "semola", oficial: false },
] as const;
type FundoId = (typeof FUNDOS)[number]["id"];

type LogoVersao = "vertical" | "wordmark";
type LogoPos = "centro" | "dir" | "esq";
type Fonte = "sans" | "mono";
type CorTexto = "auto" | "semola" | "pomodoro";
type Tamanho = "p" | "m" | "g";

type Estado = {
  formato: FormatoId; fundo: FundoId;
  qtd: number; movimento: number; espessura: number; semente: number;
  logo: boolean; logoVersao: LogoVersao; logoPos: LogoPos; logoTam: number;
  frase: string; fonte: Fonte; corTexto: CorTexto; tamTexto: Tamanho;
};

const INICIAL: Estado = {
  formato: "post", fundo: "carbone", qtd: 8, movimento: 0.5, espessura: 0.4, semente: 1207,
  logo: false, logoVersao: "vertical", logoPos: "centro", logoTam: 0.34,
  frase: "", fonte: "sans", corTexto: "auto", tamTexto: "m",
};

const MODELOS: { nome: string; apoio: string; estado: Estado }[] = [
  { nome: "Fundo para post", apoio: "Só os fios, 1080 × 1080", estado: { ...INICIAL, semente: 2291 } },
  {
    nome: "Story com frase", apoio: "Frase no centro, logo no canto",
    estado: { ...INICIAL, formato: "story", fundo: "vino", qtd: 7, semente: 4410, logo: true, logoVersao: "wordmark", logoPos: "dir", logoTam: 0.26, frase: "O que está implícito não precisa ser dito." },
  },
  {
    nome: "Capa com logo", apoio: "Logo no centro, 1920 × 1080",
    estado: { ...INICIAL, formato: "capa", qtd: 9, semente: 3127, logo: true, logoTam: 0.26 },
  },
  {
    nome: "Cardápio A4", apoio: "Fundo claro para imprimir",
    estado: { ...INICIAL, formato: "a4", fundo: "fior-di-latte", qtd: 6, movimento: 0.4, semente: 5560, logo: true, logoTam: 0.4, frase: "Cardápio", fonte: "mono" },
  },
];

const LOGO_MIN = 0.12; // proposta: abaixo de 12% da largura da peça o logo perde leitura
const MARGEM = 0.06; // margem de segurança: 6% do lado menor
const FRASE_MAX = 60;
const TAM_TEXTO: Record<Tamanho, number> = { p: 0.04, m: 0.055, g: 0.075 };
const ESPACO: Record<Fonte, number> = { sans: 0.01, mono: 0.12 };
const VAR_FONTE: Record<Fonte, string> = { sans: "--font-dm-sans", mono: "--font-dm-mono" };
const NOME_FONTE: Record<Fonte, string> = { sans: "'DM Sans', sans-serif", mono: "'DM Mono', monospace" };

/* ---------- Logo oficial: lido do arquivo, nunca redesenhado ---------- */

type LogoSvg = { w: number; h: number; viewBox: string; miolo: string };
type Logos = Record<string, LogoSvg>;
const chaveLogo = (v: LogoVersao, c: "pomodoro" | "vino") => `${v}_${c}`;

function lerLogo(texto: string): LogoSvg | null {
  const m = texto.match(/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/);
  if (!m) return null;
  const [, , w, h] = m[1].trim().split(/[\s,]+/).map(Number);
  return w && h ? { w, h, viewBox: m[1], miolo: m[2] } : null;
}

/* ---------- Composição: uma única conta para tela, PNG e SVG ---------- */

type Medir = (texto: string, px: number, fonte: Fonte) => number;

const familiaReal = (f: Fonte) =>
  (typeof document === "undefined" ? "" : getComputedStyle(document.body).getPropertyValue(VAR_FONTE[f]).trim()) || NOME_FONTE[f];

let telaDeMedida: CanvasRenderingContext2D | null = null;
const medir: Medir = (texto, px, fonte) => {
  if (typeof document === "undefined") return texto.length * px * 0.6;
  telaDeMedida ??= document.createElement("canvas").getContext("2d");
  if (!telaDeMedida) return texto.length * px * 0.6;
  telaDeMedida.font = `400 ${px}px ${familiaReal(fonte)}`;
  return telaDeMedida.measureText(texto).width + texto.length * px * ESPACO[fonte];
};

function quebrar(texto: string, px: number, fonte: Fonte, max: number): string[] {
  const linhas: string[] = [];
  let atual = "";
  for (const p of texto.split(/\s+/).filter(Boolean)) {
    const tenta = atual ? `${atual} ${p}` : p;
    if (atual && medir(tenta, px, fonte) > max) { linhas.push(atual); atual = p; } else atual = tenta;
  }
  if (atual) linhas.push(atual);
  return linhas;
}

const hexTexto = (e: Estado) => {
  if (e.corTexto === "auto") return cor(cor(e.fundo).clara ? "carbone" : "fior-di-latte").hex;
  return cor(e.corTexto).hex;
};
const fioDe = (fundo: FundoId) => FUNDOS.find((f) => f.id === fundo)!;

type Peca = {
  W: number; H: number; fundo: string; fio: string; fios: string[];
  logo: null | { x: number; y: number; w: number; h: number; svg: LogoSvg };
  texto: null | { linhas: string[]; px: number; x: number; y: number[]; cor: string; fonte: Fonte };
};

function compor(e: Estado, logos: Logos, fios: string[]): Peca {
  const fmt = FORMATOS.find((f) => f.id === e.formato)!;
  const W = fmt.w, H = fmt.h;
  const m = Math.min(W, H) * MARGEM;

  const svg = e.logo ? logos[chaveLogo(e.logoVersao, LOGO_SOBRE[e.fundo])] : undefined;
  let lw = 0, lh = 0;
  if (svg) {
    lw = Math.min(e.logoTam * W, W - 2 * m, ((H - 2 * m) * svg.w) / svg.h);
    lh = (lw * svg.h) / svg.w;
  }

  const frase = e.frase.trim();
  const px = Math.round(Math.min(W, H) * TAM_TEXTO[e.tamTexto]);
  const escrita = e.fonte === "mono" ? frase.toUpperCase() : frase;
  const linhas = frase ? quebrar(escrita, px, e.fonte, W - 2 * m - px) : [];
  const entre = px * 1.28;
  const altTexto = linhas.length ? (linhas.length - 1) * entre + px : 0;

  const centro = svg && e.logoPos === "centro";
  const vao = centro && linhas.length ? px * 1.1 : 0;
  const bloco = (centro ? lh : 0) + vao + altTexto;
  const topo = (H - bloco) / 2;

  const logo = svg
    ? {
        svg, w: lw, h: lh,
        x: e.logoPos === "centro" ? (W - lw) / 2 : e.logoPos === "dir" ? W - m - lw : m,
        y: e.logoPos === "centro" ? topo : H - m - lh,
      }
    : null;
  const yTexto = topo + (centro ? lh + vao : 0);
  const texto = linhas.length
    ? { linhas, px, x: W / 2, y: linhas.map((_, i) => yTexto + i * entre + px * 0.8), cor: hexTexto(e), fonte: e.fonte }
    : null;

  return { W, H, fundo: cor(e.fundo).hex, fio: cor(fioDe(e.fundo).fio).hex, fios, logo, texto };
}

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const num = (v: number) => (Math.round(v * 100) / 100).toString();

/** texto: "nao" (para o PNG, o texto vai depois no canvas), "pagina" (pré-visualização) ou "arquivo" (SVG exportado). */
function svgDaPeca(p: Peca, texto: "nao" | "pagina" | "arquivo", rotulo?: string): string {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${p.W}" height="${p.H}" viewBox="0 0 ${p.W} ${p.H}"${rotulo ? ` role="img" aria-label="${xml(rotulo)}"` : ""}>`;
  s += `<rect width="${p.W}" height="${p.H}" fill="${p.fundo}"/>`;
  s += `<g fill="${p.fio}">${p.fios.map((d) => `<path d="${d}"/>`).join("")}</g>`;
  if (p.logo) {
    const l = p.logo;
    s += `<svg x="${num(l.x)}" y="${num(l.y)}" width="${num(l.w)}" height="${num(l.h)}" viewBox="${l.svg.viewBox}" fill="none">${l.svg.miolo}</svg>`;
  }
  if (p.texto && texto !== "nao") {
    const t = p.texto;
    const familia = texto === "pagina" ? `var(${VAR_FONTE[t.fonte]})` : NOME_FONTE[t.fonte];
    s += `<g fill="${t.cor}" text-anchor="middle" style="font-family:${familia};font-size:${t.px}px;font-weight:400;letter-spacing:${num(t.px * ESPACO[t.fonte])}px">`;
    s += t.linhas.map((l, i) => `<text x="${num(t.x)}" y="${num(t.y[i])}">${xml(l)}</text>`).join("");
    s += `</g>`;
  }
  return s + `</svg>`;
}

function carregarImagem(url: string): Promise<HTMLImageElement> {
  return new Promise((ok, erro) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => erro(new Error("Não foi possível desenhar a peça."));
    img.src = url;
  });
}

/** Desenha a peça num canvas. `largura` menor que a real gera miniatura. */
async function pintar(e: Estado, logos: Logos, largura?: number): Promise<HTMLCanvasElement> {
  if (e.frase.trim()) {
    // Fontes da página não carregam dentro de um SVG usado como imagem: o texto é escrito direto no canvas.
    try { await document.fonts.load(`400 48px ${familiaReal(e.fonte)}`, e.frase.toUpperCase() + e.frase); } catch { /* segue com a fonte disponível */ }
  }
  const p = compor(e, logos, gerarFios(opcoesFios(e)));
  const escala = largura ? largura / p.W : 1;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(p.W * escala);
  canvas.height = Math.round(p.H * escala);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Este navegador não permite gerar a imagem.");
  const url = URL.createObjectURL(new Blob([svgDaPeca(p, "nao")], { type: "image/svg+xml" }));
  try {
    ctx.drawImage(await carregarImagem(url), 0, 0, canvas.width, canvas.height);
  } finally {
    URL.revokeObjectURL(url);
  }
  if (p.texto) {
    const t = p.texto;
    ctx.scale(escala, escala);
    ctx.font = `400 ${t.px}px ${familiaReal(t.fonte)}`;
    ctx.fillStyle = t.cor;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${num(t.px * ESPACO[t.fonte])}px`;
    t.linhas.forEach((l, i) => ctx.fillText(l, t.x, t.y[i]));
  }
  return canvas;
}

const paraBlob = (c: HTMLCanvasElement) =>
  new Promise<Blob>((ok, erro) => c.toBlob((b) => (b ? ok(b) : erro(new Error("Não foi possível gerar o PNG."))), "image/png"));

function baixar(blob: Blob, nome: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = nome;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

const opcoesFios = (e: Estado) => {
  const f = FORMATOS.find((x) => x.id === e.formato)!;
  return { largura: f.w, altura: f.h, quantidade: e.qtd, movimento: e.movimento, espessura: e.espessura, semente: e.semente };
};
const nomeArquivo = (e: Estado, ext: string) => `tacito_estudio_${e.formato}_${e.fundo}_${e.semente}.${ext}`;

/* ---------- Componente ---------- */

type Favorita = { id: number; estado: Estado; mini: string };

export default function Estudio() {
  const [e, setE] = useState<Estado>(INICIAL);
  const [logos, setLogos] = useState<Logos>({});
  const [erroLogo, setErroLogo] = useState(false);
  const [favs, setFavs] = useState<Favorita[]>([]);
  const [ocupado, setOcupado] = useState("");
  const [recado, setRecado] = useState("");
  const muda = (parte: Partial<Estado>) => setE((a) => ({ ...a, ...parte }));

  useEffect(() => {
    let vivo = true;
    const pares = (["vertical", "wordmark"] as const).flatMap((v) => (["pomodoro", "vino"] as const).map((c) => [v, c] as const));
    Promise.all(
      pares.map(async ([v, c]) => {
        const r = await fetch(urlAtivo(`logo/tacito_logo_${v}_${c}_v1.svg`), { credentials: "same-origin" });
        if (!r.ok) throw new Error(String(r.status));
        const lido = lerLogo(await r.text());
        if (!lido) throw new Error("svg");
        return [chaveLogo(v, c), lido] as const;
      }),
    ).then((l) => { if (vivo) setLogos(Object.fromEntries(l)); }, () => { if (vivo) setErroLogo(true); });
    return () => { vivo = false; };
  }, []);

  const fmt = FORMATOS.find((f) => f.id === e.formato)!;
  const par = fioDe(e.fundo);
  const corLogo = LOGO_SOBRE[e.fundo];
  const fios = useMemo(
    () => gerarFios({ largura: fmt.w, altura: fmt.h, quantidade: e.qtd, movimento: e.movimento, espessura: e.espessura, semente: e.semente }),
    [fmt.w, fmt.h, e.qtd, e.movimento, e.espessura, e.semente],
  );
  const peca = compor(e, logos, fios);
  const rotulo = `Pré-visualização: ${fmt.nome}, fundo ${cor(e.fundo).nome}, fios em ${cor(par.fio).nome}${e.logo ? ", com logo" : ""}${e.frase.trim() ? `, frase "${e.frase.trim()}"` : ""}`;
  const previa = svgDaPeca(peca, "pagina", rotulo);

  const logoPronto = !e.logo || !!peca.logo;
  const logoPequeno = !!peca.logo && peca.logo.w / peca.W < LOGO_MIN - 0.0005;
  const temFrase = !!e.frase.trim();
  const ctrTexto = Math.min(contraste(hexTexto(e), peca.fundo), contraste(hexTexto(e), peca.fio));
  const textoFraco = temFrase && ctrTexto < 4.5;

  async function tarefa(nome: string, fn: () => Promise<string>) {
    setOcupado(nome); setRecado("");
    try { setRecado(await fn()); } catch (err) { setRecado(err instanceof Error ? err.message : "Algo deu errado. Tente de novo."); }
    setOcupado("");
  }

  const exportarPNG = () => tarefa("png", async () => {
    baixar(await paraBlob(await pintar(e, logos)), nomeArquivo(e, "png"));
    return `PNG baixado: ${nomeArquivo(e, "png")} (${fmt.w} × ${fmt.h} px).`;
  });
  const exportarSVG = () => tarefa("svg", async () => {
    baixar(new Blob([svgDaPeca(peca, "arquivo")], { type: "image/svg+xml" }), nomeArquivo(e, "svg"));
    return `SVG baixado: ${nomeArquivo(e, "svg")}.`;
  });
  const guardar = () => tarefa("guardar", async () => {
    const mini = (await pintar(e, logos, 240)).toDataURL("image/png");
    setFavs((f) => [...f, { id: Date.now(), estado: e, mini }]);
    return "Variação guardada. Ela fica na lista até você fechar a página.";
  });
  const baixarTodas = () => tarefa("zip", async () => {
    const arquivos: Record<string, Uint8Array> = {};
    for (const f of favs) {
      const bytes = new Uint8Array(await (await paraBlob(await pintar(f.estado, logos))).arrayBuffer());
      let nome = nomeArquivo(f.estado, "png");
      for (let n = 2; nome in arquivos; n++) nome = nomeArquivo(f.estado, "png").replace(".png", `_${n}.png`);
      arquivos[nome] = bytes;
    }
    const zip = zipSync(arquivos, { level: 0 });
    baixar(new Blob([zip.slice().buffer], { type: "application/zip" }), "tacito_estudio_favoritas.zip");
    return `ZIP baixado com ${favs.length} ${favs.length === 1 ? "peça" : "peças"}.`;
  });

  const ctrLido = ctrTexto.toFixed(1).replace(".", ",");
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const range = { minHeight: 40 } as const;

  return (
    <div className="estudio">
      <style>{`
        .estudio .modelos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .estudio .modelos button { display: grid; gap: 2px; text-align: left; padding: 10px 12px; min-height: 60px; border: 1px solid var(--line); border-radius: 2px; background: var(--surface); cursor: pointer; }
        .estudio .modelos button:hover { border-color: var(--fior); }
        .estudio .modelos b { font-weight: 500; font-size: 14px; }
        .estudio .par { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 0; border: 0; font-size: 14px; }
        .estudio .par i { width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--line); display: inline-block; flex: none; }
        .estudio .aviso { display: grid; gap: 8px; justify-items: start; }
        .estudio .larga { width: 100%; }
        .estudio .tela > div { display: grid; place-items: center; width: 100%; }
        .estudio .favs button[aria-label] { min-height: 40px; }
        .estudio .interruptor { display: flex; align-items: center; gap: 10px; min-height: 40px; cursor: pointer; font-size: 15px; }
        .estudio .interruptor input { width: 22px; height: 22px; accent-color: var(--fior); }
      `}</style>

      <div className="tela">
        <div dangerouslySetInnerHTML={{ __html: previa }} />
        <p className="mono muted" style={{ marginTop: 12 }}>{fmt.nome} · {fmt.w} × {fmt.h} px · semente {e.semente}</p>
      </div>

      <div className="painel">
        <fieldset>
          <legend>Modelos prontos</legend>
          <div className="modelos">
            {MODELOS.map((m) => (
              <button key={m.nome} type="button" onClick={() => setE(m.estado)}>
                <b>{m.nome}</b><small>{m.apoio}</small>
              </button>
            ))}
          </div>
          <small>Comece por um modelo e depois ajuste o que quiser.</small>
        </fieldset>

        <fieldset>
          <legend>Formato</legend>
          <div className="chips">
            {FORMATOS.map((f) => (
              <button key={f.id} type="button" className="chip" aria-pressed={e.formato === f.id} onClick={() => muda({ formato: f.id })}>{f.nome}</button>
            ))}
          </div>
          <small>{fmt.w} × {fmt.h} px. {fmt.uso}</small>
        </fieldset>

        <fieldset>
          <legend>Fundo</legend>
          <div className="linha">
            {FUNDOS.map((f) => (
              <button key={f.id} type="button" className="amostra" style={{ background: cor(f.id).hex }} aria-pressed={e.fundo === f.id}
                aria-label={`Fundo ${cor(f.id).nome}`} title={cor(f.id).nome} onClick={() => muda({ fundo: f.id })} />
            ))}
          </div>
          <small>{cor(e.fundo).nome}. Só entram cores da paleta da marca.</small>
        </fieldset>

        <fieldset>
          <legend>Cor do fio</legend>
          <p className="par">
            <i style={{ background: cor(par.fio).hex }} aria-hidden="true" />
            <span>{cor(par.fio).nome} sobre {cor(e.fundo).nome}</span>
            {par.oficial ? <span className="selo">Oficial</span> : <span className="selo proposta" title="Ainda não validado pelo autor da identidade">Proposta</span>}
          </p>
          <small>
            A cor do fio é travada pelo fundo, para o desenho ficar discreto.{" "}
            {par.oficial ? "Vino sobre Carbone é a combinação oficial da marca." : "Esta combinação é uma proposta: a oficial é Vino sobre Carbone."}
          </small>
        </fieldset>

        <fieldset>
          <legend>Fios</legend>
          <button type="button" className="btn cheio larga" onClick={() => muda({ semente: 1 + Math.floor(Math.random() * 99999) })}>Nova variação</button>
          <small>Cada clique desenha fios novos. O número da semente identifica o desenho, para você conseguir repetir.</small>
          <label className="campo">
            <span>Quantidade: {e.qtd} fios</span>
            <input type="range" min={2} max={14} step={1} value={e.qtd} style={range} onChange={(ev) => muda({ qtd: Number(ev.target.value) })} />
            <small>Poucos fios deixam a peça mais calma. Muitos, mais cheia.</small>
          </label>
          <label className="campo">
            <span>Movimento: {pct(e.movimento)}</span>
            <input type="range" min={0} max={1} step={0.05} value={e.movimento} style={range} onChange={(ev) => muda({ movimento: Number(ev.target.value) })} />
            <small>Quanto o fio ondula e faz laçadas. No mínimo, ele corre quase reto.</small>
          </label>
          <label className="campo">
            <span>Espessura: {pct(e.espessura)}</span>
            <input type="range" min={0} max={1} step={0.05} value={e.espessura} style={range} onChange={(ev) => muda({ espessura: Number(ev.target.value) })} />
            <small>Do fio fino ao fio encorpado, com gotas maiores.</small>
          </label>
        </fieldset>

        <fieldset>
          <legend>Logo oficial</legend>
          <label className="interruptor">
            <input type="checkbox" checked={e.logo} onChange={(ev) => muda({ logo: ev.target.checked })} />
            <span>Mostrar o logo na peça</span>
          </label>
          <small>
            É o arquivo oficial, sem redesenho. A cor é automática: sobre {cor(e.fundo).nome} vai o logo {corLogo === "pomodoro" ? "Pomodoro (vermelho)" : "Vino (vinho)"}.
          </small>
          {e.logo ? (
            <>
              {erroLogo ? <p className="aviso" role="alert">Não foi possível carregar o logo oficial. Recarregue a página e tente de novo.</p> : null}
              <div className="chips" role="group" aria-label="Versão do logo">
                <button type="button" className="chip" aria-pressed={e.logoVersao === "vertical"} onClick={() => muda({ logoVersao: "vertical" })}>Vertical</button>
                <button type="button" className="chip" aria-pressed={e.logoVersao === "wordmark"} onClick={() => muda({ logoVersao: "wordmark" })}>Só assinatura</button>
              </div>
              <small>Vertical é o logo completo. Só assinatura é o nome escrito, sem o complemento.</small>
              <div className="chips" role="group" aria-label="Posição do logo">
                <button type="button" className="chip" aria-pressed={e.logoPos === "centro"} onClick={() => muda({ logoPos: "centro" })}>Centro</button>
                <button type="button" className="chip" aria-pressed={e.logoPos === "esq"} onClick={() => muda({ logoPos: "esq" })}>Canto inferior esquerdo</button>
                <button type="button" className="chip" aria-pressed={e.logoPos === "dir"} onClick={() => muda({ logoPos: "dir" })}>Canto inferior direito</button>
              </div>
              <small>O logo nunca encosta na borda: a margem de segurança (6% do lado menor) é automática.</small>
              <label className="campo">
                <span>Tamanho: {pct(peca.logo ? peca.logo.w / peca.W : e.logoTam)} da largura</span>
                <input type="range" min={0.06} max={0.7} step={0.01} value={e.logoTam} style={range} onChange={(ev) => muda({ logoTam: Number(ev.target.value) })} />
                <small>Largura do logo em relação à peça. Mínimo recomendado: 12% <span className="selo proposta" title="Ainda não validado pelo autor da identidade">Proposta</span></small>
              </label>
              {logoPequeno ? (
                <div className="aviso" role="status">
                  <span>O logo ficou pequeno demais: abaixo de 12% da largura da peça ele perde leitura.</span>
                  <button type="button" className="btn peq" style={{ minHeight: 40 }} onClick={() => muda({ logoTam: LOGO_MIN })}>Corrigir</button>
                </div>
              ) : null}
            </>
          ) : null}
        </fieldset>

        <fieldset>
          <legend>Frase curta</legend>
          <label className="campo">
            <span>Texto (opcional) · {e.frase.length}/{FRASE_MAX}</span>
            <input type="text" value={e.frase} maxLength={FRASE_MAX} placeholder="Ex.: Aqui a massa descansa" onChange={(ev) => muda({ frase: ev.target.value })} />
            <small>Uma frase só, de até {FRASE_MAX} caracteres. Texto longo não combina com a marca.</small>
          </label>
          {temFrase ? (
            <>
              <div className="chips" role="group" aria-label="Fonte da frase">
                <button type="button" className="chip" aria-pressed={e.fonte === "sans"} onClick={() => muda({ fonte: "sans" })}>DM Sans</button>
                <button type="button" className="chip" aria-pressed={e.fonte === "mono"} onClick={() => muda({ fonte: "mono" })}>DM Mono em caixa-alta</button>
              </div>
              <small>DM Sans para frases. DM Mono, sempre em maiúsculas, para rótulos e informações. A fonte de títulos Aschcroft ainda não está disponível no Estúdio.</small>
              <div className="chips" role="group" aria-label="Tamanho da frase">
                <button type="button" className="chip" aria-pressed={e.tamTexto === "p"} onClick={() => muda({ tamTexto: "p" })}>Pequena</button>
                <button type="button" className="chip" aria-pressed={e.tamTexto === "m"} onClick={() => muda({ tamTexto: "m" })}>Média</button>
                <button type="button" className="chip" aria-pressed={e.tamTexto === "g"} onClick={() => muda({ tamTexto: "g" })}>Grande</button>
              </div>
              <small>A frase fica centralizada. Com o logo no centro, ela vai logo abaixo dele.</small>
              <div className="chips" role="group" aria-label="Cor da frase">
                <button type="button" className="chip" aria-pressed={e.corTexto === "auto"} onClick={() => muda({ corTexto: "auto" })}>Automática</button>
                <button type="button" className="chip" aria-pressed={e.corTexto === "semola"} onClick={() => muda({ corTexto: "semola" })}>Semola</button>
                <button type="button" className="chip" aria-pressed={e.corTexto === "pomodoro"} onClick={() => muda({ corTexto: "pomodoro" })}>Pomodoro</button>
              </div>
              <small>
                Automática usa Fior di Latte sobre fundo escuro e Carbone sobre fundo claro. Contraste atual: {ctrLido} para 1 (o mínimo para ler bem é 4,5).
              </small>
              {textoFraco ? (
                <div className="aviso" role="status">
                  <span>A frase está difícil de ler: o contraste com o fundo e os fios é {ctrLido} para 1, abaixo de 4,5.</span>
                  <button type="button" className="btn peq" style={{ minHeight: 40 }} onClick={() => muda({ corTexto: "auto" })}>Corrigir: usar a cor automática</button>
                </div>
              ) : null}
            </>
          ) : null}
        </fieldset>

        <fieldset>
          <legend>Exportar</legend>
          <div className="linha">
            <button type="button" className="btn cheio" disabled={!!ocupado || !logoPronto} onClick={exportarPNG}>{ocupado === "png" ? "Gerando…" : "Baixar PNG"}</button>
            <button type="button" className="btn" disabled={!!ocupado || !logoPronto} onClick={exportarSVG}>Baixar SVG</button>
            <button type="button" className="btn" disabled>PDF · em produção</button>
          </div>
          <small>
            PNG: imagem pronta no tamanho real ({fmt.w} × {fmt.h} px), para postar ou imprimir. SVG: vetor para designer e gráfica
            {temFrase ? "; a frase vai como texto, então quem abrir precisa ter a fonte DM Sans ou DM Mono instalada" : ""}. Nome do arquivo: {nomeArquivo(e, "png")}
          </small>
          {!logoPronto && !erroLogo ? <small>Carregando o logo oficial…</small> : null}
        </fieldset>

        <fieldset>
          <legend>Favoritas</legend>
          <div className="linha">
            <button type="button" className="btn" disabled={!!ocupado || !logoPronto} onClick={guardar}>Guardar variação</button>
            <button type="button" className="btn" disabled={!!ocupado || favs.length === 0} onClick={baixarTodas}>{ocupado === "zip" ? "Compactando…" : "Baixar todas (ZIP)"}</button>
          </div>
          <small>Guarde as variações de que gostar e compare. Clique numa miniatura para voltar a ela. A lista vale só enquanto a página estiver aberta.</small>
          {favs.length ? (
            <div className="favs">
              {favs.map((f, i) => (
                <button key={f.id} type="button" aria-label={`Restaurar variação ${i + 1}: ${FORMATOS.find((x) => x.id === f.estado.formato)!.nome}, fundo ${cor(f.estado.fundo).nome}, semente ${f.estado.semente}`} onClick={() => setE(f.estado)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.mini} alt="" />
                </button>
              ))}
            </div>
          ) : null}
        </fieldset>

        <p role="status" aria-live="polite" className="muted" style={{ fontSize: 14, minHeight: 21 }}>{recado}</p>
      </div>
    </div>
  );
}
