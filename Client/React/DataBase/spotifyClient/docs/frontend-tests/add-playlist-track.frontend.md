# AddPlayListTrack

Afegir una cançó a una llista des de la pestanya de PlayLists.

## Comanda utilitzada

A `/Play`, dins `Test Playlist`, prémer «Afegeix cançó», seleccionar `Test Song Two` i confirmar amb «Afegeix».

## Resultat esperat

- Apareix la llista de tracks.
- En la llista de tracks se selecciona un track.
- Apareix el botó per afegir el track.
- Es tanca la llista i el track apareix a la playlist.

## Resultat obtingut

- Va aparèixer el selector de cançons.
- Es va seleccionar `Test Song Two`.
- Es va prémer el botó «Afegeix».
- El selector es va tancar i `Test Song Two — Test Artist (120)` va aparèixer a `Test Playlist`.
- La petició POST de relació va retornar HTTP 201 a l'API simulada.

## Resultat de la prova

**Satisfactòria.**
