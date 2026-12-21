import { temSessao } from "@/lib/auth";
import { caminhoSeguro, lerAtivo, tipoDe } from "@/lib/storage";

export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (!(await temSessao())) return new Response("Não autorizado", { status: 401 });
  const caminho = caminhoSeguro((await params).path);
  if (!caminho) return new Response("Não encontrado", { status: 404 });
  const corpo = await lerAtivo(caminho);
  if (!corpo) return new Response("Não encontrado", { status: 404 });
  const baixar = new URL(request.url).searchParams.has("baixar");
  return new Response(new Uint8Array(corpo), {
    headers: {
      "Content-Type": tipoDe(caminho),
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
      "Cache-Control": "private, max-age=3600",
      ...(baixar ? { "Content-Disposition": `attachment; filename="${caminho.split("/").pop()}"` } : {}),
    },
  });
}
