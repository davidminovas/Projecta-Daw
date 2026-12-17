# PlayTrack

Iniciar la reproducció d'una cançó i comprovar que els controls de reproducció queden desactivats fins que s'atura.

## Comanda utilitzada

A `/Play`, seleccionar Play a `Test Song Two`; després prémer Stop i Reset.

## Resultat esperat

- Es mostren les cançons retornades per l'API.
- La targeta mostra la cançó seleccionada i el recompte de reproduccions augmenta a 1.
- Mentre sona, els botons Play i «Canvia la cançó» queden desactivats.
- Stop atura la reproducció i torna a habilitar Play.
- Reset posa a zero el comptador de reproduccions.