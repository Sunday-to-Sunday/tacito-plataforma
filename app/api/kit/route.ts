import { zipSync } from "fflate";
import { temSessao } from "@/lib/auth";
import { ATIVOS, PACOTES, VERSAO } from "@/lib/brand";
import { lerAtivo } from "@/lib/storage";

export async function GET(request: Request) {
  if (!(await temSessao())) return new Response("Não autorizado", { status: 401 });
  const id = new URL(request.url).searchParams.get("pacote") ?? "completo";
  const pacote = PACOTES[id];
  if (!pacote) return new Response("Pacote não encontrado", { status: 404 });
  const arquivos: Record<string, Uint8Array> = {};
  for (const a of ATIVOS.filter((x) => pacote.ids.includes(x.id))) {
    for (const f of a.arquivos) {
      const corpo = await lerAtivo(f.caminho);
      if (corpo) arquivos[f.caminho] = new Uint8Array(corpo);
    }
  }
  if (!Object.keys(arquivos).length) return new Response("Nenhum arquivo disponível", { status: 404 });
  const leia = `Tácito · ${pacote.nome}\nVersão ${VERSAO.numero} · ${VERSAO.data}\n\nLogo Pomodoro (vermelho): sobre fundos escuros.\nLogo Vino: sobre fundos claros.\nSVG para impressão e site. PNG para redes e apresentações.\n`;
  arquivos["LEIA-ME.txt"] = new TextEncoder().encode(leia);
  const zip = zipSync(arquivos, { level: 0 });
  return new Response(new Uint8Array(zip), {
    headers: { "Content-Type": "application/zip", "Content-Disposition": `attachment; filename="tacito_${id}_v${VERSAO.numero}.zip"`, "Cache-Control": "private, no-store" },
  });
}
