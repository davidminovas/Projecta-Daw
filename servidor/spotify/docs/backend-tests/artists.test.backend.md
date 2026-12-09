# Proves dels endpoints d'artistes

## GET /artists i GET /artists/:id

**Descripció:** llegir la col·lecció, un artista existent i un ID inexistent.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/artists`

**Esperat:** HTTP 200 

2. URL `http://localhost:3000/artists/BFD7FC76-DF84-4E59-9040-EEF556E079FD`

**Esperat:** HTTP 200 

3. URL `http://localhost:3000/artists/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404 

## POST /artists

**Descripció:** crear un artista; provar camps absents i un nom superior al límit de 60 caràcters.

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/artists`, Body > JSON.

Cas 1 — Dades vàlides:

```json
{"artisticName":"API Test Two","name":"Second Test Artist","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```
**Esperat:** HTTP 201;

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:** HTTP 400

Cas 3 — Nom superior a 60 caràcters:

```json
{"artisticName":"A","name":"1234567890123456789012345678901234567890123456789012345678901","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```

**Esperat:** HTTP 400