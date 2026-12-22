---
id: m11
titolo: Chi arriva prima
sottotitolo: Dialogo nelle serre fra un macchinista e un ragazzo su convogli, messaggeri e droni che fanno la spola, risolto cambiando punto di vista
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre
concetti: moto relativo sulla retta; incontro e sorpasso di due corpi; moto rettilineo uniforme; velocità media; grafico posizione-tempo e pendenza
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafi «Sistema di riferimento, posizione e traiettoria» e «Moto rettilineo uniforme»; il dialogo e i suoi numeri sono di fantasia
c-tg: 600/(10-5)
c-tb: 600/(10+5)
c-tt: tg+tb
c-td: 2400/11
c-dd: 15*td
---
## La scena {#scena}

Nelle serre abitate di {{colonia}} fa caldo, e d'inverno ci si rifugia anche chi non deve lavorarci. Tariq Haddad aspetta il suo turno di guida bevendo un tè fra i bancali di lattuga, e Noah Brandt, che è venuto a filmare le piante sotto le lampade, gli mostra un problema che non riesce a risolvere. Domani una carovana di rover partirà verso le miniere, e il capo carovana vuole sapere quanto tempo impiega un rover staffetta a portare un messaggio dalla coda alla testa e a tornare indietro.

## Il dialogo {#dialogo}

**Noah.** La carovana è lunga 600 metri e viaggia a 5 metri al secondo. La staffetta parte dalla coda, raggiunge la testa a 10 metri al secondo, consegna il messaggio e torna alla coda alla stessa velocità. Ho provato a scrivere le leggi orarie di tutti, ma mi perdo con le posizioni.

**Tariq.** Perché ti metti al posto sbagliato. Tu guardi la carovana dalla pista, ferma. Mettiti sulla carovana. Per chi viaggia sulla carovana, la carovana è ferma, lunga 600 metri. E la staffetta?

**Noah.** All'andata va nello stesso verso della carovana. Se la carovana va a 5 e la staffetta a 10, rispetto alla carovana la staffetta va a 5.

**Tariq.** E deve percorrere 600 metri, quelli della carovana. Quanto tempo?

**Noah.** Centoventi secondi. Al ritorno va contro la carovana: rispetto alla carovana va a 15 metri al secondo, e 600 metri li fa in 40 secondi. In tutto {{tt|0}} secondi.

**Tariq.** Hai visto? Nessuna legge oraria. Nel riferimento della carovana il problema diventa quello di un rover che fa avanti e indietro in un corridoio fermo, a due velocità diverse.

**Noah.** Però mi sembra strano. La staffetta va sempre a 10 metri al secondo rispetto alla pista. Come mai all'andata ci mette tre volte più che al ritorno?

**Tariq.** Perché all'andata la testa della carovana scappa davanti a lei, e al ritorno la coda le viene incontro. Rispetto alla pista, all'andata la staffetta percorre $10 \times 120 = 1200$ metri, il doppio della lunghezza della carovana, e al ritorno ne percorre $10 \times 40 = 400$. Nel grafico posizione-tempo la retta della testa e quella della staffetta formano un angolo piccolo, e si incontrano tardi; al ritorno la retta della staffetta scende mentre quella della coda sale, e si incontrano presto.

**Noah.** Allora la velocità media della staffetta rispetto alla carovana, sull'andata e ritorno, quanto vale?

**Tariq.** Attento, è una trappola che conosci. La staffetta percorre 1200 metri rispetto alla carovana, 600 all'andata e 600 al ritorno, in 160 secondi: la velocità scalare media rispetto alla carovana è 7,5 metri al secondo, minore della media aritmetica di 5 e 15. Distanze uguali, quindi media armonica. Lo spostamento rispetto alla carovana, invece, è nullo: la staffetta torna al punto da cui è partita.

**Noah.** E rispetto alla pista? Lì la staffetta non torna al punto di partenza.

**Tariq.** No, perché la coda della carovana nel frattempo si è spostata di $5 \times 160 = 800$ metri. Lo spostamento della staffetta rispetto alla pista è proprio di 800 metri, come quello della coda. Due riferimenti, due spostamenti, entrambi giusti.

**Noah.** Ne ho un altro. Due treni sul binario della miniera si vengono incontro, a 2400 metri di distanza, uno a 6 e l'altro a 5 metri al secondo. Un drone parte dal primo treno, vola fino al secondo a 15 metri al secondo, torna al primo, poi di nuovo al secondo, e continua così finché i due treni si incontrano. Quanta strada fa il drone?

