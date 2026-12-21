import { temSessao } from "@/lib/auth";
import { lerAtivo } from "@/lib/storage";

// Entrega o Tácito Studio (ferramenta de ateliê) a partir do armazenamento privado.
export async function GET() {
  if (!(await temSessao())) return new Response("Não autorizado", { status: 401 });
  const html = await lerAtivo("estudio/tacito-studio.html");
  if (!html) return new Response("Estúdio indisponível", { status: 404 });
  return new Response(new Uint8Array(html), {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Frame-Options": "SAMEORIGIN", "Cache-Control": "private, max-age=300" },
  });
}
