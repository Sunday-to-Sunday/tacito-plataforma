"use client";
import { useEffect, useRef, useState } from "react";
import { CORES, contraste, cor, urlAtivo } from "@/lib/brand";

const FORMATOS = [
  { id: "wide", nome: "Horizontal", w: 1920, h: 1080 },
  { id: "post", nome: "Quadrado", w: 1080, h: 1080 },
  { id: "feed", nome: "Feed 4:5", w: 1080, h: 1350 },
  { id: "story", nome: "Story", w: 1080, h: 1920 },
];
type Fmt = (typeof FORMATOS)[number];

const mono = () => (getComputedStyle(document.documentElement).getPropertyValue("--font-dm-mono").trim() || "monospace") + ", monospace";
async function fontes(texto: string) {
  await Promise.all([
    document.fonts.load('400 80px "Ashcroft"', texto || "A"),
    document.fonts.load('500 80px "Ashcroft"', texto || "A"),
    document.fonts.load(`500 20px ${mono()}`, "SIGNATURE PIZZERIA"),
  ]).catch(() => {});
}
let svgLogo: Promise<string> | null = null;
function logoNaCor(hex: string): Promise<HTMLImageElement> {
  svgLogo ??= fetch(urlAtivo("logo/tacito_logo_wordmark_pomodoro_v1.svg")).then((r) => r.text());
  return svgLogo.then((svg) => new Promise((ok, erro) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = erro;
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/#ED051D/gi, hex));
  }));
}
function espacado(ctx: CanvasRenderingContext2D, em: number, tamanho: number) {
  (ctx as unknown as { letterSpacing: string }).letterSpacing = `${(em * tamanho).toFixed(2)}px`;
}
function baixar(canvas: HTMLCanvasElement, nome: string) {
  canvas.toBlob((b) => {
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = nome;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }, "image/png");
}

function Paleta({ rotulo, valor, onChange, ids }: { rotulo: string; valor: string; onChange: (id: string) => void; ids?: string[] }) {
  return (
    <div className="campo">
      <span>{rotulo}: {cor(valor).nome}</span>
      <div className="chips" role="group" aria-label={rotulo}>
        {CORES.filter((c) => !ids || ids.includes(c.id)).map((c) => (
          <button key={c.id} type="button" className="amostra" style={{ background: c.hex }} title={c.nome} aria-label={c.nome} aria-pressed={valor === c.id} onClick={() => onChange(c.id)} />
        ))}
      </div>
    </div>
  );
}
function Formatos({ valor, onChange }: { valor: Fmt; onChange: (f: Fmt) => void }) {
  return (
    <div className="campo">
      <span>Formato: {valor.w} × {valor.h} px</span>
      <div className="chips" role="group" aria-label="Formato">
        {FORMATOS.map((f) => <button key={f.id} type="button" className="chip" aria-pressed={f.id === valor.id} onClick={() => onChange(f)}>{f.nome}</button>)}
      </div>
    </div>
  );
}

