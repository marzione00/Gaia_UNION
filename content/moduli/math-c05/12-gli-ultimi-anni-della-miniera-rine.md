---
id: m12
titolo: Gli ultimi anni della Miniera Rine
sottotitolo: Otto anni di produzione di una miniera di ghiaccio ormai chiusa; un modello lineare e uno di secondo grado, ciascuno con la sua disequazione, dicono fino a quando l'estrazione ha coperto i costi, e la richiesta di un anno intero trasforma un intervallo in un numero
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera-abbandonata
concetti: disequazioni lineari; disequazioni di secondo grado; quantità discrete e soluzioni intere; segno del trinomio e discriminante; intervalli, intersezione e unione
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Quadratiche: fattori, vertice e discriminante» e «Vincoli geometrici e quantità discrete»; i dati sono di fantasia, ricostruiti per la lezione
---
## La miniera chiusa {#miniera}

La Miniera Rine è stata abbandonata trentadue anni fa, quando il filone di ghiaccio d'acqua si è esaurito. Portare il ghiaccio in orbita richiedeva di raggiungere la velocità di fuga del pianeta, {{vesc|1}} km/s, e la miniera vendeva soltanto alla colonia; quando la produzione calò, il costo superò il valore del carico. Nel piazzale sono rimasti serbatoi vuoti, container impilati e scavatrici spente da tre decenni.

Fiammetta Folengo ha ritrovato nell'archivio di {{colonia}} il registro della produzione degli ultimi otto anni di attività, e lo porta a Galeazzo Malaspina per un esercizio. La miniera copriva i costi se estraeva almeno 280 tonnellate di ghiaccio all'anno, tra stipendi, energia e manutenzione dei rover. Galeazzo deve capire fino a quale anno la miniera è rimasta in pareggio, e se la chiusura era prevedibile.

## I dati {#dati}

La tabella riporta l'anno di attività $n$, contato dall'inizio del periodo registrato, e la produzione $E$ in tonnellate, con un'incertezza di circa 10 tonnellate.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $E$ (t) | 520 | 495 | 470 | 430 | 405 | 370 | 340 | 300 |

La produzione cala ogni anno. Le differenze fra anni successivi sono $-25$, $-25$, $-40$, $-25$, $-35$, $-30$, $-40$: irregolari, con una tendenza a crescere in valore assoluto verso la fine.

## Un modello lineare {#lineare}

Il modello più semplice è una retta per il primo e l'ultimo punto. La pendenza vale $(300-520)/7\approx-31{,}4$ tonnellate all'anno, e il modello è
$$E(n)\approx520-31{,}4\,(n-1).$$
La condizione di pareggio è $E(n)\ge280$:
$$520-31{,}4\,(n-1)\ge280,\qquad31{,}4\,(n-1)\le240,\qquad n\le1+\frac{240}{31{,}4}\approx8{,}64.$$
Fra i numeri reali l'insieme soluzione è $n\le8{,}64$; ma $n$ conta anni interi, e il bilancio si fa a fine anno. La miniera era in pareggio fino all'anno 8 compreso, e secondo il modello sarebbe scesa sotto la soglia nell'anno 9.

Gli scarti fra i dati e la retta, nei punti interni, sono tutti positivi: da 4 a 13 tonnellate. I dati stanno sopra la retta, che li tocca soltanto agli estremi. È il segno che la discesa accelera verso la fine, invece di procedere uniforme, e che una retta descrive la tendenza e trascura la forma.

## Un modello di secondo grado {#parabola}

Galeazzo prova allora una parabola per tre punti, gli anni 1, 5 e 8. Risolvendo il sistema dei coefficienti ottiene
$$E(n)\approx544{,}3-23{,}39\,n-0{,}893\,n^2.$$
Gli scarti negli altri cinque punti sono ora di poche tonnellate, con segni diversi, tutti dentro l'incertezza delle misure: la parabola descrive i dati meglio della retta. La condizione di pareggio diventa una disequazione di secondo grado:
$$544{,}3-23{,}39\,n-0{,}893\,n^2\ge280,\qquad\text{cioè}\qquad0{,}893\,n^2+23{,}39\,n-264{,}3\le0.$$
Il coefficiente di $n^2$ è positivo, e il trinomio è negativo o nullo fra le sue radici. Il discriminante è positivo, e la formula risolutiva dà le radici $n\approx-34{,}7$ e $n\approx8{,}52$. L'insieme soluzione fra i reali è l'intervallo $[-34{,}7;8{,}52]$; intersecato con il dominio del problema, gli anni da 1 in poi, e con la richiesta di numeri interi, dà $n\in\{1,2,\dots,8\}$.

