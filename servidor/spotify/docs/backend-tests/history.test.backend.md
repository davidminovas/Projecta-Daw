# Proves dels endpoints d'historial

## GET /historys i GET /historys/:id

**Descripció:** llegir l'historial, una entrada existent i una d'inexistent.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/historys`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/historys/CD2D443A-7A97-4285-9560-BBFE2CE17780`

**Esperat:** HTTP 200

3. URL `http://localhost:3000/historys/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:**  HTTP 404