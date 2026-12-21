// Gerador dos fios do grafismo Tácito: fios de molho desenhados à mão.
// Determinístico: a mesma semente gera sempre o mesmo desenho. Saída em paths SVG preenchidos.

export type OpcoesFios = {
  largura: number;
  altura: number;
  /** 2 a 14 */
  quantidade: number;
  /** 0 a 1: quanto o fio ondula e faz laçadas */
  movimento: number;
  /** 0 a 1: do fio fino ao fio encorpado */
  espessura: number;
  semente: number;
};

type P = { x: number; y: number };

/** PRNG pequeno e estável (mulberry32). */
export function prng(semente: number): () => number {
  let a = (semente >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ruído suave em 1D, de 0 a 1. */
function ruido(r: () => number, tamanho = 64) {
  const v = Array.from({ length: tamanho }, () => r());
  return (t: number) => {
    const i = Math.floor(t);
    const f = t - i;
    const a = v[((i % tamanho) + tamanho) % tamanho];
    const b = v[(((i + 1) % tamanho) + tamanho) % tamanho];
    const s = (1 - Math.cos(f * Math.PI)) / 2;
    return a + (b - a) * s;
  };
}

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const suave = (t: number) => t * t * (3 - 2 * t);

/** Catmull-Rom → Bézier, continuando um path já iniciado em pts[0]. */
function curva(pts: P[], fechada = false): string {
  const n = pts.length;
  const pega = (i: number) => (fechada ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = "";
  const fim = fechada ? n : n - 1;
  for (let i = 0; i < fim; i++) {
    const p0 = pega(i - 1), p1 = pega(i), p2 = pega(i + 1), p3 = pega(i + 2);
    d += `C${n1(p1.x + (p2.x - p0.x) / 6)} ${n1(p1.y + (p2.y - p0.y) / 6)} ${n1(p2.x - (p3.x - p1.x) / 6)} ${n1(p2.y - (p3.y - p1.y) / 6)} ${n1(p2.x)} ${n1(p2.y)}`;
  }
  return d;
}

/** Gota irregular de tinta. */
function gota(r: () => number, c: P, raio: number): string {
  const m = 11;
  const giro = r() * Math.PI * 2;
  const achata = 0.82 + r() * 0.22;
  const pts: P[] = [];
  for (let i = 0; i < m; i++) {
    const a = giro + (i / m) * Math.PI * 2;
    const k = raio * (0.86 + r() * 0.26);
    const x = Math.cos(a) * k, y = Math.sin(a) * k * achata;
    pts.push({ x: c.x + x * Math.cos(giro) - y * Math.sin(giro), y: c.y + x * Math.sin(giro) + y * Math.cos(giro) });
  }
  return `M${n1(pts[0].x)} ${n1(pts[0].y)}${curva(pts, true)}Z`;
}

/** Contorno preenchido de um fio com espessura variável. */
function contorno(pts: P[], larg: number[]): string {
  const n = pts.length;
  const esq: P[] = [], dir: P[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y;
    const l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l, ny = dx / l, h = larg[i] / 2;
    esq.push({ x: pts[i].x + nx * h, y: pts[i].y + ny * h });
    dir.push({ x: pts[i].x - nx * h, y: pts[i].y - ny * h });
  }
  dir.reverse();
  return `M${n1(esq[0].x)} ${n1(esq[0].y)}${curva(esq)}L${n1(dir[0].x)} ${n1(dir[0].y)}${curva(dir)}Z`;
}

export function gerarFios(o: OpcoesFios): string[] {
  const { largura: W, altura: H } = o;
  const r = prng(o.semente * 7919 + 13);
  const u = Math.min(W, H) / 1080;
  const passo = 10 * u;
  const mov = Math.max(0, Math.min(1, o.movimento));
  const esp = 0.45 + Math.max(0, Math.min(1, o.espessura)) * 1.5;
  const qtd = Math.max(1, Math.round(o.quantidade));
  const saida: string[] = [];

  for (let f = 0; f < qtd; f++) {
    const rumo = ruido(r), rumo2 = ruido(r), tinta = ruido(r), corpo = ruido(r);
    const casa = H * ((f + 0.5) / qtd + (r() - 0.5) * (0.95 / qtd));
    const espelha = r() < 0.32;
    const comecaDentro = r() < 0.22;
    const terminaDentro = r() < 0.26;
    const xFim = terminaDentro ? W * (0.55 + r() * 0.4) : W * 1.06;
    const fita = r() < 0.36;
    const base = (fita ? 8 + r() * 13 : 2.2 + r() * 2.2) * u * esp;
    const inclina = (r() - 0.5) * (r() < 0.2 ? 0.55 : 0.14);
    const amp = 0.1 + mov * 0.8;
    const pEvento = 0.003 + mov * 0.017;
    const fr1 = 0.018 + r() * 0.02, fr2 = 0.07 + r() * 0.05;

    let x = comecaDentro ? W * (0.04 + r() * 0.4) : -W * 0.06;
    let y = casa + (r() - 0.5) * H * 0.06;
    let theta = inclina + (r() - 0.5) * amp * 0.6;
    const pts: P[] = [], larg: number[] = [];
    const gotas: { i: number; raio: number }[] = [];

    // Evento em curso: laçada (volta inteira) ou grampo (vai, volta e segue).
    let ev: null | { tipo: "laco" | "grampo"; sinal: number; n: number; pausa: number; k: number; t: number } = null;
    let descanso = 12 + Math.floor(r() * 30);
    const max = Math.ceil((W * 1.2) / passo) * 3;

    for (let i = 0; i < max; i++) {
      let extra = 0;
      if (ev) {
        ev.t++;
        if (ev.tipo === "laco") {
          const t = Math.min(1, ev.t / ev.n);
          // Demora mais nos trechos horizontais: a laçada sai achatada, como no traço à mão.
          extra = ev.sinal * (2 * Math.PI * t - ev.k * Math.sin(4 * Math.PI * t));
          if (t >= 1) { ev = null; descanso = 25 + Math.floor(r() * 50); extra = 0; }
        } else {
          const a = ev.n, b = ev.n + ev.pausa, c = ev.n * 2 + ev.pausa;
          if (ev.t <= a) extra = ev.sinal * Math.PI * suave(ev.t / a);
          else if (ev.t <= b) extra = ev.sinal * Math.PI;
          else if (ev.t <= c) extra = ev.sinal * Math.PI * (1 - suave((ev.t - b) / (c - b)));
          if (ev.t === a || ev.t === b) { if (r() < 0.7) gotas.push({ i: pts.length, raio: (8 + r() * 13) * u * Math.sqrt(esp) }); }
          if (ev.t >= c) { ev = null; descanso = 30 + Math.floor(r() * 50); extra = 0; }
        }
      } else if (descanso > 0) {
        descanso--;
      } else if (r() < pEvento && x > W * 0.05 && x < W * 0.9) {
        const laco = r() < 0.45;
        ev = {
          tipo: laco ? "laco" : "grampo", sinal: r() < 0.5 ? 1 : -1,
          n: laco ? 20 + Math.floor(r() * 26) : 7 + Math.floor(r() * 7),
          pausa: 8 + Math.floor(r() * r() * 70), k: 0.2 + r() * 0.2, t: 0,
        };
      }

      const puxa = Math.max(-0.5, Math.min(0.5, ((casa - y) / H) * 2.2));
      const alvo = inclina + puxa + amp * ((rumo(i * fr1) - 0.5) * 1.7 + (rumo2(i * fr2) - 0.5) * 0.35);
      theta += (alvo - theta) * 0.16;

      const ang = theta + extra;
      pts.push({ x, y });
      let w = base * (0.55 + tinta(i * 0.09) * 0.75 + (r() - 0.5) * 0.12);
      if (fita) w *= 0.12 + Math.pow(corpo(i * 0.022), 1.6) * 1.9;
      larg.push(Math.max(1.3 * u, w));
      if (!ev && r() < 0.013) gotas.push({ i: pts.length - 1, raio: Math.max(w * 0.85, (5 + r() * r() * 20) * u * Math.sqrt(esp)) });

      x += Math.cos(ang) * passo;
      y += Math.sin(ang) * passo * 0.82;
      if (!ev && x > xFim) break;
    }
    if (pts.length < 4) continue;

    // Pontas dentro da peça: o fio afina e termina numa gota.
    const ult = pts.length - 1;
    if (comecaDentro) gotas.push({ i: 0, raio: (10 + r() * 13) * u * Math.sqrt(esp) });
    if (terminaDentro) gotas.push({ i: ult, raio: (9 + r() * 13) * u * Math.sqrt(esp) });

    const vira = (p: P): P => (espelha ? { x: W - p.x, y: p.y } : p);
    const linha = pts.map(vira);
    saida.push(contorno(linha, larg));
    for (const g of gotas) {
      const c = linha[Math.min(ult, g.i)];
      saida.push(gota(r, c, g.raio));
      const sat = Math.floor(r() * 3);
      for (let s = 0; s < sat; s++) {
        const viz = linha[Math.max(0, Math.min(ult, g.i + Math.round((r() - 0.5) * 6)))];
        saida.push(gota(r, { x: viz.x + (r() - 0.5) * g.raio * 1.6, y: viz.y + (r() - 0.5) * g.raio * 0.9 }, g.raio * (0.45 + r() * 0.5)));
      }
    }
  }
  return saida;
}
