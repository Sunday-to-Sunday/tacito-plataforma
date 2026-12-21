"use client";
import { useRef, useState } from "react";
import { CORES, LOGO_SOBRE, cor, urlAtivo } from "@/lib/brand";

const MIN = 96; // proposta de largura mínima em tela, em px

export default function LogoPlayground() {
  const [fundo, setFundo] = useState("carbone");
  const [foto, setFoto] = useState<{ url: string; escura: boolean } | null>(null);
  const [versao, setVersao] = useState<"vertical" | "wordmark">("vertical");
  const [largura, setLargura] = useState(220);
  const arquivo = useRef<HTMLInputElement>(null);

  const cLogo = foto ? (foto.escura ? "pomodoro" : "vino") : LOGO_SOBRE[fundo];
  const nomeLogo = cLogo === "pomodoro" ? "Pomodoro (vermelho)" : "Vino";
  const caminho = `logo/tacito_logo_${versao}_${cLogo}_v1`;

  const lerFoto = (f: File) => {
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 32;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0, 32, 32);
      const d = ctx.getImageData(0, 0, 32, 32).data;
      let soma = 0;
      for (let i = 0; i < d.length; i += 4) soma += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      setFoto({ url, escura: soma / (d.length / 4) < 128 });
    };
    img.src = url;
  };

  return (
    <div className="duas">
      <div className="palco" style={foto ? { backgroundImage: `url(${foto.url})` } : { background: cor(fundo).hex }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={urlAtivo(`${caminho}.svg`)} alt={`Logo Tácito em ${nomeLogo}`} style={{ width: largura, maxWidth: "80%" }} />
      </div>
      <div style={{ display: "grid", gap: 18 }}>
        <div className="campo">
          <span>Escolha o fundo</span>
          <div className="chips">
            {CORES.filter((c) => c.id !== "pomodoro").map((c) => (
              <button key={c.id} className="amostra" style={{ background: c.hex }} aria-label={c.nome} title={c.nome}
                aria-pressed={!foto && fundo === c.id} onClick={() => { setFoto(null); setFundo(c.id); }} />
            ))}
          </div>
          <div className="linha">
            <button className="btn peq" onClick={() => arquivo.current?.click()}>Testar sobre uma foto sua</button>
            <input ref={arquivo} type="file" accept="image/*" className="sr" onChange={(e) => e.target.files?.[0] && lerFoto(e.target.files[0])} />
          </div>
          <small className="muted">A foto não sai do seu aparelho.</small>
        </div>
        <div className="campo">
          <span>Versão</span>
          <div className="chips">
            <button className="chip" aria-pressed={versao === "vertical"} onClick={() => setVersao("vertical")}>Vertical</button>
            <button className="chip" aria-pressed={versao === "wordmark"} onClick={() => setVersao("wordmark")}>Só a assinatura</button>
          </div>
        </div>
        <label className="campo">
          <span>Tamanho: {largura}px de largura</span>
          <input type="range" min={48} max={420} value={largura} onChange={(e) => setLargura(+e.target.value)} />
        </label>
        <p className="regra" aria-live="polite">
          <b>Versão certa para este fundo:</b> logo {nomeLogo}.
          {foto ? " Sobre foto, posicione o logo numa área lisa, sem detalhes atrás." : ` Fundo ${cor(fundo).nome}.`}
        </p>
        {largura < MIN && versao === "vertical" ? (
          <p className="aviso" role="status">
            Pequeno demais: abaixo de {MIN}px o descritor “Signature Pizzeria” fica ilegível. Aumente o logo ou use só a assinatura.{" "}
            <button className="btn peq" onClick={() => setLargura(MIN)}>Corrigir</button>
          </p>
        ) : null}
        <div className="linha">
          <a className="btn cheio" href={urlAtivo(`${caminho}.png`, true)} download>Baixar este logo em PNG</a>
          <a className="btn" href={urlAtivo(`${caminho}.svg`, true)} download>SVG</a>
        </div>
      </div>
    </div>
  );
}
