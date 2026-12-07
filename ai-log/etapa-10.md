# Stage 10: AI log

## Tools
- Claude (Claude Code)

## Conversations
Link: (pune linkul acestei conversații aici)

## Key requests
### 1. Mutarea datelor din memorie în MariaDB (Docker) și CRUD complet
- Asked: Am cerut implementarea Etapei 10 după ghid, adaptată la tema Petrolul Squad: bază de date MariaDB în Docker Compose, schemă cu trei tabele, conectarea backendului printr-un pool, interogări parametrizate cu LEFT JOIN și editarea/ștergerea din pagina de detaliu.
- Got: `docker-compose.yml`, `.env.example`, `.gitignore` în rădăcină, `database/schema.sql` (tabelele `users`, `loturi`, `jucatori`, cu chei străine, `ENUM` pentru `post` și `BOOLEAN` pentru `rezerva`), `backend/src/db.js`, `server.js` cu verificarea conexiunii la pornire, rutele `/jucatori` rescrise pe baza de date, ruta nouă `/loturi`, validarea `lot_id`, tratarea erorii `ER_NO_REFERENCED_ROW_2` ca 400; în frontend: `fetchLoturi`, `JucatorForm` refolosibil (adăugare + editare), eticheta lotului pe card și pagina de detaliu cu Editează / Șterge.
- Changed or rejected: Am păstrat denumirile proiectului (`jucatori`, `nume`, `post`, `rezerva`) în loc de `tasks`, `titlu`, `prioritate`, `gata`; a doua tabelă este `loturi` (Prima echipă, Echipa a doua, U21), conform modelului de date din README. Am redenumit `.env.exemple` în `.env.example`, numele pe care îl caută verificarea automată.

## What I learned / what did not work
(completează cu propriile observații: de exemplu de ce `?` previne SQL injection, de ce `schema.sql` rulează doar pe un volum gol și de ce `rezerva` vine din MariaDB ca 0 / 1)
