---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle disequazioni lineari ai sistemi con soluzioni intere, dalle fratte alle irrazionali, con il carico di un rover, il cratere di un meteoroide, le dune che avanzano a velocità diverse e un masso in bilico che aspetta un terremoto
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: disequazioni lineari; intervalli, intersezione e unione; segno di un prodotto; disequazioni di secondo grado; segno del trinomio e discriminante; disequazioni fratte e punti esclusi; disequazioni con valore assoluto; disequazioni irrazionali; disequazioni con parametro; sistemi di disequazioni; quantità discrete e soluzioni intere; vincoli geometrici
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-ag: 0.25*g
---
## I dati {#dati}

Diversi problemi partono da luoghi vicini a {{colonia}}. La gravità del pianeta è {{g|2}} m/s². Le Barcane di Ginor sono cinque dune alte da 2,7 a 7,0 m, e la loro velocità di avanzamento è inversamente proporzionale all'altezza. Il Cratere Ulnor è largo 73 m, e un cratere da impatto è circa venti volte più largo del corpo che lo scava. Il Masso di Pecor, di circa 489 t, è in bilico su una roccia più piccola. Gli altri problemi contengono tutti i dati necessari.

## Come verificare un risultato {#verifica}

L'insieme soluzione di una disequazione si controlla con un numero di prova scelto dentro ogni intervallo trovato e uno scelto fuori: il primo deve rendere vera la disequazione di partenza, il secondo falsa. Ogni estremo incluso va sostituito, e deve dare un'uguaglianza ammessa; ogni estremo escluso va motivato, perché rende la disuguaglianza falsa o l'espressione priva di significato. Per un problema concreto si interseca il risultato con il dominio delle grandezze, e se le grandezze contano oggetti si passa agli interi.

## Livello base {#base}

::: esercizio Una lineare [base]
Risolvi $4-3x\le10$ e scrivi la soluzione come intervallo.
>>> soluzione
Sottraendo 4: $-3x\le6$. Dividendo per $-3$, il verso si inverte: $x\ge-2$. L'insieme è $[-2;+\infty)$. Prova: con $x=0$ si ha $4\le10$, vero; con $x=-3$ si ha $13\le10$, falso.
:::

::: esercizio Intersezione e unione [base]
Scrivi con gli intervalli «$x\ge-1$ e $x<5$» e «$x<-1$ oppure $x\ge5$».
>>> soluzione
Il primo insieme è $[-1;5)$, il secondo $(-\infty;-1)\cup[5;+\infty)$. I due insiemi sono complementari: la seconda condizione nega la prima.
:::

::: esercizio Un prodotto [base]
Risolvi $(x-3)(x+4)\le0$.
>>> soluzione
Gli zeri sono $-4$ e 3. Il prodotto è negativo fra gli zeri e nullo negli zeri: l'insieme è $[-4;3]$. Prova con $x=0$: $(-3)\cdot4=-12\le0$.
:::

::: esercizio Una distanza [base]
Risolvi $|x+2|<5$.
>>> soluzione
La condizione chiede che $x$ disti meno di 5 da $-2$: $-7<x<3$, cioè l'intervallo $(-7;3)$.
:::

::: esercizio Il carico del rover [base]
Un rover porta al più 2000 kg. A bordo ci sono già 200 kg di attrezzatura, e ogni cassa di ghiaccio pesa 150 kg. Quante casse può caricare al massimo?
>>> soluzione
Con $n$ casse: $150n+200\le2000$, cioè $n\le12$. Le casse sono intere, quindi al più 12. Con 12 casse il carico è esattamente 2000 kg, ammesso dalla richiesta larga.
:::

## Livello medio {#medio}

::: esercizio Un trinomio [medio]
Risolvi $x^2-5x+6>0$.
>>> soluzione
Il trinomio ha radici 2 e 3 e coefficiente $a=1>0$: è positivo fuori dalle radici. L'insieme è $(-\infty;2)\cup(3;+\infty)$, con gli estremi esclusi perché la richiesta è stretta.
:::

::: esercizio Un quoziente [medio]
Risolvi $\dfrac{x+1}{x-3}\le0$.
>>> soluzione
Il numeratore si annulla in $-1$, il denominatore in 3, escluso. Il quoziente è negativo fra $-1$ e 3 e nullo in $-1$: l'insieme è $[-1;3)$.
:::

