import { Suspense } from "react";
import styles from "../page.module.css";

export const metadata = { title: "Entrar · Tácito" };

async function LoginForm({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string; de?: string }>;
}) {
  const { erro, de } = await searchParams;
  return (
      <form className={styles.card} method="post" action="/api/login">
        <p className={styles.eyebrow}>TÁCITO · PLATAFORMA DA MARCA</p>
        <label className={styles.label} htmlFor="senha">
          Senha de acesso
        </label>
        <input
          className={styles.input}
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          aria-describedby={erro ? "erro" : undefined}
        />
        {de ? <input type="hidden" name="de" value={de} /> : null}
        {erro ? (
          <p id="erro" role="alert" className={styles.error}>
            Senha incorreta. Tente de novo.
          </p>
        ) : null}
        <button className={styles.button} type="submit">
          Entrar
        </button>
      </form>
  );
}

export default function Login(props: { searchParams: Promise<{ erro?: string; de?: string }> }) {
  return (
    <main className={styles.main}>
      <Suspense fallback={null}>
        <LoginForm searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
