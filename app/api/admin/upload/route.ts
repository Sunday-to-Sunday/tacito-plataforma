import { temSessao } from "@/lib/auth";
import { caminhoSeguro, gravarAtivo } from "@/lib/storage";

// Sobe um arquivo da marca para o armazenamento privado. Uso: PUT /api/admin/upload?caminho=logo/arquivo.svg
export async function PUT(request: Request) {
  if (!(await temSessao())) return new Response("Não autorizado", { status: 401 });
  const caminho = caminhoSeguro((new URL(request.url).searchParams.get("caminho") ?? "").split("/"));
  if (!caminho) return Response.json({ erro: "caminho inválido" }, { status: 400 });
  const corpo = Buffer.from(await request.arrayBuffer());
  if (!corpo.length) return Response.json({ erro: "arquivo vazio" }, { status: 400 });
  await gravarAtivo(caminho, corpo);
  return Response.json({ ok: true, caminho, bytes: corpo.length });
}
