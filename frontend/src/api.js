// Toate cererile HTTP stau aici; componentele nu apelează fetch direct.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (!res.ok) {
    // API-ul propriu răspunde cu { error: "..." }
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export function fetchJucatori() {
  return request("/jucatori");
}

export function fetchJucator(id) {
  return request(`/jucatori/${id}`);
}

export function createJucator(jucator) {
  return request("/jucatori", {
    method: "POST",
    body: JSON.stringify(jucator),
  });
}

export function updateJucator(id, changes) {
  return request(`/jucatori/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteJucator(id) {
  return request(`/jucatori/${id}`, {
    method: "DELETE",
  });
}

// Etapa 10: loturile vin din a doua tabelă (GET /loturi)
export function fetchLoturi() {
  return request("/loturi");
}