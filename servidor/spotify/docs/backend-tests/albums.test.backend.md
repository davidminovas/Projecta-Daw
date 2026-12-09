# Proves dels endpoints d'àlbums

## GET /albums i GET /albums/:id

**Descripció:** consultar tots els àlbums, un existent i un ID absent.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/albums`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/albums/1B7FA75E-EED8-492C-8547-EB422AAEEC45`

**Esperat:** HTTP 200