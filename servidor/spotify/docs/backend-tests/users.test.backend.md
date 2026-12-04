# Proves dels endpoints d'usuaris

## GET /users i GET /users/:id

**Descripció:** obtenir la col·lecció, un usuari existent i un identificador absent.

**Peticions a Insomnia:**

1. `GET` `http://localhost:3000/users`

**Esperat:** HTTP 200 amb tots els usuaris


**Peticions a Insomnia:**

2. `GET` `http://localhost:3000/users/51D218C1-5256-481A-A641-709221519F98`

**Esperat:** HTTP 200 amb tots l'id d'un usuari concret 


**Peticions a Insomnia:**

3. `GET` `http://localhost:3000/users/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 200 amb tots l'id d'un usuari concret 



## POST /users

**Descripció:** crear un usuari i comprovar camps absents i un correu superior al límit de 60 caràcters.

**Peticions a Insomnia** — mètode `POST`, URL `http://localhost:3000/users`, Body > JSON:

Cas 1 — Dades vàlides:

```json
{"id":"E13A11A1-40C0-4D05-A2F1-55B9F6421CA1","email":"backend.test.20261203@example.com","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```
**Esperat:** HTTP 201;

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:** HTTP 400;



Cas 3 — Correu superior a 60 caràcters:

```json
{"id":"D13A11A1-40C0-4D05-A2F1-55B9F6421CA1","email":"1234567890123456789012345678901234567890123456789012345678901@example.com","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```

**Esperat:**  HTTP 400  el correu supera el límit.

 ## PUT /users/:id

**Descripció:** modificar les dades d'un usuari existent i provar dades/ID invàlids.

**Peticions a Insomnia** — URL base `http://localhost:3000/users/{id}`, mètode `PUT`, Body > JSON:

Cas 1 — Actualització vàlida, amb `{id}` igual a l'ID de la petició:

```json
{"id":"E13A11A1-40C0-4D05-A2F1-55B9F6421CA1","email":"backend.updated.20261203@example.com","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```

**Esperat:** HTTP 200;

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:**  HTTP 400 per dades absents;


 Cas 3 — ID inexistent:

URL `http://localhost:3000/users/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

```json
{"id":"AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA","email":"missing@example.com","country":"131BADF9-4C0E-4C41-8E26-14D381B01FED"}
```

 HTTP 404 per l'ID absent.

 ## DELETE /users/:id

**Descripció:** eliminar un usuari i provar un ID absent.

**Peticions a Insomnia:** mètode `DELETE`, sense body.

1. `http://localhost:3000/users/E13A11A1-40C0-4D05-A2F1-55B9F6421CA1`

**Esperat:** HTTP 204 per a l'eliminació;

2. `http://localhost:3000/users/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

 **Esperat:** HTTP 404 per l'ID absent.