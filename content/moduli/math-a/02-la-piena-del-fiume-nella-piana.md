---
id: m02
titolo: La piena del fiume nella piana
sottotitolo: Capitolo di campo sul fiume che attraversa la piana condivisa con il villaggio, dove una piena può sfiorare l'argine o superarlo, per imparare la tabella dei segni di un prodotto, le disequazioni polinomiali, il ruolo degli zeri doppi, la sostituzione che riduce una biquadratica a un'equazione di secondo grado e la lettura qualitativa di un grafico
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: tabella dei segni; disequazioni polinomiali; cambiamento di segno e parità della molteplicità; molteplicità di uno zero; biquadratiche e sostituzione; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafi «Molteplicità e cambiamento di segno» e «Radici razionali e fattori quadratici», con il sottoparagrafo «Un quarto grado, senza una formula risolutiva nuova», ed esercizi svolti A.02 e A.06; capitolo «Disequazioni», paragrafi «Segno di un prodotto» e «Quadratiche: fattori, vertice e discriminante»
---
## Il fiume e l'argine {#fiume}

Il fiume attraversa la piana alluvionale prima di sfociare nel porto di {{colonia}}. Nella piana stanno le case del {{villaggio}} e i moduli più bassi della colonia, e un argine di terra protegge entrambi. Quando piove a lungo sui monti, un'onda di piena scende lungo il fiume, e la domanda è sempre la stessa: l'acqua supererà l'argine, e per quanto tempo? Tamaru, che il villaggio ha incaricato di seguire con la colonia le misure del fiume, porta alla scuola le previsioni dell'ultima stagione. Le misure arrivano ogni ora da due aste graduate, una vicino al {{villaggio}} e una presso la colonia, e la stazione le combina con la pioggia caduta a monte per calcolare la previsione delle ore successive. Graziella Ingrassia ne fa il tema della lezione.

## Una previsione con uno zero doppio {#doppio}

La stazione di misura sul fiume prevede la differenza $D$ fra il livello dell'acqua e la sommità dell'argine, in centimetri, nelle ore successive all'inizio della previsione. Quando $D$ è negativo l'acqua resta sotto la sommità; quando è positivo l'acqua tracima. La prima previsione di Tamaru, per le prime sedici ore, è
$$D_1(t)=-0{,}1\,(t+2)(t-10)^2.$$
Ilde Vaccari legge gli zeri: $t=-2$, fuori dall'intervallo delle sedici ore, e $t=10$, con molteplicità 2. Nell'intervallo considerato il fattore $t+2$ è positivo, il fattore $(t-10)^2$ è positivo tranne in $t=10$, dove vale zero, e il coefficiente $-0{,}1$ è negativo. Quindi $D_1(t)\le0$ in tutto l'intervallo, e $D_1(10)=0$. Alla decima ora l'acqua raggiunge esattamente la sommità dell'argine e poi scende, senza tracimare. È lo zero doppio: il grafico tocca l'asse e torna dallo stesso lato.

Tamaru racconta che quella notte l'acqua arrivò davvero a pochi centimetri dalla sommità, e che per ore nessuno lasciò l'argine. Ilde chiede che cosa sarebbe successo con un po' di pioggia in più.

## Una previsione con due zeri semplici {#semplici}

La seconda previsione, calcolata con una pioggia appena più intensa, è
$$D_2(t)=-0{,}1\,(t+2)(t-8)(t-12).$$
Lo zero doppio si è diviso in due zeri semplici, 8 e 12, ai due lati del 10. Per sapere dove $D_2$ è positivo serve la tabella dei segni. Si segnano sulla retta i punti in cui ciascun fattore si annulla, si studia il segno di ciascun fattore negli intervalli che ne risultano, e si moltiplicano i segni, contando anche il coefficiente negativo.

| $t$ | $-2<t<8$ | $8<t<12$ | $t>12$ |
|---|---|---|---|
| $t+2$ | $+$ | $+$ | $+$ |
| $t-8$ | $-$ | $+$ | $+$ |
| $t-12$ | $-$ | $-$ | $+$ |
| $-0{,}1$ | $-$ | $-$ | $-$ |
| $D_2(t)$ | $-$ | $+$ | $-$ |

L'acqua tracima fra l'ottava e la dodicesima ora, per quattro ore. A metà dell'intervallo, alla decima ora, $D_2(10)=-0{,}1\cdot12\cdot2\cdot(-2)=4{,}8$ cm: l'acqua supera la sommità di quasi cinque centimetri. La disequazione $D_2(t)\ge0$, con $t\ge0$, ha come soluzione l'intervallo $[8;12]$, estremi compresi perché lì $D_2$ vale zero.

## Più pioggia, più ore {#ore}

