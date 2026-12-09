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

## PUT /artists/:id

**Descripció:** modificar un artista existent, enviar dades invàlides i actualitzar un ID absent.

**Peticions a Insomnia:** mètode `PUT`, Body > JSON.

Cas 1 — Actualització vàlida. URL `http://localhost:3000/artists/8EB1BF45-6316-4121-9E58-7B03C7545592`:

```json
{"artisticName":"API Changed","name":"Test Artist Updated","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```
**Esperat:** HTTP 200;

Cas 2 — Camps obligatoris absents, amb la mateixa URL:

```json
{}
```

**Esperat:**  HTTP 400;

Cas 3 — ID inexistent. URL `http://localhost:3000/artists/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`:

```json
{"artisticName":"Missing","name":"Missing","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```

**Esperat:**  HTTP 400;

## DELETE /artists/:id

**Descripció:** eliminar un artista existent i un d'inexistent.

**Peticions a Insomnia:** mètode `DELETE`, sense body.

1. URL `http://localhost:3000/artists/8EB1BF45-6316-4121-9E58-7B03C7545592`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/artists/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404