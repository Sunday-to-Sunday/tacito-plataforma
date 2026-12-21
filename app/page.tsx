import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>TÁCITO · PLATAFORMA DA MARCA</p>
        <h1 className={styles.title}>Em construção.</h1>
        <p className={styles.text}>
          O hub da marca ainda não foi construído. Esta página existe só para validar o endereço e o acesso por senha.
        </p>
      </div>
    </main>
  );
}
