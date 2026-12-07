# Stage 11: AI log

## Tools
- Claude (Claude Code)

## Conversations
Link: (pune linkul acestei conversații aici)

## Key requests
### 1. Conturi de antrenor, JWT și separarea lotului pe utilizator
- Asked: Am cerut implementarea Etapei 11 după ghid, adaptată la Petrolul Squad: înregistrare și autentificare cu parole hash (bcrypt), token JWT, protejarea rutei `/jucatori` cu un middleware și separarea jucătorilor pe antrenori.
- Got: În backend: `routes/auth.js` (`/auth/register`, `/auth/login`, `/auth/me`), `middleware/auth.js` (`requireAuth`), verificarea `JWT_SECRET` la pornire în `server.js`, `DEMO_USER_ID` înlocuit cu `req.user.id` în toate interogările din `routes/jucatori.js`, doi antrenori demo cu parole hash în `schema.sql`. În frontend: token-ul salvat și trimis automat din `api.js`, `AuthContext`, `ProtectedRoute`, paginile `LoginPage` și `RegisterPage`, numele antrenorului și butonul Ieșire în antet.
- Changed or rejected: Am adaptat conturile demo la tema proiectului (`ana@petrolul.local` cu prima echipă, `bogdan@petrolul.local` cu echipa a doua și U21) și am păstrat butonul de mod întunecat din antet. Regula de lint din `AuthContext.jsx` are numele din oxlint (`react/only-export-components`), nu cel din ESLint.

## What I learned / what did not work
(completează cu propriile observații: de exemplu de ce `user_id` se ia doar din token, de ce răspunsul este 404 și nu 403 pentru jucătorul altui antrenor și ce compromis face păstrarea token-ului în `localStorage`)
