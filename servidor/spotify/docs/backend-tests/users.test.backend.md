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





