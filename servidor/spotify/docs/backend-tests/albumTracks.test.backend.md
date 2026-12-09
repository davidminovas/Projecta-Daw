# Proves dels endpoints de relacions àlbum-canço

## GET /albumsTracks/:albumId

**Descripció:** consultar les cançons associades a un àlbum amb una relació existent.

**Petició a Insomnia:** mètode `GET`, URL `http://localhost:3000/albumsTracks/D51C0B41-54E3-4B6A-A424-4A9D608A2977`, sense body.

**Esperat:** HTTP 200 i les relacions associades.

## POST /albumsTracks

**Descripció:** afegir una cançó a l'àlbum, rebutjar dades absents i referències inexistents, i detectar duplicats.

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/albumsTracks`, Body > JSON.

Cas 1 — Referències vàlides:

```json
{"album_id":"D51C0B41-54E3-4B6A-A424-4A9D608A2977","track_id":"BA30A89B-725A-4C90-A50B-28C2CC30D142"}
```

**Esperat:** HTTP 201 i una relació;

Cas 2 — Camps obligatoris absents:

```json
{}
```

**Esperat:** HTTP 400 per camps absents o IDs inexistents;

Cas 3 — Àlbum inexistent:

```json
{"album_id":"AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA","track_id":"BA30A89B-725A-4C90-A50B-28C2CC30D142"}
```

**Esperat:** HTTP 409.

## DELETE /albumsTracks/:id

**Descripció:** eliminar la relació existent i provar un identificador absent.

**Peticions a Insomnia:** mètode `DELETE`, sense body.

1. URL `http://localhost:3000/albumsTracks/090BB521-6F84-4E74-87D0-DAF7566ABE75`

**Esperat:** HTTP 200 en eliminar;

2. URL `http://localhost:3000/albumsTracks/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404 per l'ID absent.