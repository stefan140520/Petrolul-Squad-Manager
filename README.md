# Petrolul Squad Manager
A web application designed to manage the football squad for Petrolul Ploiești.
It helps the coach organize players by their positions on the pitch and match availability.

## Data model

| Field | Type | Notes |
| --- | --- | --- |
| Player Name | text | required, max 100 chars |
| Status | boolean | toggled from the list, default false (active = Starter, done = Bench/Sub) |
| Position | fixed values | Forward, Midfielder, Defender, Goalkeeper |
| Squad | relation | First Team, Second Team, U21 |
| Coach | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Gheorghe Grozav, active, Forward
2. Paul Papp, done, Defender
3. Sergiu Hanca, active, Midfielder

## AI usage

| Tool | Used for |
| --- | --- |
| Gemini | Understanding project requirements, defining the data model and README template |

Details per stage: see the `ai-log/` folder.

## Stage 4: components
The list is rendered from the data, through two components:
JucatoriList receives the whole array and renders one card per item
JucatorCard receives a single item through props and displays it

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [ ] Stage 5: local state and events



| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/README.md] | read |
| S1-R2 | AI usage section | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-01.md] | read |
| S1-R3 | AI log for stage 1 | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-01.md] | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2e410af3c1587299229678dcc07e8f01defd3264/index.html#L10-L64] | open the page |
| S1-R5 | finished card looks different | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2e410af3c1587299229678dcc07e8f01defd3264/style.css#L120-L124] | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2e410af3c1587299229678dcc07e8f01defd3264/style.css#L132-L135] | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2e410af3c1587299229678dcc07e8f01defd3264/style.css#L137-L151] | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [https://github.com/stefan140520/Petrolul-Squad-Manager/commit/2e410af3c1587299229678dcc07e8f01defd3264] | commit history |git add README.md

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/792371881bacddac3b9c775d91cd7a105de8a348/index.html#L67] | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/792371881bacddac3b9c775d91cd7a105de8a348/jucatori.js#L2-L6] | read |
| S2-R3 | list, count, search, add, toggle, delete | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/792371881bacddac3b9c775d91cd7a105de8a348/jucatori.js#L76-L90] | console output |
| S2-R4 | add rejects empty name and invalid tag | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/792371881bacddac3b9c775d91cd7a105de8a348/jucatori.js#L36-L41] | last 2 console lines |
| S2-R5 | original array unchanged after add | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/792371881bacddac3b9c775d91cd7a105de8a348/jucatori.js#L84] | console line |
| S2-R6 | README Stage 2 section + AI log | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/README.md] | read |
| S2-R7 | commit "Stage 2" pushed | [https://github.com/stefan140520/Petrolul-Squad-Manager/commit/792371881bacddac3b9c775d91cd7a105de8a348] | commit history |
## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2
moved into the main component; the list is still printed raw.

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React projectcd ..
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/frontend/package.json] | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/98654c737ff48faca5911a172e1ad0e861562c87/frontend/src/App.jsx#L11-L21] | edit data, save |
| S3-R3 | data from README, not from the example | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/98654c737ff48faca5911a172e1ad0e861562c87/frontend/src/App.jsx#L2-L6] | compare with README |
| S3-R4 | stage 1 styles reused | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/frontend/src/App.css] | look at the page |
| S3-R5 | node_modules ignored, build passes | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/frontend/.gitignore] | npm run build |
| S3-R6 | README Stage 3 section + AI log | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/README.md], [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-03.md] | read |
| S3-R7 | commit "Stage 3" pushed | [https://github.com/stefan140520/Petrolul-Squad-Manager/commit/98654c737ff48faca5911a172e1ad0e861562c87] | commit history |

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S4-R1 | 2+ components in src/components/ | [https://github.com/stefan140520/Petrolul-Squad-Manager/tree/main/frontend/src/components] | open folder |
| S4-R2 | card receives data through props | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/25b93e81b5e7e1b9f087eba4ccb8e8ee36596aec/frontend/src/components/JucatorCard.jsx#L9-L21] | read |
| S4-R3 | map + key={id}, no console warnings | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/25b93e81b5e7e1b9f087eba4ccb8e8ee36596aec/frontend/src/components/JucatoriList.jsx#L12-L13] | F12, Console |
| S4-R4 | message for empty list | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/25b93e81b5e7e1b9f087eba4ccb8e8ee36596aec/frontend/src/components/JucatoriList.jsx#L5] | set array to [] |
| S4-R5 | state changes the card look | [Lhttps://github.com/stefan140520/Petrolul-Squad-Manager/blob/25b93e81b5e7e1b9f087eba4ccb8e8ee36596aec/frontend/src/components/JucatorCard.jsx#L11] | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/README.md], [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-04.md] | read |
| S4-R7 | commit "Stage 4" pushed | [https://github.com/stefan140520/Petrolul-Squad-Manager/commit/25b93e81b5e7e1b9f087eba4ccb8e8ee36596aec] | commit history |

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page,
and the counters in the header follow automatically. A button in the
header switches between light and dark mode. Changes are lost on refresh,
which is what stage 6 and stage 10 fix.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [ ] Stage 7: form and validation

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState, in App | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/55ea3eedfa95967443aeac7a237fe20a723054f2/frontend/src/App.jsx#L20] | read |
| S5-R2 | toggling changes state and card look | [] | click a checkbox |
| S5-R3 | delete removes the item | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/55ea3eedfa95967443aeac7a237fe20a723054f2/frontend/src/App.jsx#L24 ] | click Delete |
| S5-R4 | header counter derived, not in state | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/55ea3eedfa95967443aeac7a237fe20a723054f2/frontend/src/App.jsx#L24] | toggle, watch header |
| S5-R5 | immutable updates (no push, splice) | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/55ea3eedfa95967443aeac7a237fe20a723054f2/frontend/src/App.jsx#L43] | read |
| S5-R6 | light/dark toggle: state + data-theme | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/55ea3eedfa95967443aeac7a237fe20a723054f2/frontend/src/App.jsx#L31] | click the button |
| S5-R7 | no console warnings; README + AI log | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/55ea3eedfa95967443aeac7a237fe20a723054f2/frontend/src/App.jsx#L36] [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/55ea3eedfa95967443aeac7a237fe20a723054f2/frontend/src/App.css#L204-L212] | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/README.md] | commit history |

## Stage 6: data from a mock API
The list is served by json-server from db.json. The app fetches it on load
and shows a loading state and an error state.

```bash
npm run api    # terminal 1, http://localhost:3001
npm run dev    # terminal 2, http://localhost:5173
## Stage 6 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S6-R1 | npm run api starts, route shows JSON | [package.json / db.json](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/e0009a7d7f094bb73667a29fbeda0003d18331ef/frontend/package.json#L11) | open localhost:3001/jucatori |
| S6-R2 | data no longer in React code | [App.jsx useState([])](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/e0009a7d7f094bb73667a29fbeda0003d18331ef/frontend/src/App.jsx#L10) | read |
| S6-R3 | loading message while waiting | [App.jsx loading state](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/e0009a7d7f094bb73667a29fbeda0003d18331ef/frontend/src/App.jsx#L87) | -delay 3000 |
| S6-R4 | error message when API is down | [App.jsx error state](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/e0009a7d7f094bb73667a29fbeda0003d18331ef/frontend/src/App.jsx#L88-L92) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [src/api.js + .env.example](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/e0009a7d7f094bb73667a29fbeda0003d18331ef/frontend/src/api.js#L5) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md & ai-log/etapa-06.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6" pushed | [Commit Stage 6](https://github.com/stefan140520/Petrolul-Squad-Manager/commit/e0009a7d7f094bb73667a29fbeda0003d18331ef) | commit history |

## Stage 7: form and validation
Players can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.

## Status
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [ ] Stage 8: routing and detail page
## Stage 7 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S7-R1 | controlled form: value + onChange on every field | [JucatorForm.jsx](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1c2e73c6e3bbad32b0de9f28da15c6a646c120ac/frontend/src/components/JucatorForm.jsx#L51-L54) | read |
| S7-R2 | empty title shows an error, nothing is sent | [JucatorForm.jsx (valideaza)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1c2e73c6e3bbad32b0de9f28da15c6a646c120ac/frontend/src/components/JucatorForm.jsx#L18) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx (handleAdd) & api.js](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1c2e73c6e3bbad32b0de9f28da15c6a646c120ac/frontend/src/App.jsx#L23-L32) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx (handleToggle / handleDelete)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1c2e73c6e3bbad32b0de9f28da15c6a646c120ac/frontend/src/App.jsx#L45) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [JucatorForm.jsx (handleSubmit)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1c2e73c6e3bbad32b0de9f28da15c6a646c120ac/frontend/src/components/JucatorForm.jsx#L37-L45) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json & JucatorCard.jsx](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/tw.json) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md & ai-log/etapa-07.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [Commit Stage 7](https://github.com/stefan140520/Petrolul-Squad-Manager/commit/b5932380d6fae2e938bee684119ee451b0c13629) | commit history |

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes, server-side validation and CORS. Data is still kept in memory and
resets on restart.

## How to run
```bash
cd backend && npm install && npm run dev     # terminal 1, port 3001
cd frontend && npm install && npm run dev    # terminal 2, port 5173
## Stage 9 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1e1929ba63eb30eea10ac98ea45effe18bed90f6/backend/package.json#L9), [server.js](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/backend/src/server.js) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [routes/jucatori.js](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1e1929ba63eb30eea10ac98ea45effe18bed90f6/backend/src/routes/jucatori.js#L46) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1e1929ba63eb30eea10ac98ea45effe18bed90f6/backend/src/routes/jucatori.js#L46) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/frontend/package.json), [api.js](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/1e1929ba63eb30eea10ac98ea45effe18bed90f6/frontend/src/api.js#L11) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js (cors)](LINK_S9_R5) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/README.md), [ai-log/etapa-09.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [Commit Stage 9](https://github.com/stefan140520/Petrolul-Squad-Manager/commit/1e1929ba63eb30eea10ac98ea45effe18bed90f6) | commit history |

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (`users`, `loturi`, `jucatori`),
with foreign keys, parameterized queries and a LEFT JOIN that brings the squad
name (`lot_nume`) with every player. Editing and deleting are done on the
detail page, with the same form used for adding.

```bash
cp .env.example .env                 # root: passwords for the database container
docker compose up -d                 # starts MariaDB, runs database/schema.sql
cd backend && cp .env.example .env   # same DB_USER / DB_PASSWORD / DB_NAME / DB_PORT
npm install && npm run dev           # terminal 1, port 3001
cd frontend && npm install && npm run dev    # terminal 2, port 5173
```

Reset to the test data: `docker compose down -v`, then `docker compose up -d`.

## Status
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [ ] Stage 11: authentication with JWT

## Stage 10 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L19-L48](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/database/schema.sql#L19-L48) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml (volume)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/docker-compose.yml#L17-L21) | restart, refresh |
| S10-R3 | list shows the squad name via JOIN | [routes/jucatori.js (SELECT_JUCATOR)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/backend/src/routes/jucatori.js#L10-L17) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [JucatorDetaliuPage.jsx#L44-L59](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/frontend/src/pages/JucatorDetaliuPage.jsx#L44-L59), [buttons](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/frontend/src/pages/JucatorDetaliuPage.jsx#L154-L169), [JucatoriPage.jsx (add, toggle)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/frontend/src/pages/JucatoriPage.jsx#L44-L66) | try each |
| S10-R5 | no SQL built from client values | [routes/jucatori.js (all queries use ?)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/backend/src/routes/jucatori.js#L24-L112) | search for ${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/.gitignore#L5-L6), [backend/.env.example](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/backend/.env.example#L7) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2469a6a9c8a03abf805a32915ff9e1370e497fc0/README.md#L184-L203), [ai-log/etapa-10.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [Commit Stage 10](https://github.com/stefan140520/Petrolul-Squad-Manager/commit/2469a6a9c8a03abf805a32915ff9e1370e497fc0) | commit history |

## Stage 11: authentication
Register and login with hashed passwords (bcrypt) and JWT. Every player belongs
to a coach, and the user id always comes from the token, never from the request
body. Demo accounts: ana@petrolul.local and bogdan@petrolul.local,
password parola123.

`backend/.env` needs `JWT_SECRET` (at least 32 characters), generated with:
`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
After changing the schema: `docker compose down -v`, then `docker compose up -d`.

## Status
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

## Stage 11 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js#L27-L54](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/backend/src/routes/auth.js#L27-L54) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L57-L73](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/backend/src/routes/auth.js#L57-L73) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L24](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/backend/src/app.js#L24), [middleware/auth.js](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/backend/src/middleware/auth.js#L4-L18) | curl without header |
| S11-R4 | two users see different lists | [routes/jucatori.js (req.user.id)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/backend/src/routes/jucatori.js#L48-L55), [demo data](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/database/schema.sql#L53-L70) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/jucatori.js#L33-L45 (loadJucator)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/backend/src/routes/jucatori.js#L33-L45) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [routes/jucatori.js](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/backend/src/routes/jucatori.js#L7-L8) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L11-L25](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/frontend/src/auth/AuthContext.jsx#L11-L25), [Layout.jsx (logout)](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/frontend/src/components/Layout.jsx#L20-L23) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2/README.md#L219-L232), [ai-log/etapa-11.md](https://github.com/stefan140520/Petrolul-Squad-Manager/blob/main/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [Commit Stage 11](https://github.com/stefan140520/Petrolul-Squad-Manager/commit/2d1da16f69d6a6b36cbe10c59b78e4753a76f2f2) | commit history |
