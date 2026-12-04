# Proves dels endpoints de relacions playlist-canço

## GET /playListTracks i GET /playListTracks/:id

**Descripció:** obtenir totes les relacions i les relacions d'una playlist.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/playListTracks`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/playListTracks/219B0E52-7CF3-4A35-99E4-3C8778F71157`

**Esperat:** HTTP 200

## POST /playListTracks

**Descripció:** afegir una cançó a una playlist; provar camps absents i una playlist desconeguda.

**Peticions a Insomnia:** mètode `POST`, URL `http://localhost:3000/playListTracks`, Body > JSON.

Cas 1 — Referències vàlides:

```json
{"playlist_id":"219B0E52-7CF3-4A35-99E4-3C8778F71157","track_id":"BA30A89B-725A-4C90-A50B-28C2CC30D142"}
```
**Esperat:** HTTP 201;

Cas 2 — Camps obligatoris absents:

```json
{}
```
**Esperat:** HTTP 400

Cas 3 — Playlist inexistent:

```json
{"playlist_id":"AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA","track_id":"B4CDF58A-1846-4C43-A68F-88E86FDBE9D2"}
```

**Esperat:** HTTP 400

## DELETE /playListTracks/:id

**Descripció:** provar l'eliminació d'una relació inexistent.

**Petició a Insomnia:** mètode `DELETE`, URL `http://localhost:3000/playListTracks/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`, sense body.

**Esperat:** HTTP 404.