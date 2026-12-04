# Proves dels endpoints de cançons

## GET /tracks i GET /tracks/:id

**Descripció:** llegir les cançons, una existent i una d'inexistent.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/tracks`

**Esperat:** Obtenir totes les cançons

2. URL `http://localhost:3000/tracks/3679CA71-E2F6-49DE-A645-4363ECE03690`

**Esperat:** HTTP 200 amb dades vàlides;

3. URL `http://localhost:3000/tracks/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

 HTTP 404 quan no existeix.

 ## POST /tracks

**Descripció:** crear una cançó; comprovar camps absents, durada zero i un artista inexistent.

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/tracks`, Body > JSON.

Cas 1 — Dades vàlides:

```json
{"title":"API Test Track","artist":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","duration":75}
```
**Esperat:** HTTP 201

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:**  HTTP 400 invàlids.

Cas 3 — Durada zero:

```json
{"title":"Bad duration","artist":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","duration":0}
```
**Esperat:**  HTTP 400 invàlids.

Cas 4 — Artista inexistent:

```json
{"title":"Bad artist","artist":"AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA","duration":10}
```

**Esperat:**  HTTP 400 invàlids.