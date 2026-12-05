---
id: m06
titolo: Il volume delle vasche
sottotitolo: Esempio svolto sulle terrazze di travertino che scendono a gradini lungo il pendio, per costruire passo per passo un polinomio che dà il volume d'acqua di ogni vasca, valutarlo, sommarlo, invertirlo con la regola di Ruffini e controllarne le unità
tipo: esempio
livello: applica
minuti: 35
luogo: raro:travertino
concetti: polinomi e grado; operazioni fra monomi e polinomi; regola di Ruffini; radici razionali di un polinomio; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Monomi e polinomi», «La distributività genera i prodotti» e «Divisione tra polinomi e significato del resto»; le misure delle vasche sono di fantasia
c-v2: 2^2*(2+3)/4
c-v3: 3^2*(3+3)/4
c-v4: 4^2*(4+3)/4
c-v5: 5^2*(5+3)/4
c-s4: 2*4^2+4.5*4
---
## Nove vasche sul pendio {#vasche}

Le Terrazze di Bequa sono nove vasche di travertino che scendono a gradini lungo un pendio, a qualche chilometro da {{colonia}}. L'acqua sotterranea, ricca di anidride carbonica, scioglie il calcare in profondità; quando sgorga perde il gas, e il carbonato di calcio precipita formando i bordi delle vasche. I bordi crescono più in fretta dove l'acqua scorre veloce, e così le vasche si alzano e restano piene. Gianmaria Tavernari, il magazziniere, vorrebbe sapere quanta acqua contengono in tutto: in caso di guasto al dissalatore, le terrazze potrebbero servire da riserva per l'irrigazione delle serre.

Lucilla Arcangeli si offre di fare il conto. Ha misurato le nove vasche con un nastro e un'asta graduata, e ha notato una regolarità: la lunghezza di ogni vasca supera di circa 3 metri la sua larghezza, e la profondità media è circa un quarto della larghezza. Le vasche più larghe sono anche più profonde, perché i bordi crescono insieme alle pareti. Il modello è approssimato, e Lucilla lo dichiara come ipotesi.

## Primo passo: il polinomio del volume {#polinomio}

Chiamiamo $x$ la larghezza di una vasca, in metri. Allora la lunghezza è $x+3$ e la profondità $x/4$. Trattando la vasca come un parallelepipedo, il volume è il prodotto delle tre dimensioni:
$$V(x)=x\cdot(x+3)\cdot\frac x4=\frac{x^2(x+3)}{4}=\frac{x^3+3x^2}{4}.$$
Il volume è un polinomio di terzo grado in $x$, come ci si aspetta per una grandezza che si misura in metri cubi. Il controllo delle unità conferma: metri per metri per metri danno metri cubi. Il controllo con un valore comodo conferma lo sviluppo: con $x=2$ la forma fattorizzata dà $4\cdot5/4=5$, quella sviluppata $(8+12)/4=5$.

## Secondo passo: valutare {#valutare}

Le larghezze misurate vanno da 2 a 5 metri. Lucilla calcola il volume per quattro valori tipici:

| larghezza $x$ (m) | lunghezza (m) | profondità (m) | volume $V(x)$ (m³) |
|---|---|---|---|
| 2 | 5 | 0,5 | {{v2|1}} |
| 3 | 6 | 0,75 | {{v3|1}} |
| 4 | 7 | 1 | {{v4|1}} |
| 5 | 8 | 1,25 | {{v5|1}} |

La tabella mostra un fatto che il polinomio spiega: raddoppiando la larghezza da 2 a 4 metri il volume passa da {{v2|0}} a {{v4|0}} metri cubi, quasi sei volte tanto. Per larghezze grandi il termine $x^3/4$ prevale su $3x^2/4$, e il volume cresce circa come il cubo della larghezza: le vasche grandi contano molto più delle piccole. Per il totale, Lucilla somma i volumi delle nove vasche con le larghezze misurate una per una; il risultato è di circa 160 metri cubi, cioè 160 000 litri.

## Terzo passo: il problema inverso {#inverso}

Gianmaria pone una domanda nel verso opposto: il serbatoio di emergenza delle serre contiene 28 metri cubi. Quale larghezza dovrebbe avere una vasca, secondo il modello, per contenere la stessa quantità? Bisogna risolvere
$$\frac{x^3+3x^2}{4}=28,\qquad\text{cioè}\qquad x^3+3x^2-112=0.$$
È un'equazione di terzo grado. Il polinomio ha coefficienti interi, coefficiente direttore 1 e termine noto $-112$, e quindi i suoi eventuali zeri razionali sono divisori di 112. Lucilla parte dai valori plausibili per una larghezza, cioè dai divisori positivi piccoli: 1, 2, 4, 7, 8. Con $x=4$ ottiene $64+48-112=0$. La tabella di Ruffini con 4:

| coefficiente | 1 | 3 | 0 | −112 |
|---|---|---|---|---|
| prodotto per 4 | | 4 | 28 | 112 |
| somma | 1 | 7 | 28 | 0 |

Il quoziente è $x^2+7x+28$. Esistono due numeri con somma 7 e prodotto 28? Due numeri positivi con prodotto 28 sono 1 e 28, 2 e 14, 4 e 7, con somme 29, 16 e 11; nessuna coppia dà 7, e anzi il quoziente non si annulla mai per $x$ reale, perché $x^2+7x+28=(x+3{,}5)^2+15{,}75$, una somma di un quadrato e di un numero positivo. L'unica soluzione reale dell'equazione è $x=4$, coerente con la tabella del secondo passo: una vasca larga 4 metri, lunga 7 e profonda 1 contiene 28 metri cubi.

## Quarto passo: le pareti da sigillare {#pareti}

Per usare le vasche come riserva bisognerebbe sigillare le fessure del travertino con una resina. Quanta superficie va trattata in una vasca? Il fondo misura $x(x+3)$; le due pareti lunghe $2\cdot(x+3)\cdot\frac x4$; le due pareti corte $2\cdot x\cdot\frac x4$. Sommando e riducendo:
$$S(x)=x^2+3x+\frac{x^2+3x}{2}+\frac{x^2}{2}=2x^2+4{,}5x.$$
La superficie è un polinomio di secondo grado, coerente con il fatto che si misura in metri quadrati. Per $x=4$ vale $32+18={{s4|0}}$ metri quadrati.

## Quanto sbaglia il parallelepipedo {#errore}

Gianmaria chiede quanto ci si possa fidare dei 160 metri cubi. Lucilla distingue due tipi di errore. Il primo viene dalle misure: larghezze e profondità sono state lette con un nastro e un'asta, e un errore di qualche centimetro su una vasca larga 4 metri pesa circa l'uno per cento sulla larghezza, e circa il tre per cento sul volume, perché il volume dipende dal cubo della larghezza. Il secondo viene dal modello: le vasche di travertino hanno bordi arrotondati e fondo concavo, e il parallelepipedo le riempie anche negli angoli dove l'acqua non c'è.

Per stimare il secondo errore Lucilla svuota una vasca piccola con una pompa tarata e misura l'acqua estratta: 4,1 metri cubi contro i 5 previsti dal modello, cioè circa un quinto in meno. Se lo scarto vale per tutte le vasche, la riserva vera si avvicina a 130 metri cubi. Lucilla lascia invariato il polinomio, che resta utile per confrontare le vasche fra loro, e aggiunge al rapporto un fattore di correzione misurato, 0,8, con l'avvertenza che è stato ricavato da una sola vasca. Un modello algebrico semplice e un fattore empirico dichiarato sono spesso più onesti di un modello complicato che finge di sapere tutto.

## Che cosa resta {#bilancio}

L'esempio ha percorso quattro operazioni sui polinomi: costruirli da un modello geometrico, valutarli per valori dati, risolvere un'equazione polinomiale con il criterio degli zeri razionali e la regola di Ruffini, sommare e ridurre termini per una superficie. Ogni risultato è stato controllato con le unità e con un valore comodo. Gianmaria annota i 160 metri cubi nel piano di emergenza, con l'avvertenza che il modello delle vasche come parallelepipedi sovrastima il volume, perché i bordi di travertino sono arrotondati e il fondo non è piano.

## Domande di controllo {#controllo}

::: esercizio Una vasca più piccola [medio]
Con il modello di Lucilla, quale volume ha una vasca larga 6 metri? Di quante volte supera il volume della vasca larga 3 metri, e perché il rapporto non è 2?
>>> soluzione
$V(6)=36\cdot9/4=81$ m³, e $V(3)=13{,}5$ m³: il rapporto è 6. Il volume è un polinomio di terzo grado, e raddoppiare la larghezza moltiplica il termine $x^3$ per 8 e il termine $3x^2$ per 4. Il rapporto complessivo sta fra 4 e 8, e qui vale 6; pensare che raddoppi significherebbe trattare il volume come una grandezza di primo grado.
:::

::: esercizio Un altro serbatoio [medio]
Quale larghezza dà, secondo il modello, un volume di 50 m³? Usa il criterio degli zeri razionali.
>>> soluzione
$x^3+3x^2=200$, cioè $x^3+3x^2-200=0$. I divisori positivi di 200 da provare sono 1, 2, 4, 5, 8, 10. Con $x=5$ si ha $125+75-200=0$. Ruffini con 5 dà il quoziente $x^2+8x+40=(x+4)^2+24$, sempre positivo: l'unica soluzione reale è $x=5$, in accordo con la tabella.
:::