/* ───────── Ferramenta 1: frase ───────── */
export function FerramentaFrase() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [frase, setFrase] = useState("O silêncio\né a virtude\nde quem sabe\no que faz\ncom excelência");
  const [fundo, setFundo] = useState("carbone");
  const [tinta, setTinta] = useState("pomodoro");
  const [fmt, setFmt] = useState<Fmt>(FORMATOS[0]);
  const razao = contraste(cor(fundo).hex, cor(tinta).hex);

  useEffect(() => {
    let vivo = true;
    (async () => {
      const cv = ref.current;
      if (!cv) return;
      const hex = cor(tinta).hex;
      const [logo] = await Promise.all([logoNaCor(hex), fontes(frase.toUpperCase())]);
      if (!vivo) return;
      const { w: W, h: H } = fmt;
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d")!;
      ctx.fillStyle = cor(fundo).hex; ctx.fillRect(0, 0, W, H);
      const U = Math.min(W, H * 1.6);
      // logo no topo, sempre
      const lw = 0.09 * U, lh = lw * (logo.naturalHeight / logo.naturalWidth), ly = 0.14 * H;
      ctx.drawImage(logo, (W - lw) / 2, ly, lw, lh);
      // rodapé e textos pequenos
      const ms = Math.max(12, 0.0115 * U), fam = mono();
      const yRodape = 0.905 * H;
      // frase
      const linhas = frase.toUpperCase().split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 8);
      ctx.fillStyle = hex; ctx.textBaseline = "middle";
      const topo = ly + lh + 0.045 * H, base = yRodape - 0.07 * H;
      if (linhas.length) {
        espacado(ctx, 0, 0);
        ctx.font = '500 100px "Ashcroft"';
        const maisLarga = Math.max(...linhas.map((l) => ctx.measureText(l).width)) / 100;
        const fs = Math.min(0.118 * U, (0.8 * W) / maisLarga, (base - topo) / (linhas.length * 1.12));
        ctx.font = `500 ${fs}px "Ashcroft"`; ctx.textAlign = "center";
        const passo = fs * 1.12, y0 = (topo + base) / 2 - (passo * (linhas.length - 1)) / 2;
        linhas.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * passo));
        // "SÃO PAULO" e "BRASIL" ao lado da penúltima linha, se couber; senão, no rodapé
        const k = linhas.length >= 2 ? linhas.length - 2 : 0;
        const larg = ctx.measureText(linhas[k]).width, yk = y0 + k * passo, folga = 0.03 * W;
        ctx.font = `500 ${ms}px ${fam}`; espacado(ctx, 0.1, ms);
        const cabe = W / 2 - larg / 2 - folga - ctx.measureText("SÃO PAULO").width > 0.05 * W;
        ctx.textAlign = "right"; ctx.fillText("SÃO PAULO", cabe ? W / 2 - larg / 2 - folga : 0, cabe ? yk : -999);
        ctx.textAlign = "left"; ctx.fillText("BRASIL", cabe ? W / 2 + larg / 2 + folga : 0, cabe ? yk : -999);
        if (!cabe) {
          ctx.textAlign = "left"; ctx.fillText("SÃO PAULO", 0.06 * W, yRodape);
          ctx.textAlign = "right"; ctx.fillText("BRASIL", 0.94 * W, yRodape);
        }
      }
      ctx.font = `500 ${ms}px ${fam}`; espacado(ctx, 0.1, ms);
      ctx.textAlign = "center"; ctx.fillText("SIGNATURE PIZZERIA", W / 2, yRodape);
    })();
    return () => { vivo = false; };
  }, [frase, fundo, tinta, fmt]);

  return (
    <div className="ferramenta">
      <canvas ref={ref} className="quadro" aria-label="Pré-visualização da peça com a sua frase" />
      <div className="controles">
        <label className="campo">
          <span>Sua frase (uma linha por quebra, até 8 linhas)</span>
          <textarea rows={5} value={frase} maxLength={240} onChange={(e) => setFrase(e.target.value)} />
        </label>
        <Paleta rotulo="Cor do fundo" valor={fundo} onChange={setFundo} />
        <Paleta rotulo="Cor do texto e do logo" valor={tinta} onChange={setTinta} />
        <Formatos valor={fmt} onChange={setFmt} />
        {razao < 3 ? (
          <p className="aviso" role="status">Pouco contraste entre texto e fundo ({razao.toFixed(1)}:1). A frase pode ficar difícil de ler.{" "}
            <button type="button" className="btn peq" onClick={() => setTinta(cor(fundo).clara ? "vino" : "fior-di-latte")}>Corrigir</button></p>
        ) : null}
        <button type="button" className="btn cheio" onClick={() => ref.current && baixar(ref.current, `tacito_kv_frase_${fundo}_${fmt.w}x${fmt.h}.png`)}>Baixar imagem (PNG)</button>
        <small className="muted">O logo no topo e os textos pequenos ficam sempre no lugar. A frase se ajusta sozinha ao espaço.</small>
      </div>
    </div>
  );
}

