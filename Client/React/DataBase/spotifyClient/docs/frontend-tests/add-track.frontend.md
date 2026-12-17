# AddTrack

Afegir una cançó des de la pantalla d'administració de cançons.

## Comanda utilitzada

A `/Song`, prémer Add i desar `UI Added Track` amb durada 88 i l'artista de prova.

## Resultat esperat

- Apareix el formulari per afegir la cançó.
- Es poden introduir el títol, la durada i l'artista.
- En desar, el formulari es tanca sense mostrar cap alerta.

## Resultat obtingut

- El formulari es va mostrar i es va tancar en desar.
- No es va mostrar cap alerta.
- La petició POST va retornar HTTP 201 a l'API simulada.

## Resultat de la prova

**Satisfactòria.**
