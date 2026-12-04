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