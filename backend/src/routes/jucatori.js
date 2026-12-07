import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaJucator } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

// JOIN cu loturi, ca răspunsul să conțină și numele lotului.
// LEFT JOIN păstrează și jucătorii fără lot (lot_nume = NULL).
const SELECT_JUCATOR = `
  SELECT j.id, j.nume, j.rezerva, j.post, j.lot_id,
         l.nume AS lot_nume, j.created_at
  FROM jucatori j
  LEFT JOIN loturi l ON l.id = j.lot_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1
function mapJucator(row) {
  return { ...row, rezerva: Boolean(row.rezerva) };
}

async function getJucator(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_JUCATOR} WHERE j.id = ? AND j.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapJucator(rows[0]) : null;
}

// Validează :id și încarcă jucătorul, sau răspunde cu 400 / 404
async function loadJucator(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const jucator = await getJucator(id, req.user.id);
  if (!jucator) {
    res.status(404).json({ error: "Jucătorul nu există" });
    return null;
  }
  return jucator;
}

// GET /jucatori
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_JUCATOR} WHERE j.user_id = ?
     ORDER BY j.rezerva ASC, j.created_at DESC, j.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapJucator));
});

// GET /jucatori/:id
router.get("/:id", async (req, res) => {
  const jucator = await loadJucator(req, res);
  if (jucator) res.json(jucator);
});

// POST /jucatori
router.post("/", async (req, res) => {
  const { erori, date } = valideazaJucator(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO jucatori (user_id, lot_id, nume, rezerva, post)
     VALUES (?, ?, ?, ?, ?)`,
    [req.user.id, date.lot_id, date.nume, date.rezerva, date.post]
  );
  res.status(201).json(await getJucator(result.insertId, req.user.id));
});

// PATCH /jucatori/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
  const jucator = await loadJucator(req, res);
  if (!jucator) return;

  const { erori, date } = valideazaJucator(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  // Numele coloanelor vin din cheile acceptate de valideazaJucator,
  // nu din ce trimite clientul; valorile rămân parametri (?)
  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE jucatori SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), jucator.id, req.user.id]
  );
  res.json(await getJucator(jucator.id, req.user.id));
});

// DELETE /jucatori/:id
router.delete("/:id", async (req, res) => {
  const jucator = await loadJucator(req, res);
  if (!jucator) return;
  await pool.query("DELETE FROM jucatori WHERE id = ? AND user_id = ?", [
    jucator.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;