::: esercizio Un parametro [medio]
Discuti $(m-2)\,x>m-2$ al variare di $m$.
>>> soluzione
Per $m>2$ si divide per un positivo: $x>1$. Per $m<2$ si divide per un negativo e il verso si inverte: $x<1$. Per $m=2$ la disequazione è $0>0$, falsa per ogni $x$: nessuna soluzione.
:::

::: esercizio Il corpo del cratere [medio]
Quale diametro deve avere almeno un corpo che cade sul pianeta per scavare un cratere largo almeno 50 m? Il corpo che ha scavato il Cratere Ulnor rispetta la condizione?
>>> soluzione
Con un cratere largo circa $20D$, la condizione $20D\ge50$ dà $D\ge2{,}5$ m. Il corpo del Cratere Ulnor misurava circa $73/20\approx3{,}6$ m, e rispetta la condizione.
:::

::: esercizio Contare le soluzioni intere [medio]
Quante coppie di interi $(x,y)$ soddisfano insieme $x\ge2$, $y\ge3$ e $x+y\le8$?
>>> soluzione
Per $x=2$, $y$ va da 3 a 6: quattro coppie. Per $x=3$, tre coppie; per $x=4$, due; per $x=5$, una. Per $x=6$ servirebbe $y\le2$, contro $y\ge3$. In tutto $4+3+2+1=10$ coppie.
:::

## Livello avanzato {#avanzato}

::: esercizio Una radice e due casi [avanzato]
Risolvi $\sqrt{x+7}>x+1$.
>>> soluzione
Il dominio è $x\ge-7$. Per $-7\le x<-1$ il secondo membro è negativo e la disequazione è vera. Per $x\ge-1$ entrambi i membri sono positivi o nulli, e si eleva: $x+7>x^2+2x+1$, cioè $x^2+x-6<0$, vera fra $-3$ e 2; con $x\ge-1$ resta $[-1;2)$. Unendo: $[-7;2)$.
:::

::: esercizio Due distanze [avanzato]
Risolvi $|x-1|+|x-5|\le6$.
>>> soluzione
Per $x<1$ la somma vale $6-2x$, e $6-2x\le6$ dà $x\ge0$: $[0;1)$. Fra 1 e 5 la somma vale 4, sempre al più 6: $[1;5]$. Per $x>5$ la somma vale $2x-6$, e $2x-6\le6$ dà $x\le6$: $(5;6]$. L'unione è $[0;6]$.
:::

::: esercizio Le dune veloci [avanzato]
La velocità di una barcana è $v=k/h$, con $h$ l'altezza. Quali dune avanzano almeno una volta e mezza più in fretta della duna più alta, di 7,0 m?
>>> soluzione
Serve $k/h\ge1{,}5\,k/7$. Dividendo per $k>0$ e moltiplicando per $7h>0$: $7\ge1{,}5h$, cioè $h\le4{,}67$ m circa. Le dune alte fra 2,7 e circa 4,67 m soddisfano la condizione; la più bassa avanza circa $7/2{,}7\approx2{,}6$ volte più in fretta della più alta.
:::

::: esercizio Il masso in bilico [avanzato]
Un masso in bilico si ribalta se una scossa orizzontale gli impone un'accelerazione $a$ tale che $a/g$ superi il rapporto fra la mezza larghezza dell'appoggio e l'altezza del baricentro. Per il Masso di Pecor supponi una mezza larghezza di 0,6 m e un baricentro a 2,4 m. Per quali accelerazioni resta in piedi? La massa conta?
>>> soluzione
Resta in piedi se $a/g<0{,}6/2{,}4=0{,}25$, cioè $a<0{,}25\,g\approx{{ag|1}}$ m/s². La massa è assente dalla condizione, che dipende soltanto dalla forma; la gravità fissa il valore in m/s² della soglia, che resta un quarto di $g$.
:::

::: esercizio Sempre positivo [avanzato]
Per quali valori di $k$ il trinomio $x^2-2kx+9$ è positivo per ogni $x$?
>>> soluzione
Il coefficiente di $x^2$ è positivo, e serve un discriminante negativo: $4k^2-36<0$, cioè $k^2<9$, cioè $-3<k<3$. Per $k=\pm3$ il trinomio diventa $(x\mp3)^2$, che si annulla in un punto.
:::
