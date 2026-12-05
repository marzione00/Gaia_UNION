---
id: m17
titolo: Le parole dell'approssimazione
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dal teorema degli zeri alla tolleranza, con la definizione di ciascun termine, un esempio tratto dai moduli e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: teorema degli zeri; continuità come ipotesi; esistenza di una radice; unicità e monotonia stretta; separazione delle radici; tabulazione e cambi di segno; metodo di bisezione; errore massimo del punto medio; criterio di arresto; numero di passi necessari; residuo; errore sulla radice; certificazione di un'approssimazione; controllo nelle equazioni di partenza
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi da «Esistenza e unicità sono risultati distinti» a «Esercizi svolti»
---
Alla fine del percorso Iacopo Testoni aveva un quaderno pieno di parole usate in fretta, e Nerina Orlandini gli ha chiesto di trasformarlo in un glossario per la scuola della colonia {{colonia}}. Ne sono uscite trenta voci. Ciascuna dà una definizione, un esempio preso da uno dei luoghi visitati e, quando serve, l'equivoco in cui gli studenti cadono più spesso.

## Come sono ordinate le voci {#ordine}

Le voci seguono l'ordine in cui le domande si presentano davanti a un'equazione. Il primo gruppo riguarda l'esistenza di una radice, il secondo la sua unicità e la separazione dalle altre, il terzo il metodo di bisezione. Il quarto gruppo raccoglie gli errori e i controlli, il quinto le parole con cui si certifica un risultato e lo si confronta con le misure. Dentro ogni gruppo le voci vanno dalla più generale alla più tecnica.

## Esistenza {#esistenza}

**Radice.** Un numero che, sostituito all'incognita, rende vera l'equazione; per un'equazione scritta come $f(x)=0$ è uno zero di $f$. Le radici di $x^3-x-1=0$ e della cubica di Leonardo Pisano sono irrazionali, e si conoscono soltanto in forma approssimata.

**Teorema degli zeri.** Se $f$ è continua su $[a;b]$ e $f(a)$, $f(b)$ hanno segno opposto, esiste almeno un punto interno in cui $f$ si annulla. Il teorema garantisce l'esistenza e tace sul numero delle radici e sulla loro posizione esatta.

**Funzione continua.** Una funzione i cui valori si avvicinano a $f(c)$ quando la variabile si avvicina a $c$, in ogni punto dell'intervallo. I polinomi sono continui ovunque; una funzione con un denominatore che si annulla perde la continuità in quel punto.

**Cambio di segno.** La situazione in cui una funzione assume valori di segno opposto in due punti. Con la continuità garantisce una radice in mezzo. L'equivoco più comune è leggere al contrario: segni uguali agli estremi lasciano aperta ogni possibilità, anche due radici.

**Salto.** Un punto in cui la funzione passa bruscamente da un valore a un altro, come la potenza del riscaldatore della stazione Topa. Una funzione con un salto può cambiare segno senza annullarsi, e la bisezione converge allora al salto.

**Intervalli annidati.** Una successione di intervalli chiusi, ciascuno dentro il precedente, con lunghezze che diventano piccole quanto si vuole. Fra i numeri reali esiste sempre un unico punto comune a tutti; fra i razionali può mancare, come per gli intervalli che stringono la radice di 2.

## Unicità e separazione {#unicita}

**Unicità.** La proprietà di un'equazione che ha una sola radice in un intervallo. Si dimostra con un argomento diverso da quello dell'esistenza, di solito la monotonia stretta. Un cambio di segno da solo dice «almeno una», e nella regola rapida dell'avamposto Isten era stato letto come «una sola».

**Funzione strettamente crescente.** Una funzione per cui $x_1<x_2$ implica $f(x_1)<f(x_2)$. Assume ogni valore al più una volta, quindi ha al più uno zero. La sola crescenza, con il segno minore o uguale, ammette tratti costanti e non basta.

**Confronto per differenza.** Il metodo per dimostrare la monotonia senza derivate: si scrive $f(y)-f(x)$, si raccoglie $y-x$ e si dimostra che il fattore rimasto è positivo. Nei serbatoi della miniera Lipa il fattore era stimato termine per termine.

**Separazione delle radici.** La scelta di intervalli disgiunti, ciascuno con una sola radice. Si ottiene con una tabella di valori e una prova di unicità su ciascun tratto. Senza separazione, la bisezione trova una radice qualsiasi fra quelle presenti.

**Tabulazione.** Il calcolo dei valori di una funzione su punti equidistanti, per cercare i cambi di segno. Un passo troppo largo può nascondere due radici vicine; un passo più fitto le mostra, a patto di calcolare i valori con cifre sufficienti.

**Radice doppia.** Una radice in cui la funzione tocca lo zero senza attraversarlo, come $(x-1)^2$ in 1 o la temperatura minima che sfiora la soglia. Manca il cambio di segno, e la bisezione non può cominciare; vicino a una radice doppia anche piccoli errori nei dati spostano molto le radici.

## Bisezione {#bisezione}

**Metodo di bisezione.** Il procedimento che dimezza a ogni passo un intervallo con estremi di segno opposto e conserva la metà in cui il segno cambia. È lento, una cifra binaria per passo, e il suo errore è sempre garantito.

