# Stage 9: AI log

## Tools
- Gemini

## Conversations
Link: (pune linkul acestei conversații aici)

## Key requests
### 1. Backend propriu în Node.js cu Express și eliminarea json-server
- Asked: Am cerut crearea unui backend propriu în folderul `backend/` folosind Node.js și Express pentru aplicația Petrolul Squad: rute REST CRUD pe `/jucatori`, validare pe server, coduri HTTP corecte, CORS și eliminarea `json-server` din frontend.
- Got: Structura completă `backend/` (`package.json`, `.env.example`, `.gitignore`, `src/server.js`, `src/app.js`, `src/validation.js`, `src/routes/jucatori.js`), actualizarea funcției `request` din `frontend/src/api.js` pentru citirea `body.error` și curățarea `json-server`.
- Changed or rejected: Am adaptat datele inițiale la lotul FC Petrolul Ploiești și am aliniat regulile de validare din `validation.js` cu valorile din `frontend/src/constants.js` (`POSTURI`, `NUME_MAX`).

## What I learned / what did not work
Am învățat cum se construiește un API REST cu Express 5 (`Router`, middleware-urile `cors()` și `express.json()`, tratarea erorilor 400/404/500), de ce browserul blochează cererile între porturile `5173` și `3001` fără antetele CORS și cum se testează rutele din terminal cu `curl`.