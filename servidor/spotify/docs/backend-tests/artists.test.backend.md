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