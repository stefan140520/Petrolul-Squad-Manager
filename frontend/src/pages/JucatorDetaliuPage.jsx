import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import JucatorForm from "../components/JucatorForm.jsx";
import Avatar from "../components/Avatar.jsx";
import {
  deleteJucator,
  fetchJucator,
  fetchLoturi,
  updateJucator,
} from "../api.js";
import { ETICHETE_POSTURI } from "../constants.js";
import styles from "./JucatorDetaliuPage.module.css";

export default function JucatorDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [jucator, setJucator] = useState(null);
  const [loturi, setLoturi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchJucator(id), fetchLoturi()])
      .then(([dateJucator, dateLoturi]) => {
        if (!ignore) {
          setJucator(dateJucator);
          setLoturi(dateLoturi);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateJucator(jucator.id, modificari);
    setJucator(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi jucătorul „${jucator.nume}”?`)) return;
    try {
      await deleteJucator(jucator.id);
      navigate("/"); // înapoi la lot după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă detaliile jucătorului...
      </p>
    );
  }

  if (error && !jucator) {
    return (
      <section className={`panel ${styles.detail}`}>
        <p className="error" data-testid="error">
          Jucătorul nu a putut fi încărcat: {error}
        </p>
        <Link to="/" className={styles.back}>
          ← Înapoi la lot
        </Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        ← Înapoi la lot
      </Link>

      {editare ? (
        <>
          <h2>Editează jucător</h2>
          <JucatorForm
            loturi={loturi}
            initial={jucator}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunță
          </button>
        </>
      ) : (
        <>
          <div className={styles.headerRow} data-post={jucator.post}>
            <Avatar nume={jucator.nume} post={jucator.post} size="lg" />
            <div>
              <h2
                className={
                  jucator.rezerva ? `${styles.title} ${styles.done}` : styles.title
                }
                data-testid="detail-title"
              >
                {jucator.nume}
              </h2>
              <p className={styles.subtitle}>
                {ETICHETE_POSTURI[jucator.post]} · {jucator.lot_nume ?? "Fără lot"} ·{" "}
                {jucator.rezerva ? "Rezervă" : "Titular"}
              </p>
            </div>
            <img
              src="/emblema.jpg"
              alt="Emblema Petrolul"
              className={styles.emblem}
            />
          </div>

          <dl className={styles.fields}>
            <dt>Post</dt>
            <dd>
              <span className={`badge badge-${jucator.post}`}>
                {ETICHETE_POSTURI[jucator.post]}
              </span>
            </dd>

            <dt>Lot</dt>
            <dd>{jucator.lot_nume ?? "Fără lot"}</dd>

            <dt>Status în lot</dt>
            <dd>{jucator.rezerva ? "Rezervă" : "Titular"}</dd>

            <dt>Club</dt>
            <dd>FC Petrolul Ploiești</dd>

            <dt>Stadion</dt>
            <dd>Stadionul „Ilie Oană”, Ploiești</dd>

            <dt>Adăugat la</dt>
            <dd>{new Date(jucator.created_at).toLocaleString("ro-RO")}</dd>

            <dt>ID jucător</dt>
            <dd>#{jucator.id}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
