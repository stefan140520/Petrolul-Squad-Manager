// Validare pe server: datele de la client nu sunt niciodată de încredere.
export const POSTURI = ["portar", "fundas", "mijlocas", "atacant"];
const NUME_MAX = 60;

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaJucator(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.nume !== undefined) {
    if (typeof body.nume !== "string" || body.nume.trim() === "") {
      erori.push("nume este obligatoriu");
    } else if (body.nume.trim().length < 2) {
      erori.push("nume trebuie să aibă cel puțin 2 caractere");
    } else if (body.nume.trim().length > NUME_MAX) {
      erori.push(`nume are maximum ${NUME_MAX} de caractere`);
    } else {
      date.nume = body.nume.trim();
    }
  }

  if (!partial || body.post !== undefined) {
    const p = body.post ?? "mijlocas";
    if (!POSTURI.includes(p)) {
      erori.push(`post trebuie să fie unul din: ${POSTURI.join(", ")}`);
    } else {
      date.post = p;
    }
  }

  if (body.rezerva !== undefined) {
    if (typeof body.rezerva !== "boolean") {
      erori.push("rezerva trebuie să fie true sau false");
    } else {
      date.rezerva = body.rezerva;
    }
  } else if (!partial) {
    date.rezerva = false;
  }

  // null sau lipsă înseamnă fără lot
  if (!partial || body.lot_id !== undefined) {
    const l = body.lot_id ?? null;
    if (l !== null && (!Number.isInteger(l) || l <= 0)) {
      erori.push("lot_id trebuie să fie un id valid sau null");
    } else {
      date.lot_id = l;
    }
  }

  return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}