import { useEffect, useState } from "react";
import JucatoriList from "../components/JucatoriList.jsx";
import JucatorForm from "../components/JucatorForm.jsx";
import {
  createJucator,
  deleteJucator,
  fetchJucatori,
  fetchLoturi,
  updateJucator,
} from "../api.js";
import { POSTURI } from "../constants.js";
import styles from "./JucatoriPage.module.css";

const PLURAL_POSTURI = {
  portar: "Portari",
  fundas: "Fundași",
  mijlocas: "Mijlocași",
  atacant: "Atacanți",
};

// "Fundaș" și "fundas" se potrivesc la căutare
function normalizeaza(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export default function JucatoriPage() {
  const [jucatori, setJucatori] = useState([]);
  const [loturi, setLoturi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cautare, setCautare] = useState("");
  const [filtruPost, setFiltruPost] = useState("toti");

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        // cele două cereri pleacă în paralel
        const [dateJucatori, dateLoturi] = await Promise.all([
          fetchJucatori(),
          fetchLoturi(),
        ]);
        if (!ignore) {
          setJucatori(dateJucatori);
          setLoturi(dateLoturi);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(jucatorNou) {
    const creat = await createJucator(jucatorNou);
    setJucatori((prev) => [creat, ...prev]); // cei mai noi primii, ca la server
  }

  async function handleToggle(id) {
    const jucator = jucatori.find((j) => j.id === id);
    try {
      const actualizat = await updateJucator(id, { rezerva: !jucator.rezerva });
      setJucatori((prev) => prev.map((j) => (j.id === id ? actualizat : j)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteJucator(id);
      setJucatori((prev) => prev.filter((j) => j.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const titulari = jucatori.filter((j) => !j.rezerva).length;
  const rezerve = jucatori.length - titulari;
  const peNumarPost = Object.fromEntries(
    POSTURI.map((p) => [p.value, jucatori.filter((j) => j.post === p.value).length])
  );

  // Filtrarea se face doar în pagină; lista completă rămâne în state
  const text = normalizeaza(cautare);
  const vizibili = jucatori.filter(
    (j) =>
      (filtruPost === "toti" || j.post === filtruPost) &&
      normalizeaza(j.nume).includes(text)
  );
  const filtruActiv = filtruPost !== "toti" || text !== "";

  return (
    <div className={styles.grid}>
      <aside className={styles.sidebar}>
        <section className="panel">
          <h2>Adaugă jucător</h2>
          <JucatorForm loturi={loturi} onSubmit={handleAdd} />
        </section>

        <section className="panel">
          <h2>Următorul Meci</h2>
          <div className={styles.meciInfo}>
            <span className={styles.meciCompetitie}>SuperLiga • Etapa 14</span>
            <div className={styles.meciEchipe}>
              <strong>FC Petrolul</strong> vs <strong>CFR Cluj</strong>
            </div>
            <p className={styles.meciDetaliu}>📅 31 Octombrie 2026, ora 19:00</p>
            <p className={styles.meciDetaliu}>🏟️ Stadionul „Ilie Oană”, Ploiești</p>
            <div className={styles.meciStatus}>Se joacă acasă 🐺</div>
          </div>
        </section>
      </aside>

      <section className="panel">
        <h2>Lotul meu</h2>
        <p className={styles.summary}>
          {jucatori.length} jucători, dintre care {titulari} titulari
        </p>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă lista...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            {error}
          </p>
        )}

        {!loading && jucatori.length > 0 && (
          <>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statValoare}>{jucatori.length}</span>
                <span className={styles.statEticheta}>Jucători</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValoare}>{titulari}</span>
                <span className={styles.statEticheta}>Titulari</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValoare}>{rezerve}</span>
                <span className={styles.statEticheta}>Rezerve</span>
              </div>
            </div>

            <div className={styles.distributie}>
              <div className={styles.bara} role="img" aria-label="Distribuția pe posturi">
                {POSTURI.filter((p) => peNumarPost[p.value] > 0).map((p) => (
                  <span
                    key={p.value}
                    className={styles.segment}
                    style={{
                      flexGrow: peNumarPost[p.value],
                      background: `var(--${p.value})`,
                    }}
                  />
                ))}
              </div>
              <ul className={styles.legenda}>
                {POSTURI.map((p) => (
                  <li key={p.value}>
                    <span
                      className={styles.punct}
                      style={{ background: `var(--${p.value})` }}
                    />
                    {PLURAL_POSTURI[p.value]} <strong>{peNumarPost[p.value]}</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.toolbar}>
              <input
                type="search"
                className={styles.cautare}
                value={cautare}
                onChange={(e) => setCautare(e.target.value)}
                placeholder="Caută jucător după nume..."
                aria-label="Caută jucător după nume"
              />
              <div className={styles.chips} role="group" aria-label="Filtrează după post">
                <button
                  type="button"
                  className={styles.chip}
                  aria-pressed={filtruPost === "toti"}
                  onClick={() => setFiltruPost("toti")}
                >
                  Toți
                </button>
                {POSTURI.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    className={styles.chip}
                    aria-pressed={filtruPost === p.value}
                    onClick={() => setFiltruPost(p.value)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {!loading &&
          (filtruActiv && vizibili.length === 0 ? (
            <p className={styles.faraRezultate}>
              Niciun jucător nu se potrivește filtrului.{" "}
              <button
                type="button"
                className={styles.reset}
                onClick={() => {
                  setCautare("");
                  setFiltruPost("toti");
                }}
              >
                Arată tot lotul
              </button>
            </p>
          ) : (
            <JucatoriList
              listaJucatori={vizibili}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
      </section>
    </div>
  );
}