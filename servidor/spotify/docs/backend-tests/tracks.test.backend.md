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

## PUT /tracks/:id

**Descripció:** actualitzar una cançó i provar dades invàlides i un ID absent.

**Peticions a Insomnia:** mètode `PUT`, Body > JSON.

Cas 1 — Actualització vàlida. URL `http://localhost:3000/tracks/BA30A89B-725A-4C90-A50B-28C2CC30D142`:

```json
{"title":"API Track Updated","artist":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","duration":90}
```

**Esperat:** HTTP 200;

Cas 2 — Camps obligatoris absents, amb la mateixa URL:

```json
{}
```

**Esperat:**  HTTP 400 per dades absents;

Cas 3 — ID inexistent. URL `http://localhost:3000/tracks/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`:

```json
{"title":"Missing","artist":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","duration":10}
```

**Esperat:** HTTP 404 per l'ID absent.

## DELETE /tracks/:id

**Descripció:** eliminar la cançó de prova i provar un ID absent.

**Peticions a Insomnia:** mètode `DELETE`, sense body.

1. URL `http://localhost:3000/tracks/BA30A89B-725A-4C90-A50B-28C2CC30D142`

**Esperat:** HTTP 204 per a l'eliminació;

2. URL `http://localhost:3000/tracks/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404 si no existeix.

## POST /tracks/user/history

**Descripció:** afegir una reproducció a l'historial i comprovar els camps obligatoris.

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/tracks/user/history`, Body > JSON.

Cas 1 — Referències vàlides:

```json
{"user":"51D218C1-5256-481A-A641-709221519F98","track":"B4CDF58A-1846-4C43-A68F-88E86FDBE9D2"}
```
**Esperat:** HTTP 201;

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:** HTTP 400 si falten camps.