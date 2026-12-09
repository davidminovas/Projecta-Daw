# Proves dels endpoints de playlists

## GET /playList, GET /playList/:id i GET /playList/:id/tracks

**Descripció:** llegir totes les playlists, una existent, una d'absent i les cançons d'una playlist.

**Peticions a Insomnia:** mètode `GET`, sense body.

1. URL `http://localhost:3000/playList`

**Esperat:** HTTP 200

2. URL `http://localhost:3000/playList/C9684C00-F992-4874-9FAD-5D4ABFCF32F1`

**Esperat:** HTTP 200

3. URL `http://localhost:3000/playList/AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA`

**Esperat:** HTTP 404