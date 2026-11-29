---
id: m16
titolo: Relazione sui coni di carta
sottotitolo: Una consegna di scrittura scientifica, con i dati di una misura fatta accanto al cippo di confine del porto, la struttura richiesta e la griglia con cui la relazione viene valutata
tipo: relazione
livello: base
minuti: 60
luogo: minore:cippo
concetti: velocità limite; resistenza quadratica; misura delle forze; condizione di equilibrio
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6) e [«Casi di studio e attività sperimentali»](unit:physics-07#casi); J. R. Taylor, An Introduction to Error Analysis (University Science Books, seconda edizione 1997); misure della classe di Mei Zhou, dati di fantasia costruiti per la consegna
c-v1: sqrt(2*0.001*g/(pPa*0.029/(8.314*T)*1*0.0095))
c-ve: sqrt(2*0.001*9.80665/(1.2*1*0.0095))
c-tau: sqrt(2*0.001*g/(pPa*0.029/(8.314*T)*1*0.0095))/g
---
## La consegna {#consegna}

La classe di Mei Zhou ha fatto una misura semplice, accanto al cippo di pietra che segna il confine del porto, in una mattina senza vento. Ha lasciato cadere da un'altezza di 2,00 m dei coni di carta, i filtri di carta delle macchine da caffè della mensa, impilati uno dentro l'altro in numero crescente, da uno a cinque, e ha cronometrato la caduta. Ogni filtro ha una massa di circa un grammo e un diametro di undici centimetri. La domanda della misura è se la velocità limite dei coni cresce con la radice della massa, come prevede la legge della resistenza quadratica, visto che impilando i filtri la massa cresce e la forma resta la stessa.

La consegna chiede a ogni studente di scrivere una relazione di laboratorio di una o due pagine, con i dati della tabella, seguendo la struttura indicata e tenendo conto della griglia di valutazione.

## I dati {#dati}

Ogni tempo è la media di cinque cadute, misurate con un cronometro a mano. La dispersione delle cinque misure, indicata accanto alla media, è la metà della differenza fra il tempo più lungo e il più corto.

| filtri impilati | massa (g) | tempo di caduta medio (s) |
|---:|---:|---:|
| 1 | 1,0 | 9,5 ± 0,3 |
| 2 | 2,0 | 6,9 ± 0,2 |
| 3 | 3,0 | 5,6 ± 0,2 |
| 4 | 4,0 | 4,8 ± 0,2 |
| 5 | 5,0 | 4,3 ± 0,2 |

Il tempo che un cono impiega a raggiungere la velocità limite è dell'ordine di $v_\ell/g$, circa {{tau|2}} s per un filtro: il cono raggiunge il limite dopo pochi millimetri, e per quasi tutta la caduta si muove a velocità costante. La velocità limite si ricava quindi dividendo l'altezza per il tempo.

## La struttura richiesta {#struttura}

La relazione deve contenere, nell'ordine, sette parti.

1. **Titolo e autori**, con la data e il luogo della misura.
2. **Scopo**, in una o due frasi: che cosa si vuole verificare e con quale legge.
3. **Modello**, con la formula della velocità limite in regime quadratico e la previsione che ne deriva per coni di forma uguale e massa diversa. La previsione va scritta in una forma verificabile con i dati, per esempio come proporzionalità fra il quadrato della velocità e la massa.
4. **Materiali e procedura**, descritti in modo che un'altra classe possa ripetere la misura.
5. **Dati e analisi**, con la tabella delle velocità limite e un grafico del quadrato della velocità in funzione della massa. Il grafico deve avere gli assi con le grandezze e le unità, e le barre d'incertezza.
6. **Discussione**, con il confronto fra dati e previsione, le possibili cause di scostamento e una stima del coefficiente di resistenza del cono, usando una sezione di circa 95 centimetri quadrati e la densità dell'aria del pianeta.
7. **Conclusione**, in poche righe, con la risposta alla domanda iniziale.

## La griglia di valutazione {#griglia}

La relazione vale in tutto venti punti, distribuiti su cinque criteri.

| criterio | che cosa si valuta | punti |
|---|---|---:|
| Chiarezza dello scopo e del modello | la domanda è precisa; la formula è scritta e spiegata; la previsione è verificabile | 4 |
| Correttezza dei calcoli | velocità e quadrati calcolati correttamente, con unità e cifre significative adeguate | 4 |
| Qualità del grafico | assi con grandezze e unità, barre d'incertezza, retta di confronto | 4 |
| Discussione delle incertezze | origine delle incertezze, loro propagazione al quadrato della velocità, cause di scostamento | 4 |
| Scrittura | ordine delle parti, frasi complete, linguaggio scientifico preciso e privo di enfasi | 4 |

Un'avvertenza vale per tutti i criteri: una relazione che arriva alla conclusione attesa senza discutere le incertezze vale meno di una che arriva a una conclusione prudente, discutendole bene.

## Suggerimenti per la discussione {#suggerimenti}

Il grafico del quadrato della velocità in funzione della massa dovrebbe mostrare punti allineati su una retta passante per l'origine. Se i punti si allontanano dalla retta, conviene chiedersi se la forma dei coni impilati è davvero la stessa: i bordi di cinque filtri sovrapposti sono più spessi di quello di un filtro solo, e la carta, inumidita dall'aria della costa, potrebbe essersi deformata. Conviene anche chiedersi se il tempo di reazione al cronometro, circa due decimi di secondo, pesa in modo diverso sulle cadute lunghe e su quelle brevi.

Per la stima del coefficiente di resistenza serve la formula della velocità limite risolta rispetto al coefficiente. Un valore intorno a 1 è ragionevole per un cono aperto che cade con la punta in basso. Il confronto con la Terra, dove un filtro cade a circa {{ve|1}} m/s contro i circa {{v1|2}} del pianeta, può chiudere la discussione con una nota sulla densità dell'aria.

## Errori di scrittura frequenti {#errori}

Le relazioni degli anni precedenti mostrano alcuni errori ricorrenti, che la griglia penalizza. Il primo è confondere lo scopo con la procedura: lo scopo dice che cosa si vuole verificare, la procedura come lo si è fatto. Il secondo è presentare i dati senza unità, o con un numero di cifre superiore a quello che l'incertezza giustifica: un tempo misurato con un cronometro a mano, con un'incertezza di due decimi di secondo, va scritto al decimo, e una velocità calcolata da quel tempo non può avere cinque cifre significative. Il terzo è scrivere che i dati «dimostrano» la legge. Una misura può essere compatibile con una legge, entro le incertezze, e un'altra misura può smentirla; la parola giusta è compatibile, o in accordo. Il quarto è chiudere la discussione con un elenco generico di cause d'errore, come l'errore umano o la precisione degli strumenti, senza dire quanto ciascuna pesa sul risultato. Una buona discussione sceglie le due o tre cause più importanti e ne stima l'effetto con un numero.

## Esercizi di preparazione {#esercizi}

::: esercizio Le velocità limite [base]
Calcola la velocità limite per uno e per cinque filtri, e il rapporto fra i loro quadrati. Quale rapporto prevede il modello?
>>> soluzione
Un filtro: $2{,}00/9{,}5 \approx 0{,}21$ m/s. Cinque filtri: $2{,}00/4{,}3 \approx 0{,}47$ m/s. Il rapporto fra i quadrati vale circa 4,9, vicino al rapporto fra le masse, 5, previsto dal modello.
:::

::: esercizio L'incertezza del quadrato [medio]
Con un tempo di $9{,}5 \pm 0{,}3$ s, qual è l'incertezza relativa sulla velocità di un filtro? E sul suo quadrato?
>>> soluzione
L'incertezza relativa sul tempo, e quindi sulla velocità, è circa $0{,}3/9{,}5 \approx 3$ per cento. Sul quadrato raddoppia, circa 6 per cento.
:::

::: esercizio Il coefficiente del cono [medio]
Stima il coefficiente di resistenza di un filtro dalla sua velocità limite, con una massa di 1,0 g e una sezione di 95 cm².
>>> soluzione
$C = 2 m g/(\rho A v_\ell^2) = 2 \times 0{,}001 \times {{g|2}}/(44 \times 0{,}0095 \times 0{,}21^2) \approx 0{,}98$, vicino a 1.
:::
