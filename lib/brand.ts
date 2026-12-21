// Fonte única dos dados da marca. Tudo aqui veio do Figma da Tácito ou está marcado como proposta.
export const VERSAO = { numero: "1.0", data: "21/12/2026" };

export type Cor = { id: string; nome: string; hex: string; papel: string; clara: boolean };
export const CORES: Cor[] = [
  { id: "carbone", nome: "Carbone", hex: "#2E120E", papel: "Fundo principal da marca. É a cor da casa à noite.", clara: false },
  { id: "vino", nome: "Vino", hex: "#4D060C", papel: "Fundo alternativo e cor dos grafismos sobre Carbone.", clara: false },
  { id: "san-marzano", nome: "San Marzano", hex: "#980C14", papel: "Fundo de destaque para peças pontuais.", clara: false },
  { id: "crosta", nome: "Crosta", hex: "#AF5828", papel: "Fundo quente de apoio.", clara: true },
  { id: "pomodoro", nome: "Pomodoro", hex: "#ED051D", papel: "O acento. Cor do logo sobre fundos escuros.", clara: false },
  { id: "semola", nome: "Semola", hex: "#B39362", papel: "Fundo claro de apoio e textos secundários sobre escuro.", clara: true },
  { id: "fior-di-latte", nome: "Fior di Latte", hex: "#EBE7DB", papel: "Fundo claro principal e texto sobre fundos escuros.", clara: true },
];
export const cor = (id: string) => CORES.find((c) => c.id === id)!;