Tamaru chiede come cambia la durata della tracimazione se la pioggia aumenta ancora. Le previsioni della stazione, nei giorni di piena, hanno tutte la stessa forma, con gli zeri disposti simmetricamente attorno alla decima ora:
$$D(t)=-0{,}1\,(t+2)\,\big[(t-10)^2-d^2\big]=-0{,}1\,(t+2)(t-10+d)(t-10-d).$$
Con $d=0$ si ritrova la prima previsione, con lo zero doppio; con $d=2$ la seconda, con gli zeri 8 e 12. La tracimazione dura $2d$ ore, l'intervallo fra $10-d$ e $10+d$. Alla decima ora l'acqua supera la sommità di $D(10)=0{,}1\cdot12\cdot d^2=1{,}2\,d^2$ centimetri: con $d=3$, sei ore di tracimazione, il sormonto arriva a 10,8 cm.

Ilde nota che la relazione è lontana dalla proporzionalità: raddoppiando la durata, da due a quattro ore, il sormonto alla decima ora quadruplica, da 1,2 a 4,8 cm. La forma della famiglia lo spiega: allontanare di $d$ i due zeri da 10 fa crescere il valore in 10 con il quadrato di $d$.

## Un margine di sicurezza {#margine}

La colonia vuole sapere anche da quando l'acqua resta a meno di 10 cm dalla sommità, perché a quel punto i moduli più bassi vanno chiusi. Con la seconda previsione serve risolvere $D_2(t)\ge-10$, cioè $D_2(t)+10\ge0$, e il nuovo polinomio non si scompone con numeri semplici. Ilde tabula qualche valore con la regola di Ruffini: $D_2(5)=-14{,}7$, $D_2(5{,}5)\approx-12{,}2$, $D_2(6)=-9{,}6$. Il margine scende sotto i 10 cm fra la quinta ora e mezza e la sesta, poco prima della sesta. Graziella avverte che restringere ancora l'intervallo, dimezzandolo a ogni passo, è un metodo con un nome e con una garanzia sull'errore, che la classe incontrerà più avanti; per l'allarme basta l'ora intera.

## Perché i segni si alternano {#alternanza}

Ilde osserva che nella tabella i segni del prodotto si alternano a ogni zero. Succede perché ogni zero è semplice: passando un punto in cui un fattore di primo grado si annulla, quel fattore cambia segno e gli altri no. Con uno zero doppio il fattore $(t-a)^2$ resta positivo da entrambe le parti, e il segno del prodotto resta lo stesso, come accadeva nella prima previsione. Una regola rapida, quando tutti i fattori sono di primo grado o loro potenze: si parte dall'intervallo più a destra, dove il segno è quello del coefficiente principale, e procedendo verso sinistra si cambia segno a ogni zero di molteplicità dispari e lo si mantiene a ogni zero di molteplicità pari.

Per $D_2$ il coefficiente principale è $-0{,}1$, negativo: a destra di 12 il segno è negativo, fra 8 e 12 positivo, fra $-2$ e 8 negativo, a sinistra di $-2$ positivo. La tabella lo conferma.

## Un punto isolato {#isolato}

Graziella propone una disequazione che inganna spesso: $(x-2)^2(x+3)\le0$. Il quadrato è positivo tranne in $x=2$, dove vale zero. Per $x\neq2$ il segno del prodotto è quello di $x+3$, che è negativo o nullo per $x\le-3$. Ma in $x=2$ il prodotto vale zero, e la disequazione con il segno di minore o uguale è soddisfatta anche lì. La soluzione è
$$(-\infty;-3]\cup\{2\}.$$
Ilde nota che dimenticare il punto isolato è facile: l'intervallo $(2;+\infty)$ è escluso, ma il suo estremo sinistro no. Con la disequazione stretta, $(x-2)^2(x+3)<0$, il punto 2 sparisce, e la soluzione è $(-\infty;-3)$.

## Il letto del fiume e una biquadratica {#biquadratica}

Tamaru porta anche il profilo trasversale del fiume poco a monte del {{villaggio}}, dove l'acqua si divide in due rami attorno a un isolotto. Con $x$ la distanza dal centro dell'isolotto, in decine di metri, la quota del fondo rispetto al pelo dell'acqua, in metri, è descritta da
$$y(x)=x^4-5x^2+4.$$
Il polinomio contiene soltanto potenze pari. Ponendo $u=x^2$, con $u\ge0$, diventa una quadratica, $u^2-5u+4$, che si scompone in $(u-1)(u-4)$, perché due numeri con somma $-5$ e prodotto 4 sono $-1$ e $-4$. Tornando a $x$, due differenze di quadrati:
$$y(x)=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2).$$
Gli zeri, tutti semplici, sono $-2$, $-1$, 1, 2.