**Punto medio.** Il numero $(a+b)/2$, centro dell'intervallo corrente. È la stima che la bisezione propone, perché dista da ogni punto dell'intervallo al più metà della sua lunghezza.

**Invariante.** La proprietà che la procedura conserva a ogni passo: gli estremi dell'intervallo hanno segno opposto. Nel registro del relitto Eldu un bit invertito aveva rotto l'invariante, e l'intervallo finale aveva estremi dello stesso segno.

**Intervallo iniziale.** L'intervallo da cui la bisezione parte. Più è corto, meno passi servono: per il cubo di gesso, una stima con le potenze di dieci ha ridotto l'intervallo da $[10;100]$ a $[27;28]$ centimetri.

**Errore massimo del punto medio.** Dopo $n$ passi da un intervallo lungo $L$, il punto medio dista dalla radice al più $L/2^{n+1}$. L'errore effettivo è di solito minore, ma la garanzia vale per qualunque posizione della radice.

**Numero di passi.** Il più piccolo $n$ con $L/2^{n+1}\le\varepsilon$, dove $\varepsilon$ è l'errore richiesto. Si calcola prima di cominciare: dieci passi riducono l'intervallo di circa mille volte, perché $2^{10}=1024$.

## Errori e controlli {#errori}

**Criterio di arresto.** La regola che dice quando fermarsi, fissata prima dei calcoli. Conviene sceglierla in base all'incertezza dei dati: nel termometro dell'avamposto Marne bastava un errore di calcolo venti volte più piccolo della tolleranza del sensore.

**Residuo.** Il valore $f(x)$ in un'approssimazione $x$. Misura quanto l'equazione è quasi soddisfatta. L'equivoco più comune è prenderlo per l'errore sulla radice: per $(x-1)^3$ il residuo in 1,01 è un milionesimo e la distanza dalla radice è un centesimo.

**Errore sulla radice.** La distanza fra l'approssimazione e la radice vera. La bisezione lo maggiora direttamente con la lunghezza dell'intervallo; per ricavarlo dal residuo serve sapere quanto è ripida la funzione vicino alla radice.

**Segno arrotondato.** Il segno di $f(m)$ calcolato con un numero limitato di cifre. Vicino alla radice $f(m)$ è piccolo, e un arrotondamento può invertirlo: per $x^3-x-1$ in 1,3247 tre cifre decimali sul cubo danno un segno sbagliato.

**Soluzione estranea.** Un numero che soddisfa un'equazione trasformata e viola quella di partenza, comparso per esempio elevando al quadrato. In $\sqrt{x+3}=x-3$ il numero 1 è estraneo; una bisezione sull'equazione trasformata lo troverebbe con grande precisione.

**Controllo nelle equazioni di partenza.** La sostituzione della soluzione approssimata in tutte le equazioni iniziali, comprese quelle eliminate durante il calcolo. Nella vasca delle serre di Arto il controllo era stato fatto sia sul volume sia sull'area del telo.

## Certificare e confrontare {#certificare}

**Certificazione.** La verifica che un'approssimazione ha un errore entro una soglia, ottenuta calcolando $f$ in due punti vicini con segni opposti. Vale qualunque sia il metodo con cui l'approssimazione è stata trovata, e richiede soltanto la continuità e due valori calcolati con cura.

**Lato sicuro.** L'estremo dell'intervallo che sta certamente dalla parte permessa, quando una direzione dell'errore è vietata. Per il livello del ghiaccio nei serbatoi della miniera Lipa si riportava l'estremo sinistro, perché il punto medio poteva superare la radice.

**Tolleranza.** Lo scarto massimo ammesso fra una misura e il valore vero, fissato da una norma o da un accordo. Può essere simmetrica, come per i contatori dell'acqua, o in una sola direzione, come per le confezioni; la scelta decide chi sopporta l'incertezza.

**Rumore.** La variazione casuale di una misura ripetuta nelle stesse condizioni. Vicino alla radice rende casuali i segni, e la bisezione su dati rumorosi ferma l'intervallo in un punto qualsiasi di una fascia larga quanto il rumore diviso per la pendenza.

**Metodo iterativo.** Un procedimento che produce una successione di approssimazioni applicando ripetutamente la stessa formula, come $E_{k+1}=M+e\sin E_k$ per l'equazione di Keplero. Può essere molto più rapido della bisezione, e la sua convergenza va dimostrata caso per caso.

**Approssimazione di una radice irrazionale.** Un numero razionale vicino a una radice che non si scrive con un numero finito di cifre. Si dà con l'errore: «27,84 cm con errore inferiore a 0,031 cm» dice più di «27,8437 cm».

## Per verificare le voci {#verifica}

::: esercizio Due voci a confronto [base]
Spiega con un esempio la differenza fra residuo ed errore sulla radice.
>>> soluzione
Per $f(x)=(x-1)^3$ e $x=1{,}01$ il residuo è $10^{-6}$, l'errore sulla radice è $0{,}01$. Il residuo è piccolo perché la funzione è piatta vicino alla radice.
:::

::: esercizio Quale voce manca [base]
Una funzione cambia segno fra 0 e 1, ma la bisezione converge a un punto in cui i valori di $f$ crescono invece di diminuire. Quale voce del glossario spiega che cosa succede?
>>> soluzione
La voce «Salto», o la mancanza di continuità: la funzione ha una discontinuità e la bisezione converge al punto in cui la funzione salta.
:::