// Do Figma (slides 18 a 23): logo Pomodoro sobre Carbone, Vino e San Marzano; logo Vino sobre Crosta, Semola e Fior di Latte.
export const LOGO_SOBRE: Record<string, "pomodoro" | "vino"> = {
  carbone: "pomodoro", vino: "pomodoro", "san-marzano": "pomodoro",
  crosta: "vino", semola: "vino", "fior-di-latte": "vino", pomodoro: "vino",
};

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function luminancia(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
/** Conversão matemática simples, sem perfil de cor. Serve de referência, não de especificação para gráfica. */
export function cmykReferencia(hex: string): [number, number, number, number] {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return [0, 0, 0, 100];
  return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map((v) => Math.round(v * 100)) as [number, number, number, number];
}

export type Capitulo = { slug: string; titulo: string; leigo: string; tese: string; grupo: "Marca" | "Arquivos" | "Criar"; busca: string };
export const CAPITULOS: Capitulo[] = [
  { slug: "conceito", titulo: "Conceito", leigo: "O que é a Tácito", tese: "O que está implícito não precisa ser dito.", grupo: "Marca", busca: "sobre marca atributos conceito tacito significado" },
  { slug: "logo", titulo: "Logo", leigo: "Baixar o logo", tese: "O logo é a assinatura da casa.", grupo: "Marca", busca: "logo logotipo marca assinatura branco vermelho png svg selo monograma" },
  { slug: "cores", titulo: "Cores", leigo: "Cores da marca", tese: "Sete cores, um acento por peça.", grupo: "Marca", busca: "cor cores paleta vermelho vinho bege hex rgb cmyk" },
  { slug: "tipografia", titulo: "Tipografia", leigo: "Fontes da marca", tese: "Três fontes, cada uma com um papel.", grupo: "Marca", busca: "fonte fontes letra tipografia ashcroft dm sans mono" },
  { slug: "grafismo", titulo: "Grafismo", leigo: "Fundos e fios", tese: "Fios de molho desenhados à mão.", grupo: "Marca", busca: "grafismo fundo fios textura pattern ilustracao" },
  { slug: "fotografia", titulo: "Fotografia", leigo: "Como são as fotos", tese: "Luz baixa, pessoas implícitas, pizza de verdade.", grupo: "Marca", busca: "foto fotos fotografia imagem imagens" },
  { slug: "motion", titulo: "Motion", leigo: "Animações", tese: "O logo se escreve como uma assinatura.", grupo: "Marca", busca: "animacao motion video gif movimento" },
  { slug: "key-visuals", titulo: "Key visuals", leigo: "Peças-mãe", tese: "As peças que dão o tom de todas as outras.", grupo: "Arquivos", busca: "kv key visual peca poster cartaz cardapio" },
  { slug: "aplicacoes", titulo: "Aplicações", leigo: "A marca em uso", tese: "A marca no mundo real.", grupo: "Arquivos", busca: "mockup aplicacao fachada caixa cardapio papelaria sacola avental louca letreiro" },
  { slug: "videocase", titulo: "Videocase", leigo: "Vídeo da marca", tese: "A história da identidade em vídeo.", grupo: "Arquivos", busca: "video videocase case filme" },
  { slug: "downloads", titulo: "Downloads", leigo: "Baixar arquivos", tese: "Chegue com uma necessidade, saia com o arquivo certo.", grupo: "Arquivos", busca: "baixar download arquivos kit zip grafica social dicionario" },
  { slug: "estudio", titulo: "Estúdio Tácito", leigo: "Criar um grafismo", tese: "Crie dentro das regras da marca e exporte.", grupo: "Criar", busca: "criar gerar grafismo post story fundo estudio compor" },
  { slug: "ia", titulo: "Arquivos para IA", leigo: "Usar com IA", tese: "As regras em texto, para qualquer assistente seguir.", grupo: "Criar", busca: "ia inteligencia artificial prompt chatgpt claude markdown" },
];

export type Arquivo = { formato: string; caminho: string; para: string };
export type Ativo = {
  id: string; nome: string; categoria: "Logo" | "Grafismo" | "Ilustração" | "Key visual" | "Aplicação" | "Tipografia";
  quando: string; fundo?: string; previa?: string; arquivos: Arquivo[]; busca: string;
};
const PARA = {
  svg: "SVG: para designer e site. Amplia sem perder qualidade.",
  png: "PNG: para redes sociais e apresentações. Fundo transparente.",
  pngFundo: "PNG: imagem pronta para usar como fundo.",
  pngPeca: "PNG: a peça inteira, em 1920 × 1080.",
};
export type CorLogo = "pomodoro" | "vino" | "semola" | "crosta";
export const NOME_COR: Record<CorLogo, string> = { pomodoro: "Pomodoro", vino: "Vino", semola: "Semola", crosta: "Crosta" };
/** Fundo em que cada cor de logo é mostrada na prévia. */
export const FUNDO_DA_COR: Record<CorLogo, string> = { pomodoro: "carbone", vino: "fior-di-latte", semola: "san-marzano", crosta: "carbone" };
export type Assinatura = { id: string; nome: string; quando: string; cores: CorLogo[]; busca: string };
// As sete assinaturas da apresentação final (capítulo 05). A sétima, "completa", fica fora dos downloads: ver capítulo de Logo.
export const ASSINATURAS: Assinatura[] = [
  { id: "vertical", nome: "Vertical", quando: "A versão principal. Use sempre que houver espaço em altura.", cores: ["pomodoro", "vino"], busca: "principal empilhado" },
  { id: "horizontal", nome: "Horizontal", quando: "Para espaços largos e baixos: cabeçalho de site, rodapé, assinatura de e-mail, faixa.", cores: ["pomodoro", "vino"], busca: "deitado cabecalho rodape email" },
  { id: "wordmark", nome: "Só a assinatura", quando: "Para tamanhos pequenos ou quando o descritor já aparece em outro lugar da peça.", cores: ["pomodoro", "vino"], busca: "sem descritor so nome pequeno" },
  { id: "arco", nome: "Em arco", quando: "Versão de carimbo, com BRA e SP. Para relevo, bordado, carimbo e peças redondas.", cores: ["pomodoro", "vino"], busca: "arco carimbo relevo bordado bra sp" },
  { id: "selo-oval", nome: "Selo oval", quando: "Selo de fechamento: caixa, adesivo, porta-copo, lacre.", cores: ["semola", "pomodoro", "vino"], busca: "selo oval adesivo caixa lacre porta-copo" },
  { id: "monograma", nome: "Monograma T", quando: "Para espaços mínimos: foto de perfil, favicon, botão, gelo, louça.", cores: ["crosta", "pomodoro", "vino"], busca: "monograma t icone avatar perfil favicon" },
  { id: "monograma-nome", nome: "Monograma com nome", quando: "Monograma com o nome em Ashcroft. Para rodapé de impressos e nota fiscal.", cores: ["crosta", "pomodoro", "vino"], busca: "monograma nome rodape nota" },
];
const logos: Ativo[] = ASSINATURAS.flatMap((a) => a.cores.map((c): Ativo => ({
  id: `logo-${a.id}-${c}`,
  nome: `Logo ${a.nome.toLowerCase()} · ${NOME_COR[c]}`,
  categoria: "Logo",
  quando: a.quando,
  fundo: FUNDO_DA_COR[c],
  arquivos: [
    { formato: "SVG", caminho: `logo/tacito_logo_${a.id}_${c}_v1.svg`, para: PARA.svg },
    { formato: "PNG", caminho: `logo/tacito_logo_${a.id}_${c}_v1.png`, para: PARA.png },
  ],
  busca: `logo logotipo assinatura ${a.id} ${a.busca} ${c} ${c === "pomodoro" ? "vermelho fundo escuro" : c === "vino" ? "vinho escuro fundo claro" : ""}`,
})));
export const APLICACOES: [string, string][] = [
  ["fachada", "Fachada"], ["letreiro", "Letreiro luminoso"], ["vitrine", "Adesivo de vitrine"], ["assinatura", "Assinatura na parede"],
  ["ambiente", "Assinatura na massa"], ["pizza-box", "Caixa de pizza"], ["paper-bag", "Sacola de papel"], ["tote-bag", "Ecobag"],
  ["avental", "Avental"], ["menu-capa", "Capa do cardápio"], ["menu-pagina", "Cardápio aberto"], ["cartao-relevo", "Relevo em papel"],
  ["coaster", "Porta-copo"], ["coasters", "Porta-copos na bandeja"], ["prato", "Louça"], ["gelo", "Gelo com monograma"], ["nota-fiscal", "Nota fiscal"],
];
const KVS: [string, string][] = [
  ["01_o-silencio", "O silêncio"], ["02_assinatura", "Assinatura"], ["03_lista", "Lista"],
  ["04_faixa", "Faixa Tácito"], ["05_massa-descansa", "Aqui a massa descansa"], ["06_cardapio", "Cardápio"],
];
export const ATIVOS: Ativo[] = [
  ...logos,
  ...[1, 2, 3].map((i): Ativo => ({
    id: `grafismo-0${i}`, nome: `Grafismo 0${i}`, categoria: "Grafismo",
    quando: "Use como fundo. O fio é Vino e vai sobre Carbone.", previa: `prev/grafismo_0${i}.jpg`,
    arquivos: [
      { formato: "SVG", caminho: `grafismo/tacito_grafismo_0${i}_vino_v1.svg`, para: PARA.svg },
      { formato: "PNG", caminho: `grafismo/tacito_grafismo_0${i}_vino-sobre-carbone_v1.png`, para: PARA.pngFundo },
    ],
    busca: "grafismo fundo fios textura post instagram",
  })),
  {
    id: "ilustracao-mesa", nome: "Ilustração · Mesa", categoria: "Ilustração",
    quando: "Use em cardápio e peças editoriais, em Vino sobre fundo claro.", fundo: "fior-di-latte",
    arquivos: [
      { formato: "SVG", caminho: "ilustracao/tacito_ilustracao_mesa_vino_v1.svg", para: PARA.svg },
      { formato: "PNG", caminho: "ilustracao/tacito_ilustracao_mesa_vino_v1.png", para: PARA.png },
    ],
    busca: "ilustracao desenho vinho taca pizza mesa cardapio",
  },
  ...([["pizzaiolo", "Pizzaiolo"], ["brinde", "Brinde"], ["pizza", "Pizza de cima"], ["forno", "Forno a lenha"]] as const).map(([arq, nome]): Ativo => ({
    id: `ilustracao-${arq}`, nome: `Ilustração · ${nome}`, categoria: "Ilustração",
    quando: "Exemplo feito no Estúdio Tácito, em Vino sobre Fior di Latte.", previa: `ilustracao/tacito_ilustracao_${arq}_v1.png`,
    arquivos: [{ formato: "PNG", caminho: `ilustracao/tacito_ilustracao_${arq}_v1.png`, para: "PNG: 1080 × 1080, pronto para post." }],
    busca: `ilustracao desenho ${nome.toLowerCase()} estudio`,
  })),
  ...KVS.map(([arq, nome]): Ativo => ({
    id: `kv-${arq}`, nome: `Key visual · ${nome}`, categoria: "Key visual",
    quando: "Peça-mãe: referência de composição para criar peças novas.", previa: `prev/kv_${arq}.jpg`,
    arquivos: [{ formato: "PNG", caminho: `kv/tacito_kv_${arq}_v1.png`, para: PARA.pngPeca }],
    busca: `key visual kv peca ${nome.toLowerCase()} cartaz poster`,
  })),
  ...APLICACOES.map(([arq, nome]): Ativo => ({
    id: `aplicacao-${arq}`, nome: `Aplicação · ${nome}`, categoria: "Aplicação",
    quando: "Mockup: simulação para apresentar a marca. Não é arquivo de produção.", previa: `prev/aplicacao_${arq}.jpg`,
    arquivos: [{ formato: "JPG", caminho: `aplicacoes/tacito_aplicacao_${arq}_v1.jpg`, para: "JPG: imagem do mockup em alta." }],
    busca: `mockup aplicacao ${nome.toLowerCase()} ${arq}`,
  })),
  {
    id: "fonte-ashcroft", nome: "Fonte Ashcroft", categoria: "Tipografia",
    quando: "A fonte dos títulos, em 16 estilos. Instale antes de abrir arquivos da marca.",
    previa: "tipografia/tacito_tipografia_ashcroft_especime_v1.png",
    arquivos: [{ formato: "ZIP", caminho: "fonte/tacito_fonte_ashcroft_v1.zip", para: "ZIP: 16 arquivos .otf para instalar no computador." }],
    busca: "fonte ashcroft titulos instalar otf tipografia baixar",
  },
];
export const ativo = (id: string) => ATIVOS.find((a) => a.id === id)!;
export const urlAtivo = (caminho: string, baixar = false) => `/ativos/${caminho}${baixar ? "?baixar=1" : ""}`;

export const PACOTES: Record<string, { nome: string; quem: string; ids: string[]; mensagem: string }> = {
  completo: { nome: "Kit completo", quem: "Tudo o que existe hoje", ids: ATIVOS.map((a) => a.id), mensagem: "" },
  grafica: {
    nome: "Para a gráfica", quem: "Gráfica e fornecedor de impressão",
    ids: [...logos.map((l) => l.id), "grafismo-01", "grafismo-02", "grafismo-03", "ilustracao-mesa", "fonte-ashcroft"],
    mensagem: "Olá! Seguem os arquivos da marca Tácito. Use os SVG (vetor) para impressão. As cores são: Carbone #2E120E, Vino #4D060C, San Marzano #980C14, Crosta #AF5828, Pomodoro #ED051D, Semola #B39362 e Fior di Latte #EBE7DB. Antes de rodar, peço uma prova de cor para aprovação.",
  },
  social: {
    nome: "Para social media", quem: "Quem cuida do Instagram",
    ids: ["logo-vertical-pomodoro", "logo-vertical-vino", "logo-wordmark-pomodoro", "logo-wordmark-vino", "logo-monograma-pomodoro", "logo-monograma-vino", "logo-monograma-crosta", "grafismo-01", "grafismo-02", "grafismo-03", "kv-01_o-silencio", "kv-04_faixa", "kv-05_massa-descansa"],
    mensagem: "Olá! Seguem os arquivos da marca Tácito para redes. Use os PNG. Logo vermelho (Pomodoro) vai sobre fundo escuro; logo vinho (Vino) vai sobre fundo claro. Um acento vermelho por peça. Os key visuals são referência de composição.",
  },
  parceiro: {
    nome: "Para um parceiro", quem: "Evento, collab, app de entrega",
    ids: ["logo-vertical-pomodoro", "logo-vertical-vino", "logo-horizontal-pomodoro", "logo-horizontal-vino"],
    mensagem: "Olá! Segue o logo da Tácito em duas versões: vermelho (Pomodoro) para fundo escuro e vinho (Vino) para fundo claro. Por favor, não altere cor, proporção nem acrescente efeitos, e me envie a peça para aprovação antes de publicar.",
  },
  imprensa: {
    nome: "Para a imprensa", quem: "Jornalista, guia, assessoria",
    ids: ["logo-vertical-pomodoro", "logo-vertical-vino", "kv-01_o-silencio", "aplicacao-fachada", "aplicacao-letreiro", "aplicacao-pizza-box"],
    mensagem: "Olá! Seguem o logo da Tácito (versões para fundo escuro e fundo claro) e uma imagem da identidade. Tácito, signature pizzeria.",
  },
};

export const DICIONARIO: { termo: string; explica: string; usa: string }[] = [
  { termo: "PNG", explica: "Imagem com fundo transparente. Perde qualidade se for muito ampliada.", usa: "Redes sociais, apresentações, Canva." },
  { termo: "SVG", explica: "Desenho em vetor: amplia para qualquer tamanho sem perder qualidade.", usa: "Site, designer, gráfica." },
  { termo: "JPG", explica: "Foto comprimida, sem fundo transparente.", usa: "Fotos em redes e e-mail." },
  { termo: "PDF", explica: "Documento fechado que abre igual em qualquer lugar.", usa: "Enviar para a gráfica e para aprovação." },
  { termo: "EPS", explica: "Formato de vetor antigo, ainda pedido por algumas gráficas.", usa: "Só se a gráfica pedir. O SVG resolve na maioria dos casos." },
  { termo: "Vetor", explica: "Desenho feito de formas matemáticas, não de pontos. Não borra ao ampliar.", usa: "Tudo o que vai ser impresso grande: fachada, caixa, placa." },
  { termo: "HEX", explica: "O código da cor para telas, como #ED051D.", usa: "Site, Canva, Instagram." },
  { termo: "RGB", explica: "Cor feita de luz (vermelho, verde, azul). É a cor da tela.", usa: "Tudo o que é visto em tela." },
  { termo: "CMYK", explica: "Cor feita de tinta (ciano, magenta, amarelo, preto). É a cor do impresso.", usa: "Gráfica. Sempre peça prova de cor." },
  { termo: "Pantone", explica: "Catálogo de tintas prontas, para a cor sair idêntica em qualquer gráfica.", usa: "Embalagem e brindes. A Tácito ainda não tem Pantone definido." },
  { termo: "Mockup", explica: "Simulação de como a marca fica aplicada num objeto real.", usa: "Apresentar ideias. Não é arquivo para produção." },
  { termo: "Área de proteção", explica: "O espaço vazio que precisa sobrar em volta do logo para ele respirar.", usa: "Sempre que o logo estiver perto de texto, foto ou borda." },
  { termo: "Key visual", explica: "Peça-mãe da marca: mostra como logo, cor, texto e foto se combinam.", usa: "Referência para criar peças novas." },
  { termo: "Grafismo", explica: "Elemento gráfico de apoio da marca. Na Tácito, os fios de molho.", usa: "Fundos de post, embalagem, cardápio." },
];

export const TAREFAS: { titulo: string; apoio: string; href: string; busca: string }[] = [
  { titulo: "Preciso do logo", apoio: "A versão certa para cada fundo", href: "/logo#baixar", busca: "logo baixar" },
  { titulo: "Preciso de uma cor", apoio: "Copiar o código com um clique", href: "/cores", busca: "cor hex" },
  { titulo: "Preciso de um fundo para post", apoio: "Gerar um grafismo novo", href: "/estudio", busca: "fundo post instagram" },
  { titulo: "Vou mandar para a gráfica", apoio: "Pacote pronto e mensagem", href: "/downloads#mandar", busca: "grafica imprimir" },
  { titulo: "Quero saber qual fonte usar", apoio: "Papel de cada uma", href: "/tipografia", busca: "fonte letra" },
  { titulo: "Não sei que arquivo é esse", apoio: "Dicionário de arquivos", href: "/downloads#dicionario", busca: "png svg cmyk" },
];
