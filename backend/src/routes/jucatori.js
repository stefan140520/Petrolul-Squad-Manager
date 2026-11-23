import { Router } from "express";
import { parseId, valideazaJucator } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
let jucatori = [
  { id: 1, nume: "Lukas Zima", post: "portar", rezerva: false },
  { id: 2, nume: "N'Lundulu Dan", post: "fundas", rezerva: false },
  { id: 3, nume: "Paul Papp", post: "fundas", rezerva: false },
  { id: 4, nume: "Sergiu Hanca", post: "mijlocas", rezerva: false },
  { id: 5, nume: "Martins Rodrigo", post: "atacant", rezerva: false },
  { id: 6, nume: "Lucho Vega", post: "atacant", rezerva: true },
  { id: 7, nume: "Tutu Mark", post: "mijlocas", rezerva: true },
];
let nextId = 8;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = jucatori.findIndex((j) => j.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Jucătorul nu există" });
  }
  return index;
}

// GET /jucatori
router.get("/", (req, res) => {
  res.json(jucatori);
});

// GET /jucatori/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(jucatori[index]);
});

// POST /jucatori
router.post("/", (req, res) => {
  const { erori, date } = valideazaJucator(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const jucator = { id: nextId++, ...date };
  jucatori.push(jucator);
  res.status(201).json(jucator);
});

// PATCH /jucatori/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaJucator(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  jucatori[index] = { ...jucatori[index], ...date };
  res.json(jucatori[index]);
});

// DELETE /jucatori/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  jucatori.splice(index, 1);
  res.status(204).end();
});

export default router;