| $x$ | $x<-2$ | $-2<x<-1$ | $-1<x<1$ | $1<x<2$ | $x>2$ |
|---|---|---|---|---|---|
| $x^2-1$ | $+$ | $+$ | $-$ | $+$ | $+$ |
| $x^2-4$ | $+$ | $-$ | $-$ | $-$ | $+$ |
| $y(x)$ | $+$ | $-$ | $+$ | $-$ | $+$ |

Il fondo è sott'acqua per $1<|x|<2$, cioè nei due rami, larghi dieci metri ciascuno, ed emerge al centro, per $|x|<1$, dove sta l'isolotto, e oltre $|x|>2$, dove cominciano le sponde. La simmetria della tabella corrisponde a una proprietà del polinomio: $y(-x)=y(x)$, perché contiene soltanto potenze pari, e il profilo è simmetrico rispetto al centro dell'isolotto. Nel ramo, a metà fra 1 e 2, la profondità è $y(1{,}5)=5{,}0625-11{,}25+4\approx-2{,}2$ m.

## Il grafico qualitativo {#grafico}

Per finire, Graziella chiede di disegnare il grafico della seconda previsione senza calcolare altri valori. Ilde segna gli zeri $-2$, 8 e 12, tutti attraversamenti; usa il segno del coefficiente principale per i due estremi, positivo molto a sinistra e negativo molto a destra; e collega i tratti rispettando la tabella. Un polinomio di terzo grado con coefficiente principale negativo scende da sinistra verso destra all'ingrosso, con una gobba positiva fra 8 e 12. Il disegno tace sull'altezza esatta della gobba, che la classe ha calcolato in un punto, e sulla posizione esatta del massimo; dice invece dove il polinomio è positivo, dove negativo, dove si annulla e come. Il grafico della prima previsione, disegnato accanto, ha la stessa forma generale ma una sola differenza decisiva: al posto della gobba sopra l'asse, il tratto fra 8 e 12 sale fino a toccare l'asse in 10 e ridiscende. I due grafici, sovrapposti, mostrano come una piccola variazione dei dati trasformi uno zero doppio in due zeri semplici vicini, e un'acqua che sfiora l'argine in un'acqua che lo supera.

## Che cosa resta {#bilancio}

Il segno di un prodotto si legge in una tabella dei segni, dagli zeri dei fattori. Attraversando uno zero di molteplicità dispari il segno cambia, attraversando uno zero di molteplicità pari resta lo stesso; all'estremo destro il segno è quello del coefficiente principale. Una disequazione non stretta include gli zeri, anche quando uno zero doppio isolato sta fuori dagli intervalli. Un polinomio con sole potenze pari si riduce con $u=x^2$ a un polinomio di grado metà, e il suo grafico è simmetrico. Uno zero doppio descrive un livello che arriva al limite senza superarlo. Tamaru e la colonia decidono di alzare l'argine di dieci centimetri nel tratto più basso.

## Domande di controllo {#controllo}

::: esercizio Una tabella dei segni [medio]
Risolvi $(x+1)(x-3)(x-5)>0$.
>>> soluzione
Zeri semplici $-1$, 3, 5; coefficiente principale positivo. Segno positivo per $x>5$, negativo fra 3 e 5, positivo fra $-1$ e 3, negativo per $x<-1$. Soluzione: $(-1;3)\cup(5;+\infty)$.
:::

::: esercizio Una biquadratica [medio]
Scomponi $x^4-10x^2+9$ e risolvi $x^4-10x^2+9\le0$.
>>> soluzione
Con $u=x^2$: $u^2-10u+9=(u-1)(u-9)$, quindi $(x-1)(x+1)(x-3)(x+3)$. Il polinomio è negativo o nullo per $1\le|x|\le3$: soluzione $[-3;-1]\cup[1;3]$.
:::

::: esercizio Uno zero doppio [medio]
Risolvi $(x+4)^2(x-1)\ge0$.
>>> soluzione
Il quadrato è positivo tranne in $-4$. Per $x\neq-4$ il segno è quello di $x-1$, positivo o nullo per $x\ge1$. Si aggiunge lo zero $x=-4$: soluzione $\{-4\}\cup[1;+\infty)$.
:::

::: esercizio Sei ore di tracimazione [medio]
Scrivi la previsione della famiglia $D(t)=-0{,}1\,(t+2)\big[(t-10)^2-d^2\big]$ che dà sei ore di tracimazione, trova i suoi zeri nell'intervallo considerato e risolvi $D(t)\ge0$ per $t\ge0$.
>>> soluzione
Sei ore significano $d=3$: $D(t)=-0{,}1\,(t+2)(t-7)(t-13)$. Gli zeri nell'intervallo sono 7 e 13, e il segno, negativo all'estremo destro, è positivo fra 7 e 13. Soluzione: $[7;13]$.
:::
