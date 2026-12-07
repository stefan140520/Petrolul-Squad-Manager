import styles from "./DesprePage.module.css";

const FUNCTII = [
  {
    titlu: "Lotul tău",
    text: "Fiecare antrenor are cont propriu și își vede doar jucătorii lui.",
  },
  {
    titlu: "Titulari și rezerve",
    text: "Bifezi rezervele direct din listă; statisticile se actualizează pe loc.",
  },
  {
    titlu: "Posturi și loturi",
    text: "Filtrezi după post, cauți după nume și împarți jucătorii pe loturi.",
  },
  {
    titlu: "Fișa jucătorului",
    text: "Pe pagina de detaliu modifici sau ștergi un jucător.",
  },
];

const TEHNOLOGII = [
  "React",
  "Vite",
  "React Router",
  "CSS Modules",
  "Node.js + Express",
  "MariaDB (Docker)",
  "JWT + bcrypt",
];

export default function DesprePage() {
  return (
    <section className="panel">
      <div className={styles.hero}>
        <img src="/emblema.jpg" alt="Emblema FC Petrolul" className={styles.emblem} />
        <div>
          <h2>Despre Petrolul Squad</h2>
          <p className={styles.lead}>
            Aplicație web de gestiune a lotului echipei FC Petrolul Ploiești,
            construită pas cu pas în cadrul laboratorului de Tehnologii Web.
          </p>
        </div>
      </div>

      <div className={styles.grid}>
        {FUNCTII.map((f) => (
          <article key={f.titlu} className={styles.card}>
            <h3>{f.titlu}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>

      <h3 className={styles.subtitlu}>Tehnologii folosite</h3>
      <ul className={styles.tehnologii}>
        {TEHNOLOGII.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  );
}
