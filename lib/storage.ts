import { readFile } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";

const TIPOS: Record<string, string> = {
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".pdf": "application/pdf", ".mp4": "video/mp4", ".md": "text/markdown; charset=utf-8", ".zip": "application/zip", ".otf": "font/otf", ".woff2": "font/woff2",
};
export const tipoDe = (p: string) => TIPOS[path.extname(p).toLowerCase()] ?? "application/octet-stream";

/** Só letras, números, ponto, hífen e sublinhado em cada segmento. Barra caminhos que tentam sair da pasta. */
export function caminhoSeguro(segmentos: string[]): string | null {
  if (!segmentos.length || segmentos.some((s) => !/^[a-zA-Z0-9._-]+$/.test(s) || s.startsWith("."))) return null;
  return segmentos.join("/");
}

/** Lê um arquivo da marca: do armazenamento privado da Vercel ou, em desenvolvimento, de uma pasta local. */
export async function lerAtivo(caminho: string): Promise<Buffer | null> {
  const local = process.env.ASSETS_DIR;
  if (local) {
    try { return await readFile(path.join(local, caminho)); } catch { return null; }
  }
  try {
    const r = await get(caminho, { access: "private" });
    if (!r || r.statusCode !== 200) return null;
    return Buffer.from(await new Response(r.stream).arrayBuffer());
  } catch { return null; }
}

export async function gravarAtivo(caminho: string, corpo: Buffer) {
  return put(caminho, corpo, { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: tipoDe(caminho) });
}
