"use client";
import { useState } from "react";

const PASSOS: Record<string, string[]> = {
  Mac: [
    "Baixe a fonte: o ZIP da Ashcroft nesta página, ou DM Sans e DM Mono no Google Fonts.",
    "Abra o arquivo .zip que foi baixado.",
    "Dê dois cliques em cada arquivo de fonte (.otf ou .ttf).",
    "Clique em “Instalar”. A fonte aparece em todos os programas; se um deles já estava aberto, feche e abra de novo.",
  ],
  Windows: [
    "Baixe a fonte: o ZIP da Ashcroft nesta página, ou DM Sans e DM Mono no Google Fonts.",
    "Clique com o botão direito no .zip e escolha “Extrair tudo”.",
    "Selecione os arquivos de fonte (.otf ou .ttf) e clique com o botão direito.",
    "Escolha “Instalar para todos os usuários”. Reabra o programa em que vai usar.",
  ],
  Canva: [
    "DM Sans e DM Mono já existem no Canva: procure pelo nome na lista de fontes.",
    "Para a Ashcroft, abra “Marca” no menu lateral e entre no Kit de marca (recurso do Canva Pro).",
    "Em “Fontes”, clique em “Carregar uma fonte” e envie os arquivos .otf do ZIP.",
    "Confirme que a Tácito tem o direito de uso. A Ashcroft passa a aparecer na lista de fontes.",
  ],
};

export default function Instalar() {
  const abas = Object.keys(PASSOS);
  const [aba, setAba] = useState(abas[0]);
  return (
    <div className="instalar">
      <div className="abas" role="tablist" aria-label="Onde você vai instalar">
        {abas.map((a) => (
          <button key={a} role="tab" aria-selected={a === aba} aria-controls="passos" onClick={() => setAba(a)}>{a}</button>
        ))}
      </div>
      <ol id="passos" role="tabpanel" aria-label={`Como instalar no ${aba}`}>
        {PASSOS[aba].map((p, i) => (
          <li key={i}><span aria-hidden>{i + 1}</span><p>{p}</p></li>
        ))}
      </ol>
    </div>
  );
}
