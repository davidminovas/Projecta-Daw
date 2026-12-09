# Proves dels endpoints d'àlbums

## GET /albums i GET /albums/:id

**Descripció:** consultar tots els àlbums, un existent i un ID absent.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/albums`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/albums/1B7FA75E-EED8-492C-8547-EB422AAEEC45`

**Esperat:** HTTP 200

3. URL `http://localhost:3000/albums/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404 per l'ID absent.

## POST /albums

**Descripció:** crear un àlbum i validar camps absents i una data impossible.

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/albums`, Body > JSON.

Cas 1 — Dades vàlides:

```json
{"title":"API Test Album","artist_id":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","date":"2026-12-03"}
```

**Esperat:** HTTP 201;

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:** HTTP 400 per dades absents

Cas 3 — Data impossible:

```json
{"title":"Valid title","artist_id":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","date":"2026-02-30"}
```

**Esperat:** HTTP 400 per data invàlida.

## PUT /albums/:id

**Descripció:** actualitzar un àlbum, validar camps absents i provar un àlbum inexistent.

**Peticions a Insomnia:** mètode `PUT`, Body > JSON.

Cas 1 — Actualització vàlida. URL `http://localhost:3000/albums/D51C0B41-54E3-4B6A-A424-4A9D608A2977`:

```json
{"title":"API Album Updated","artist_id":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","date":"2026-12-01"}
```

**Esperat:** HTTP 200;

Cas 2 — Camps obligatoris absents, amb la mateixa URL:

```json
{}
```

**Esperat:** HTTP 400 per dades absents;

Cas 3 — ID inexistent. URL `http://localhost:3000/albums/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`:

```json
{"title":"Missing","artist_id":"BFD7FC76-DF84-4E59-9040-EEF556E079FD","date":"2026-12-01"}
```

**Esperat:** HTTP 404 per l'ID absent.

## DELETE /albums/:id

**Descripció:** eliminar l'àlbum de prova i provar un ID absent.

**Peticions a Insomnia:** mètode `DELETE`, sense body.

1. URL `http://localhost:3000/albums/D51C0B41-54E3-4B6A-A424-4A9D608A2977`

**Esperat:** HTTP 204;

2. URL `http://localhost:3000/albums/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

 **Esperat:** HTTP 404 si no existeix.
