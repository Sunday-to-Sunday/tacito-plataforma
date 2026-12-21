# Plataforma Tácito

Hub da marca Tácito e Estúdio Tácito. Site Next.js publicado na Vercel em `tacito.sundaytosunday.cc`.

## Acesso

Todo o site fica atrás de uma senha única. A senha e o segredo da sessão ficam na Vercel, nas variáveis `SITE_PASSWORD` e `AUTH_SECRET`; não estão neste repositório. Trocar qualquer uma das duas encerra as sessões abertas.

## Rodar localmente

```bash
cp .env.example .env.local   # preencha as duas variáveis
npm install
npm run dev
```

Este repositório é público: não coloque aqui arquivos da marca que devam ficar atrás da senha.
