---
id: m01
titolo: Soglie nella colonia sigillata
sottotitolo: Capitolo di campo in una colonia di moduli sigillati, dove le regole di sicurezza si scrivono come disuguaglianze, per imparare l'ordine sulla retta, le trasformazioni che conservano o invertono il verso, gli intervalli con le loro intersezioni e unioni, le disequazioni lineari con un parametro e le soluzioni intere
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: ordine e verso della disuguaglianza; trasformazioni che conservano o invertono il verso; intervalli, intersezione e unione; disequazioni lineari; disequazioni con parametro; quantità discrete e soluzioni intere
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ordine, trasformazioni e dominio», «Dalla condizione alla retta reale» e «Vincoli geometrici e quantità discrete»; unità «Disequazioni» del percorso guidato
c-dT: 18-Tc
---
## Una colonia fatta di soglie {#soglie}

La colonia {{colonia}} è un insieme di moduli sigillati, torri di moduli e cupole geodetiche, collegati da corridoi pressurizzati. Fuori l'aria ha una pressione di {{pBar|3}} bar, è fatta quasi tutta di anidride carbonica, e la temperatura media al suolo è di {{Tc|0}} gradi. Dentro, la vita dipende da numeri che devono restare entro certi limiti: la pressione di un modulo, la temperatura delle stanze, la carica delle tute, la riserva d'ossigeno. Il regolamento della colonia è scritto in buona parte con le parole «almeno», «al più», «non meno di», «non oltre».

Sveva Chiaramonti, l'insegnante della scuola, apre il corso sulle disequazioni con una pagina del regolamento. Galeazzo Malaspina, uno studente, la legge ad alta voce: «La pressione in un modulo abitato deve essere almeno di 0,70 bar e al più di 1,05 bar». Sveva chiede di scriverla con i simboli. Galeazzo scrive $0{,}70\le p\le1{,}05$, e Sveva gli chiede di disegnarla sulla retta: un segmento con i due estremi pieni, perché entrambi i valori di confine sono ammessi.

Sveva fa notare che le parole del regolamento hanno un significato preciso. «Almeno 0,70» si scrive $\ge0{,}70$ e include il confine; «più di 0,70» si scrive $>0{,}70$ e lo esclude. Allo stesso modo «al più» corrisponde a $\le$ e «meno di» a $<$. In un testo tecnico la differenza fra le due famiglie decide se un modulo a 0,70 bar esatti è in regola o in allarme, e chi traduce un regolamento in simboli deve scegliere il segno con la stessa cura con cui sceglie i numeri.

## L'ordine e le sue regole {#ordine}

Una disuguaglianza confronta due numeri secondo la loro posizione sulla retta: $a<b$ significa che $a$ sta a sinistra di $b$. Una disequazione chiede per quali valori dell'incognita una disuguaglianza è vera, e il suo insieme soluzione è di solito un intervallo, o un'unione di intervalli, invece di pochi numeri isolati.

Le trasformazioni lecite somigliano a quelle delle equazioni, con una differenza decisiva. Aggiungere lo stesso numero ai due membri conserva l'ordine: spostare due punti della stessa quantità non cambia quale dei due stia più a destra. Moltiplicare per un numero positivo conserva l'ordine. Moltiplicare per un numero negativo lo inverte: da $2<5$ si ottiene $-2>-5$. Sulla retta la moltiplicazione per $-1$ è una riflessione rispetto allo zero, che scambia la destra con la sinistra, e quindi ribalta ogni confronto.

Galeazzo prova con una disequazione della dispensa, $7-3x\ge16$. Sottrae 7 dai due membri: $-3x\ge9$. Divide per $-3$, un numero negativo, e inverte il verso: $x\le-3$. L'estremo è incluso, perché per $x=-3$ i due membri valgono entrambi 16. Sveva sottolinea che ogni passaggio è giustificato dall'operazione fatta su entrambi i membri, più che dalla regola abbreviata del «trasporto», e che prima di dividere bisogna conoscere il segno del divisore.

## Disuguaglianze in catena {#catena}

