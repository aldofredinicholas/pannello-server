# 1
Non si fa così perché `SchedaServer` riceve il server solo per leggerlo: se lo cambio lì, React non se ne accorge e la pagina non si aggiorna.
Il dato `online` sta in `Dati.js`, nell'array `servers`, e lo usa `App`. Quindi dovrebbe cambiarlo `App`, che è il componente che ha i dati.
A fine settimana 7 manca lo stato (`useState`): ora `servers` è una semplice costante, e manca una funzione da passare alla scheda che `App` userebbe per cambiare `online`.

# 2
La scheda e il riepilogo usano la stessa funzione `statoServer`, con le stesse soglie e gli stessi dati. Il calcolo è scritto in un solo posto, quindi non possono dare risultati diversi.
Se la griglia mostrasse due schede rosse, la casella «Critici» direbbe 2, perché conta con la stessa regola.

# 3
Scelgo `BadgeStato`, che riceve solo la stringa `stato`.
Il vantaggio è che il badge è semplice: non deve sapere nulla del server (cpu, soglie, online), mostra solo il testo e il colore dello stato che riceve. Si può riusare ovunque e non va toccato se cambia il calcolo dello stato.