La radice negativa è priva di significato per la miniera, perché corrisponde a un tempo molto precedente all'apertura, dove la parabola, prolungata all'indietro, torna a scendere sotto la soglia. Il modello vale soltanto nell'intervallo dei dati e poco oltre.

## Due modelli, una conclusione {#confronto}

I due modelli danno estremi diversi, 8,64 e 8,52, ma la stessa risposta intera: l'ultimo anno in pareggio è l'ottavo. La conclusione resiste anche all'incertezza delle misure. Se si chiede, per prudenza, che il modello lineare superi la soglia di almeno 10 tonnellate, $E(n)-10\ge280$, il limite scende a circa 8,32: ancora l'ottavo anno. Galeazzo osserva che la richiesta di numeri interi rende la risposta robusta: piccoli cambiamenti dell'estremo reale non spostano l'intero.

Fiammetta conferma che la miniera chiuse durante il nono anno, quando la produzione dei primi mesi mostrò che il pareggio era perduto. La chiusura era prevedibile già alla fine dell'anno 6 o 7, quando la tendenza era chiara; un consiglio attento ai dati avrebbe potuto preparare per tempo l'apertura della miniera successiva.

Galeazzo osserva anche che la scelta della soglia di pareggio è a sua volta una stima. Se il pareggio fosse stato a 300 tonnellate, il modello lineare avrebbe dato $n\le1+220/31{,}4\approx8{,}0$, al confine fra l'anno 7 e l'anno 8, e la risposta intera sarebbe diventata fragile. La robustezza di una conclusione dipende da quanto l'estremo reale dista dall'intero più vicino.

## Quanto anticipo serviva {#anticipo}

Fiammetta aggiunge un dato che rende il problema più interessante. Aprire una nuova miniera, con le gallerie, le gru e le piste, richiedeva circa due anni di lavori. Per evitare un periodo senza ghiaccio, il consiglio avrebbe dovuto avviare i lavori almeno due anni prima che la Miniera Rine scendesse sotto la soglia. Con il modello lineare la soglia si attraversa a $n\approx8{,}64$, quindi i lavori andavano avviati entro $n\le8{,}64-2=6{,}64$, cioè entro la fine dell'anno 6.

Galeazzo nota che nell'anno 6 la produzione era ancora 370 tonnellate, ben sopra la soglia di 280: un consiglio che guardasse soltanto il dato dell'anno avrebbe pensato che non ci fosse fretta. La decisione giusta richiedeva di guardare la tendenza e di risolvere una disequazione sul futuro. Fiammetta conferma che la nuova miniera, la Miniera Dune, fu aperta con un anno di ritardo, e che per qualche mese la colonia dovette razionare l'acqua.

## Che cosa dicono i dati {#bilancio}

Una soglia economica, applicata a un modello dei dati, diventa una disequazione: lineare se il modello è una retta, di secondo grado se è una parabola. La soluzione reale è un intervallo; il significato del problema lo interseca con il dominio e lo riduce agli interi. Scarti tutti dello stesso segno indicano che un modello ha la forma sbagliata, anche quando la sua conclusione resta valida. Quando due modelli diversi e un margine di prudenza danno la stessa risposta intera, la risposta è affidabile.

## Domande di controllo {#controllo}

::: esercizio Una soglia diversa [medio]
Se il pareggio richiedesse 350 tonnellate all'anno, fino a quale anno la miniera sarebbe stata in pareggio secondo il modello lineare?
>>> soluzione
Da $520-31{,}4\,(n-1)\ge350$ segue $n-1\le170/31{,}4\approx5{,}41$, quindi $n\le6{,}41$. Con anni interi, fino all'anno 6. I dati confermano: 370 tonnellate nell'anno 6, 340 nell'anno 7.
:::

::: esercizio Il segno del trinomio [medio]
Spiega perché la disequazione $0{,}893\,n^2+23{,}39\,n-264{,}3\le0$ ha come soluzione l'intervallo fra le radici, e verifica il segno del trinomio per $n=10$.
>>> soluzione
Il coefficiente di $n^2$ è positivo, quindi il trinomio è negativo fra le radici e positivo fuori. Per $n=10$ vale circa $89{,}3+233{,}9-264{,}3=58{,}9$, positivo: l'anno 10 è fuori dall'intervallo, e la produzione prevista è sotto la soglia.
:::

::: esercizio Interi e reali [medio]
Perché la richiesta di numeri interi rende la risposta meno sensibile all'incertezza sui dati? In quale caso non lo farebbe?
>>> soluzione
L'estremo reale può cambiare di qualche decimo senza cambiare l'ultimo intero che lo precede: 8,64, 8,52 e 8,32 danno tutti 8. Se l'estremo reale fosse molto vicino a un intero, per esempio 8,98 o 9,02, una piccola variazione dei dati cambierebbe la risposta intera.
:::
