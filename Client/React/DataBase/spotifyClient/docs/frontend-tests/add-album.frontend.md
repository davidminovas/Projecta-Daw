# AddAlbum

Afegir un àlbum des de la pantalla d'administració d'àlbums.

## Comanda utilitzada

A `/Album`, prémer Add i desar `UI Album` amb data `2025-01-15` i l'artista de prova.

## Resultat esperat

- Apareix el formulari per afegir l'àlbum.
- Es poden introduir el títol, la data i l'artista.
- En desar, el formulari es tanca i l'àlbum apareix a la llista.

## Resultat obtingut

- El formulari es va mostrar i es va tancar en desar.
- `UI Album` va aparèixer a la llista d'àlbums.
- No es va mostrar cap alerta.
- La petició POST va retornar HTTP 201 a l'API simulada.

## Resultat de la prova

**Satisfactòria.**