Nel regolamento compaiono spesso due limiti per la stessa espressione, e Sveva mostra come trattarli insieme. La miscela d'aria di un modulo è regolata da una valvola la cui apertura $x$, in decimi, produce una pressione parziale d'ossigeno di $2x+3$ chilopascal oltre un valore di base; il regolamento chiede che questa quantità resti fra $-1$ e 7, il primo estremo incluso e il secondo escluso. La condizione $-1\le2x+3<7$ è una catena di due disuguaglianze, e si risolve applicando la stessa operazione a tutti e tre i membri. Sottraendo 3 si ottiene $-4\le2x<4$, dividendo per 2 si ottiene $-2\le x<2$: l'intervallo $[-2;2)$.

Con un coefficiente negativo la catena va girata. Per $1<5-2x\le9$ si sottrae 5, ottenendo $-4<-2x\le4$, poi si divide per $-2$ e si invertono entrambi i versi: $2>x\ge-2$. Riscritta con il numero più piccolo a sinistra, la condizione è $-2\le x<2$. Galeazzo nota che gli estremi conservano ciascuno il proprio tipo, incluso o escluso, anche quando cambiano posto: l'inversione riguarda l'ordine, e lascia intatta la natura di ogni estremo.

## Le tute e la scelta del caricatore {#tute}

Per uscire dai moduli i coloni indossano tute pressurizzate, che vanno ricaricate dopo ogni uscita. La ricarica alla stazione comune costa 4 chilowattora prelevati dalla rete della colonia. In alternativa si può installare un caricatore personale, più efficiente: l'installazione costa 12 chilowattora, e poi ogni ricarica ne costa 2. Galeazzo vuole sapere da quante uscite il caricatore personale conviene.

Indicando con $n$ il numero di uscite, il caricatore personale costa $12+2n$ e la stazione comune $4n$. La convenienza stretta del caricatore si scrive
$$12+2n<4n.$$
Sottraendo $2n$ si ottiene $12<2n$, e dividendo per 2, un numero positivo, $n>6$. A questo punto interviene il dominio del problema: $n$ conta delle uscite, quindi è un intero positivo o nullo. L'insieme soluzione della disequazione fra i numeri reali è la semiretta $(6,+\infty)$, ma fra gli interi diventa $\{7,8,9,\dots\}$. Con esattamente 6 uscite le due soluzioni costano entrambe 24 chilowattora: è il punto di pareggio, escluso perché la richiesta è stretta. Il caricatore personale conviene a chi esce almeno 7 volte.

## L'autonomia delle tute {#autonomia}

Il regolamento delle uscite contiene anche una regola sulla durata. Una tuta ha un'autonomia di 6 ore, e chi esce deve rientrare con almeno un'ora di riserva. Galeazzo deve raggiungere un'antenna a $d$ chilometri dalla colonia, camminando a 3 chilometri all'ora, e restare sul posto 2 ore per la manutenzione. Il tempo totale, andata, lavoro e ritorno, è $2d/3+2$ ore, e la regola chiede
$$\frac{2d}3+2\le6-1.$$
Sottraendo 2 si ha $2d/3\le3$, e moltiplicando per $3/2$, positivo, $d\le4{,}5$. Galeazzo può raggiungere a piedi le antenne entro quattro chilometri e mezzo; per le altre serve il rover. La disequazione ha trasformato una regola di sicurezza in un raggio d'azione sulla mappa della colonia.

## Intervalli, intersezioni, unioni {#intervalli}

Le condizioni di sicurezza raramente sono una sola. Il regolamento sulla pressione contiene due richieste che devono valere insieme, $p\ge0{,}70$ e $p\le1{,}05$; l'insieme dei valori ammessi è l'intersezione delle due semirette, l'intervallo chiuso $[0{,}70;1{,}05]$. Galeazzo lo disegna con il metodo che Sveva raccomanda: prima ogni condizione su una riga separata, poi una terza riga con i soli punti coperti da entrambe.

L'allarme della pressione, invece, scatta quando il valore esce dall'intervallo: $p<0{,}70$ oppure $p>1{,}05$. Qui basta una delle due condizioni, e l'insieme è l'unione di due semirette aperte, $(-\infty;0{,}70)\cup(1{,}05;+\infty)$, in pratica limitata a sinistra dallo zero, perché una pressione non è negativa. Gli estremi dell'allarme sono esclusi, perché a 0,70 bar esatti il modulo è ancora in regola.

La notazione degli intervalli ha regole precise. Una parentesi quadra indica un estremo incluso, una tonda un estremo escluso. Il simbolo di infinito indica una direzione illimitata, che nessun punto della retta rappresenta: per questo accanto a $\pm\infty$ c'è sempre una parentesi tonda. «E» significa intersezione, «oppure» significa unione; l'unione comprende anche i punti che soddisfano entrambe le condizioni, quando ce ne sono.