**Tariq.** Hai cominciato a sommare i viaggi del drone, uno dopo l'altro, sempre più corti?

**Noah.** Sì. Il primo viaggio dura $2400/(15 + 5)$ secondi, il secondo un po' meno, il terzo ancora meno. Viene una serie infinita.

**Tariq.** Si può fare così, e la somma della serie dà il risultato giusto. Ma c'è una strada più breve. Quanto tempo vola il drone?

**Noah.** Quanto i treni impiegano a incontrarsi. Si avvicinano a $6 + 5 = 11$ metri al secondo, e 2400 metri li coprono in circa {{td|0}} secondi.

**Tariq.** E in quel tempo il drone vola sempre a 15 metri al secondo, avanti e indietro. La distanza che percorre è velocità per tempo.

**Noah.** Circa {{dd|0}} metri. Tutta quella serie per una moltiplicazione.

**Tariq.** La serie descrive i singoli viaggi; la moltiplicazione usa una grandezza che li riassume tutti, il tempo totale. Quando un problema sembra complicato, conviene chiedersi quale grandezza è semplice. Qui è il tempo, perché il drone vola sempre alla stessa velocità per tutto il tempo in cui i treni si avvicinano.

**Noah.** Allora la regola è: scegliere il riferimento in cui le cose stanno ferme, e la grandezza che resta semplice.

**Tariq.** È una buona regola. Ricordati però che funziona così facilmente perché tutti i moti sono uniformi. Se la carovana accelerasse, il riferimento della carovana non sarebbe più inerziale, e la staffetta vista da lì sembrerebbe spinta da una forza misteriosa. Per oggi, comunque, la carovana va a 5 all'ora... a 5 metri al secondo, intendo.

**Noah.** Questo lo scrivo nel quaderno come esempio di unità sbagliata.

## Che cosa resta del dialogo {#resta}

Il dialogo usa due strumenti. Il primo è il cambio di riferimento: per un moto relativo su una retta, la velocità di un oggetto rispetto a un altro è la differenza delle loro velocità rispetto al suolo, con il segno, e i problemi di inseguimento e di incontro diventano problemi di un solo oggetto che si muove rispetto a un altro fermo. Il secondo è la scelta della grandezza semplice: invece di seguire i dettagli del moto, si cerca una grandezza che li riassume, come il tempo totale del volo del drone. Entrambi gli strumenti riducono il numero di equazioni e quindi la probabilità di errore.

## Il grafico della staffetta {#grafico}

Noah ridisegna il problema della staffetta nel suo quaderno, con il tempo in orizzontale e la posizione lungo la pista in verticale. La testa e la coda della carovana sono due rette parallele, distanti 600 metri in verticale, con pendenza 5 m/s. La staffetta parte dalla retta della coda con una pendenza doppia, 10 m/s, e sale fino a toccare la retta della testa dopo 120 secondi; poi scende con pendenza negativa, meno 10 m/s, fino a ritoccare la retta della coda dopo altri 40 secondi.

Nel grafico l'asimmetria fra andata e ritorno salta agli occhi. All'andata la retta della staffetta e quella della testa hanno pendenze vicine, e si incontrano dopo molto tempo; al ritorno la retta della staffetta e quella della coda hanno pendenze di segno opposto, e si incontrano presto. Il grafico mostra anche che cosa succederebbe se la staffetta andasse alla stessa velocità della carovana: la sua retta sarebbe parallela a quella della testa, e i due non si incontrerebbero mai. Ogni domanda sugli incontri diventa una domanda sulle pendenze, e ogni pendenza è una velocità.

## Domande di controllo {#controllo}

::: esercizio Una carovana più veloce [medio]
Con la carovana a 8 m/s e la staffetta sempre a 10 m/s, quanto tempo richiede l'andata e ritorno lungo 600 m? Che cosa succede se la carovana va a 10 m/s?
>>> soluzione
Andata: $600/(10 - 8) = 300$ s; ritorno: $600/(10 + 8) \approx 33$ s; in tutto circa 333 s. Con la carovana a 10 m/s la staffetta, rispetto alla carovana, è ferma all'andata: non raggiunge mai la testa.
:::

::: esercizio Il drone più lento [base]
Nel problema dei due treni, quanta strada percorrerebbe un drone che vola a 9 m/s?
>>> soluzione
Il tempo resta quello dell'incontro, circa {{td|0}} s, e il drone percorre circa $9 \times {{td|0}} \approx 1964$ m.
:::