/* ───────── Ferramenta 2: faixa de palavras ───────── */
export function FerramentaFaixa() {
  const ref = useRef<HTMLCanvasElement>(null);
  const arquivo = useRef<HTMLInputElement>(null);
  const [palavra, setPalavra] = useState("Tácito");
  const [escala, setEscala] = useState(0.34);
  const [linhas, setLinhas] = useState(0); // 0 = preencher tudo
  const [fundo, setFundo] = useState("carbone");
  const [tinta, setTinta] = useState("pomodoro");
  const [foto, setFoto] = useState<HTMLImageElement | null>(null);
  const [fmt, setFmt] = useState<Fmt>(FORMATOS[0]);

  useEffect(() => {
    let vivo = true;
    (async () => {
      const cv = ref.current;
      if (!cv) return;
      const txt = (palavra.trim() || "Tácito").toUpperCase();
      await fontes(txt);
      if (!vivo) return;
      const { w: W, h: H } = fmt;
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d")!;
      ctx.fillStyle = cor(fundo).hex; ctx.fillRect(0, 0, W, H);
      if (foto) {
        const s = Math.max(W / foto.naturalWidth, H / foto.naturalHeight), fw = foto.naturalWidth * s, fh = foto.naturalHeight * s;
        ctx.drawImage(foto, (W - fw) / 2, (H - fh) / 2, fw, fh);
      }
      const fs = escala * Math.min(H, W * 0.75);
      ctx.font = `500 ${fs}px "Ashcroft"`; espacado(ctx, 0, 0);
      ctx.fillStyle = cor(tinta).hex; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
      const unidade = txt + "*", lu = ctx.measureText(unidade).width;
      const passo = fs * 0.98, total = Math.ceil(H / passo) + 1, n = linhas > 0 ? Math.min(linhas, total) : total;
      const repete = unidade.repeat(Math.ceil(W / lu) + 3);
      for (let r = 0; r < n; r++) {
        const x = -lu - ((r * 0.37) % 1) * lu;
        ctx.fillText(repete, x, -0.27 * fs + r * passo + 0.72 * fs);
      }
    })();
    return () => { vivo = false; };
  }, [palavra, escala, linhas, fundo, tinta, foto, fmt]);

  const subir = (f: File) => {
    const img = new Image();
    img.onload = () => setFoto(img);
    img.src = URL.createObjectURL(f);
  };
  const maxLinhas = Math.ceil(fmt.h / (escala * Math.min(fmt.h, fmt.w * 0.75) * 0.98)) + 1;

  return (
    <div className="ferramenta">
      <canvas ref={ref} className="quadro" aria-label="Pré-visualização da faixa de palavras" />
      <div className="controles">
        <label className="campo">
          <span>Palavra que se repete</span>
          <input type="text" value={palavra} maxLength={28} onChange={(e) => setPalavra(e.target.value)} />
        </label>
        <label className="campo">
          <span>Tamanho das letras</span>
          <input type="range" min={0.1} max={0.7} step={0.01} value={escala} onChange={(e) => { setEscala(+e.target.value); setLinhas(0); }} />
        </label>
        <label className="campo">
          <span>Linhas: {linhas === 0 ? "preencher a peça inteira" : `${linhas}, a partir do topo`}</span>
          <input type="range" min={0} max={maxLinhas} step={1} value={Math.min(linhas, maxLinhas)} onChange={(e) => setLinhas(+e.target.value)} />
        </label>
        <Paleta rotulo="Cor das letras" valor={tinta} onChange={setTinta} />
        <Paleta rotulo="Cor do fundo" valor={fundo} onChange={(id) => { setFundo(id); setFoto(null); }} />
        <div className="linha">
          <button type="button" className="btn peq" onClick={() => arquivo.current?.click()}>{foto ? "Trocar a foto de fundo" : "Usar uma foto de fundo"}</button>
          {foto ? <button type="button" className="btn peq" onClick={() => setFoto(null)}>Tirar a foto</button> : null}
          <input ref={arquivo} type="file" accept="image/*" className="sr" onChange={(e) => e.target.files?.[0] && subir(e.target.files[0])} />
        </div>
        <Formatos valor={fmt} onChange={setFmt} />
        <button type="button" className="btn cheio" onClick={() => ref.current && baixar(ref.current, `tacito_kv_faixa_${fmt.w}x${fmt.h}.png`)}>Baixar imagem (PNG)</button>
        <small className="muted">A foto fica só no seu aparelho. Use fotos escuras, no clima do capítulo de Fotografia.</small>
      </div>
    </div>
  );
}