## La temperatura dei moduli {#temperatura}

Un modulo abitativo perde calore verso l'esterno in proporzione alla differenza di temperatura. Per il modulo della scuola gli ingegneri stimano una perdita di 0,5 chilowatt per ogni grado di differenza. Con l'esterno a {{Tc|0}} gradi, mantenere l'interno a $T$ gradi richiede una potenza di riscaldamento di almeno $0{,}5\,(T-T_{\text{ext}})$ chilowatt. Il riscaldatore del modulo ne fornisce al massimo 30. Galeazzo vuole sapere quali temperature interne si possono mantenere: deve valere
$$0{,}5\,(T-T_{\text{ext}})\le30.$$
Moltiplicando per 2, positivo, si ha $T-T_{\text{ext}}\le60$, quindi $T\le T_{\text{ext}}+60$. Con la temperatura media esterna il risultato è circa 13 gradi: il riscaldatore da solo non basta a tenere la scuola a 18 gradi, che richiederebbero una differenza di circa {{dT|0}} gradi e una potenza di circa 33 chilowatt. La colonia infatti integra il riscaldamento con il calore di scarto del reattore. La disequazione ha mostrato un limite dell'impianto prima che lo mostrasse il termometro, durante la prima notte fredda dell'anno.

## Un parametro e la discussione {#parametro}

Nel regolamento delle uscite c'è una formula che dipende da un numero $a$, diverso per ogni tipo di tuta: una certa grandezza deve soddisfare $ax>2$. Galeazzo vorrebbe dividere per $a$, ma Sveva lo ferma: il verso dipende dal segno di $a$, e il segno di $a$ è ignoto. La discussione precede la divisione. Se $a>0$, dividendo si conserva il verso e si ottiene $x>2/a$. Se $a<0$, dividendo il verso si inverte e si ottiene $x<2/a$. Se $a=0$, la disequazione diventa $0>2$, falsa per ogni $x$, e l'insieme soluzione è vuoto.

I tre casi producono tre insiemi di forma diversa: una semiretta verso destra, una verso sinistra, l'insieme vuoto. Una sola formula che li riassuma non esiste, e per questo la risposta a una disequazione con parametro è un elenco di casi.

## Che cosa resta {#bilancio}

Una disequazione è una domanda sull'ordine, e la sua risposta è un insieme, quasi sempre fatto di intervalli. Aggiungere la stessa quantità e moltiplicare per un positivo conservano il verso; moltiplicare per un negativo lo inverte, perché riflette la retta. Le condizioni che valgono insieme si intersecano, quelle alternative si uniscono, e gli estremi vanno decisi uno per uno. Con un parametro si separano i casi secondo il suo segno prima di dividere. Il dominio del problema, infine, può trasformare un intervallo in un elenco di interi. Galeazzo, che esce dodici volte al mese per la manutenzione delle antenne, chiede il caricatore personale.

## Domande di controllo {#controllo}

::: esercizio Il verso [base]
Risolvi $5-2x>11$ e rappresenta l'insieme soluzione con un intervallo.
>>> soluzione
Sottraendo 5: $-2x>6$. Dividendo per $-2$, negativo, il verso si inverte: $x<-3$. L'insieme è $(-\infty;-3)$, con l'estremo escluso perché la disuguaglianza è stretta. Verifica con $x=-4$: $5+8=13>11$.
:::

::: esercizio Intersezione o unione [base]
Scrivi con gli intervalli l'insieme dei valori che soddisfano «$x>-1$ e $x\le3$» e quello dei valori che soddisfano «$x\le-1$ oppure $x>3$». Che relazione c'è fra i due insiemi?
>>> soluzione
Il primo è $(-1;3]$, il secondo $(-\infty;-1]\cup(3;+\infty)$. I due insiemi sono complementari: ogni numero reale appartiene a uno e a uno solo dei due, perché la seconda condizione è la negazione della prima.
:::

::: esercizio Soluzioni intere [base]
Quanti interi soddisfano $1<x<6$? E $1\le x\le6$?
>>> soluzione
Nel primo caso gli interi sono 2, 3, 4 e 5, quattro in tutto, perché gli estremi sono esclusi. Nel secondo caso si aggiungono 1 e 6, e gli interi diventano sei.
:::
