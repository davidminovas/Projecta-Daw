# Proves dels endpoints de playlists

## GET /playList, GET /playList/:id i GET /playList/:id/tracks

**Descripció:** llegir totes les playlists, una existent, una d'absent i les cançons d'una playlist.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/playList`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/playList/C9684C00-F992-4874-9FAD-5D4ABFCF32F1`

**Esperat:** HTTP 200

3. URL `http://localhost:3000/playList/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404

## POST /playList

**Descripció:** crear una playlist i provar camps absents i un títol de 16 caràcters (límit: 15).

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/playList`, Body > JSON.

Cas 1 — Dades vàlides:

```json
{"tittle":"API Test","user":"E13A11A1-40C0-4D05-A2F1-55B9F6421CA1"}
```

**Esperat:** HTTP 201

Cas 2 — Camps obligatoris absents:

```json
{}
```
**Esperat:** HTTP 400

Cas 3 — Títol superior a 15 caràcters:

```json
{"tittle":"1234567890123456","user":"51D218C1-5256-481A-A641-709221519F98"}
```

**Esperat:** HTTP 400

## PUT /playList/:id

**Descripció:** actualitzar una playlist; provar dades absents i una playlist inexistent.

**Peticions a Insomnia:** mètode `PUT`, Body > JSON.

Cas 1 — Actualització vàlida. URL `http://localhost:3000/playList/219B0E52-7CF3-4A35-99E4-3C8778F71157`:

```json
{"tittle":"API Changed","user":"E13A11A1-40C0-4D05-A2F1-55B9F6421CA1"}
```

**Esperat:** HTTP 200;

Cas 2 — Camps obligatoris absents, amb la mateixa URL:

```json
{}
```

**Esperat:**  HTTP 400

Cas 3 — ID inexistent. URL `http://localhost:3000/playList/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`:

```json
{"tittle":"Missing","user":"E13A11A1-40C0-4D05-A2F1-55B9F6421CA1"}
```

**Esperat:**  HTTP 400

## DELETE /playList/:id

**Descripció:** eliminar la playlist de prova i provar un ID absent.

**Peticions a Insomnia:** mètode `DELETE`, sense body.

1. URL `http://localhost:3000/playList/219B0E52-7CF3-4A35-99E4-3C8778F71157`

**Esperat:** HTTP 204

2. URL `http://localhost:3000/playList/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404