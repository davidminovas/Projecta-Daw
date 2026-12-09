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

## POST /historys

**Descripció:** desar una reproducció i rebutjar dades absents o referències inexistents.

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/historys`, Body > JSON.

Cas 1 — Referències vàlides:

```json
{"user":"51D218C1-5256-481A-A641-709221519F98","track":"B4CDF58A-1846-4C43-A68F-88E86FDBE9D2"}
```
**Esperat:** HTTP 201

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:** HTTP 400

Cas 3 — Cançó inexistent:

```json
{"user":"51D218C1-5256-481A-A641-709221519F98","track":"AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA"}
```

**Esperat:** HTTP 400