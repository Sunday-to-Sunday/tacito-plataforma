import { CORES, LOGO_SOBRE, VERSAO, cor } from "./brand";

export const RESUMO_MD = `# Tácito · resumo da marca para assistentes de IA
Versão ${VERSAO.numero} · ${VERSAO.data}

## O que é
Tácito é uma signature pizzeria: pizzaria contemporânea, casa pequena, produção limitada. O nome vem do latim tacitus: o que está implícito e não precisa ser dito. Confiança sem autopromoção; a pizza fala por si.

## Atributos
É: discreta, precisa, artesanal, contemporânea.
Não é: extrovertida, tradicional, massificada, improvisada, industrial, autopromocional, ostentosa, complicada, distante.

## Logo
- É uma assinatura manuscrita a pincel, com o descritor "SIGNATURE PIZZERIA" em mono caixa-alta.
- NUNCA gere, redesenhe ou imite o logo. Use sempre o arquivo oficial. Se não tiver o arquivo, deixe o espaço reservado e avise.
- Cor do logo por fundo: ${Object.entries(LOGO_SOBRE).filter(([k]) => k !== "pomodoro").map(([f, l]) => `${cor(f).nome} → logo ${cor(l).nome}`).join("; ")}.

## Cores
${CORES.map((c) => `- ${c.nome} ${c.hex}: ${c.papel}`).join("\n")}
Regra: fundos escuros dominam. O vermelho Pomodoro aparece uma vez por peça. Não use cores fora desta lista.

## Tipografia
- Títulos: Aschcroft (serifada display, Peregrin Studio).
- Textos: DM Sans.
- Detalhes (preços, rótulos, descritores): DM Mono em caixa-alta, tamanho pequeno, espaçamento aberto.

## Grafismo
Fios orgânicos finos em Vino sobre Carbone, como fios de molho desenhados à mão. É fundo, nunca protagonista.

## Voz
Frases curtas. Afirma, não promete. Sem exclamação, sem superlativo, sem emoji. Exemplos da marca: "Uma boa pizza, uma boa mesa e uma boa noite." "Sem ingredientes secretos. Só atenção ao básico."

## Nunca
- Inventar endereço, telefone, preço, horário ou handle de rede social.
- Usar fundo branco puro, gradiente, sombra, brilho ou efeito 3D.
- Mostrar pessoas posando ou olhando para a câmera.
`;

export const PROMPT_FOTO = `Fotografia editorial de pizzaria, luz quente e baixa vinda de luminárias e do forno, chiaroscuro com sombras profundas, grão de filme 35mm, profundidade de campo curta. Pizza napoletana autêntica com borda alta e manchas de forno, sobre mesa de madeira escura real, com migalhas e farinha. Pessoas apenas implícitas: mãos, sombras, silhuetas desfocadas, nenhum rosto visível, ninguém posando. Paleta escura e quente: marrom quase preto, vinho, vermelho tomate, tons de trigo. Sem texto, sem logotipo, sem fundo branco, sem luz de estúdio, sem queijo puxando.`;

export const PROMPT_LEGENDA = `Escreva uma legenda de Instagram para a Tácito, signature pizzeria. Tom: discreto, preciso, artesanal, contemporâneo. No máximo 3 frases curtas. Afirme, não prometa. Sem exclamação, sem emoji, sem superlativo, sem hashtag genérica. Não invente endereço, preço, horário nem ingredientes que eu não informar. Assunto: [descreva aqui].`;
