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