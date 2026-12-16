Risposte


#1
Non si può fare perché SchedaServer riceve il server come prop e lo può solo leggere. Se scrivo server.online = true cambio l'oggetto ma React non lo sa, quindi la pagina non si aggiorna e la scheda resta com'era. Il dato online sta in Dati.js dentro l'array servers, e lo usa App, che lo passa a GrigliaServer e poi a SchedaServer. Quindi dovrebbe cambiarlo App, perché è lì che ci sono i dati. Quello che manca è lo stato: adesso servers è solo una costante importata, quindi bisognerebbe metterla in uno useState e passare alla scheda una funzione per cambiare online.

#2

SchedaServer e contaPerStato usano tutte e due la funzione statoServer, con le stesse soglie e gli stessi dati. Il calcolo è scritto in un posto solo, quindi non possono dare risultati diversi. Se nella griglia ci fossero due schede rosse, anche la casella Critici direbbe 2, perché conta con la stessa regola. Non può dire 1.

#3

Scelgo BadgeStato, che riceve solo la stringa stato. Così il badge è semplice: non deve sapere niente del server (cpu, soglie, online), prende lo stato e mostra il testo e il colore giusto. Lo posso riusare anche da altre parti e se cambio come si calcola lo stato non devo toccare il badge.
