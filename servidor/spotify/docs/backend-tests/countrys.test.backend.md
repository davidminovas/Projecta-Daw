# Proves dels endpoints de països

## GET /countrys

**Descripció:** obtenir els països desats.

**Petició a Insomnia:** mètode `GET`, URL `http://localhost:3000/countrys`, sense body.

**Esperat:** HTTP 200

## GET /countrys/:id

**Descripció:** consultar un país existent i un identificador vàlid inexistent.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/countrys/131BADF9-4C0E-4C41-8E26-14D381B01FED`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/countrys/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404

## POST /countrys

**Descripció:** crear un país i validar camps absents i un nom superior al límit (15 caràcters).

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/countrys`, Body > JSON.

Cas 1 — Dades vàlides:

```json
{"name":"BackendTest"}
```

**Esperat:** HTTP 201

Cas 2 — Camp obligatori absent:

```json
{}
```

**Esperat:** HTTP 400

Cas 3 — Nom superior a 15 caràcters:

```json
{"name":"1234567890123456"}
```

**Esperat:** HTTP 400

## PUT /countrys/:id

**Descripció:** actualitzar un país existent i provar un identificador absent.

**Peticions a Insomnia:** mètode `PUT`, Body > JSON.

Cas 1 — Actualització vàlida. URL `http://localhost:3000/countrys/131BADF9-4C0E-4C41-8E26-14D381B01FED`:

```json
{"id":"131BADF9-4C0E-4C41-8E26-14D381B01FED","name":"BackendTmp"}
```

**Esperat:** HTTP 200

Cas 2 — ID inexistent. URL `http://localhost:3000/countrys/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`:

```json
{"name":"Nonexistent"}
```

**Esperat:** HTTP 404