# AddArtist

Afegir un artista des de la pantalla d'administració d'artistes.

## Comanda utilitzada

A `/Artist`, prémer Add i desar `UI Artist`, nom artístic `UI Artist Alias` i el país de prova.

## Resultat esperat

- Apareix el formulari per afegir l'artista i es carreguen els països.
- Es poden introduir el nom, el nom artístic i el país.
- En desar, el formulari es tanca i l'artista apareix en actualitzar la llista.

## Resultat obtingut

- El formulari es va mostrar i el país de prova es va poder seleccionar.
- El formulari es va tancar en desar; `UI Artist Alias` va aparèixer en actualitzar la llista.
- No es va mostrar cap alerta.
- La petició POST va retornar HTTP 201 a l'API simulada.

## Resultat de la prova

**Satisfactòria.**
