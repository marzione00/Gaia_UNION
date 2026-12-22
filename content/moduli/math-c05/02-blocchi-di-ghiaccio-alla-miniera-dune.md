---
id: m02
titolo: Blocchi di ghiaccio alla Fodina Dune
sottotitolo: Capitolo di campo in una miniera di ghiaccio d'acqua, dove la forma dei blocchi tagliati e il numero dei minatori per turno portano allo studio del segno di un prodotto, alla tabella dei segni, agli zeri doppi e alle disequazioni di secondo grado lette con il discriminante e con la parabola
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:miniera
concetti: segno di un prodotto; tabella dei segni; zeri semplici e zeri doppi; disequazioni di secondo grado; segno del trinomio e discriminante; vincoli geometrici; quantità discrete e soluzioni intere
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Segno di un prodotto», «Quadratiche: fattori, vertice e discriminante» e «Vincoli geometrici e quantità discrete»
c-p10: 10*gRel
---
## La miniera di ghiaccio {#miniera}

Nella Fodina Dune otto persone estraggono ghiaccio d'acqua, la risorsa più preziosa di {{colonia}}: fuso, dà acqua da bere e da irrigare, e scomposto con l'elettricità dà l'ossigeno dei moduli. Un rover porta i blocchi alla colonia, a un chilometro di distanza. Con una gravità di {{gRel|2}} volte quella terrestre, dieci tonnellate di ghiaccio pesano quanto {{p10|1}} tonnellate sulla Terra, e i bracci delle gru sono dimensionati per quel peso.

Fiammetta Folengo, l'ingegnera della miniera, accoglie Galeazzo Malaspina per uno stage. Il primo giorno gli mostra la sega a filo che taglia i blocchi dalla parete: un cavo diamantato teso su un telaio, che segue un contorno rettangolare. La lunghezza del cavo fissa il perimetro della faccia del blocco, 2 metri; il regolamento del trasporto chiede che la faccia abbia un'area di almeno 0,21 metri quadrati, perché blocchi più piccoli si spezzano nel carico. Galeazzo deve trovare quali larghezze del blocco sono ammesse.

## Dalla domanda al trinomio {#trinomio}

Se un lato della faccia misura $x$ metri, l'altro misura $1-x$, e i lati devono essere positivi: $0<x<1$. La condizione sull'area è
$$x(1-x)\ge0{,}21.$$
Portando tutto a sinistra e cambiando segno, cioè moltiplicando per $-1$ e invertendo il verso, si ottiene
$$x^2-x+0{,}21\le0.$$
Il trinomio si scompone: le sue radici sono 0,3 e 0,7, perché la loro somma è 1 e il loro prodotto 0,21. Quindi la disequazione è $(x-0{,}3)(x-0{,}7)\le0$, e bisogna capire dove un prodotto di due fattori è negativo o nullo.

Galeazzo chiede perché si sia cambiato segno. Sveva gli spiega che il passaggio è facoltativo e comodo, perché con il coefficiente di $x^2$ positivo la parabola è rivolta verso l'alto, e la regola dei segni si ricorda più facilmente anche a distanza di mesi. L'importante è non dimenticare l'inversione del verso, perché moltiplicare entrambi i membri per $-1$ riflette tutti i valori rispetto allo zero, e un $\ge$ diventa un $\le$.

::: figura calcolo-math-c05
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,219.03,552,219.03],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[77.58,284,77.58,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,253.03],"s":"x (m)","c":"ax","size":13,"a":"end"},{"t":"text","p":[86.58,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[205.47,219.03,205.47,224.03],"c":"ax"},{"t":"text","p":[205.47,238.03],"s":"0,3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[376.0,219.03,376.0,224.03],"c":"ax"},{"t":"text","p":[376.0,238.03],"s":"0,7","c":"muted","size":12,"a":"middle"},{"t":"line","p":[503.89,219.03,503.89,224.03],"c":"ax"},{"t":"text","p":[503.89,238.03],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[72.58,137.74,77.58,137.74],"c":"ax"},{"t":"text","p":[68.58,141.74],"s":"0,1","c":"muted","size":12,"a":"end"},{"t":"line","p":[72.58,56.45,77.58,56.45],"c":"ax"},{"t":"text","p":[68.58,60.45],"s":"0,2","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[77.58,48.32],[82.32,57.25],[87.05,65.99],[91.79,74.52],[96.53,82.85],[101.26,90.97],[106.0,98.9],[110.74,106.63],[115.47,114.16],[120.21,121.48],[124.95,128.61],[129.68,135.53],[134.42,142.26],[139.16,148.78],[143.89,155.1],[148.63,161.23],[153.37,167.15],[158.11,172.87],[162.84,178.39],[167.58,183.71],[172.32,188.82],[177.05,193.74],[181.79,198.46],[186.53,202.97],[191.26,207.29],[196.0,211.41],[200.74,215.32],[205.47,219.03],[210.21,222.54],[214.95,225.86],[219.68,228.97],[224.42,231.88],[229.16,234.59],[233.89,237.1],[238.63,239.41],[243.37,241.51],[248.11,243.42],[252.84,245.13],[257.58,246.63],[262.32,247.94],[267.05,249.04],[271.79,249.94],[276.53,250.65],[281.26,251.15],[286.0,251.45],[290.74,251.55],[295.47,251.45],[300.21,251.15],[304.95,250.65],[309.68,249.94],[314.42,249.04],[319.16,247.94],[323.89,246.63],[328.63,245.13],[333.37,243.42],[338.11,241.51],[342.84,239.41],[347.58,237.1],[352.32,234.59],[357.05,231.88],[361.79,228.97],[366.53,225.86],[371.26,222.54],[376.0,219.03],[380.74,215.32],[385.47,211.41],[390.21,207.29],[394.95,202.97],[399.68,198.46],[404.42,193.74],[409.16,188.82],[413.89,183.71],[418.63,178.39],[423.37,172.87],[428.11,167.15],[432.84,161.23],[437.58,155.1],[442.32,148.78],[447.05,142.26],[451.79,135.53],[456.53,128.61],[461.26,121.48],[466.0,114.16],[470.74,106.63],[475.47,98.9],[480.21,90.97],[484.95,82.85],[489.68,74.52],[494.42,65.99],[499.16,57.25],[503.89,48.32]],"c":"force2","w":2.4},{"t":"line","p":[205.47,219.03,376.0,219.03],"c":"force3","w":5},{"t":"circle","p":[205.47,219.03,6],"c":"force3"},{"t":"circle","p":[376.0,219.03,6],"c":"force3"},{"t":"text","p":[128.74,190.58],"s":"+","c":"force","size":20,"a":"middle"},{"t":"text","p":[452.74,190.58],"s":"+","c":"force","size":20,"a":"middle"},{"t":"text","p":[290.74,241.79],"s":"−","c":"force3","size":22,"a":"middle"}]}
---
Il trinomio $x^2-x+0{,}21$ sull'intervallo dei lati possibili. È negativo o nullo fra le radici 0,3 e 0,7, estremi inclusi: sono i lati che danno una faccia di almeno 0,21 metri quadrati.
:::

## Il segno di un prodotto {#prodotto}

Un prodotto di numeri diversi da zero è positivo quando contiene un numero pari di fattori negativi, negativo quando ne contiene un numero dispari. Se almeno un fattore è zero, il prodotto è zero. Un fattore di primo grado come $x-a$ cambia segno esattamente in $a$: negativo a sinistra, positivo a destra. Dividendo la retta nei tratti separati dagli zeri dei fattori, su ciascun tratto ogni fattore ha un segno costante, e il segno del prodotto si ricostruisce senza provare tutti i numeri.

Galeazzo compila la tabella dei segni per $(x-0{,}3)(x-0{,}7)$:

| $x$ | $x<0{,}3$ | $0{,}3$ | $0{,}3<x<0{,}7$ | $0{,}7$ | $x>0{,}7$ |
|---|---|---|---|---|---|
| $x-0{,}3$ | − | 0 | + | + | + |
| $x-0{,}7$ | − | − | − | 0 | + |
| prodotto | + | 0 | − | 0 | + |

Il prodotto è negativo fra le due radici e nullo nelle radici, e la richiesta $\le0$ comprende entrambe le cose: l'insieme soluzione è $[0{,}3;0{,}7]$. L'intervallo sta dentro il vincolo geometrico $0<x<1$, quindi resta tutto. La larghezza del blocco deve stare fra 30 e 70 centimetri; con 50 centimetri, il blocco quadrato, l'area è massima, 0,25 metri quadrati.

Un numero di prova per ogni tratto conferma i segni: con $x=0$ il prodotto vale 0,21, positivo; con $x=0{,}5$ vale $-0{,}04$, negativo; con $x=1$ vale di nuovo 0,21. Sveva Chiaramonti, l'insegnante, raccomanda però di ricordare il motivo generale: i numeri di prova controllano il risultato, mentre il segno costante dei fattori su ogni tratto lo spiega.

## Tre fattori {#tre}

La tabella dei segni funziona con qualunque numero di fattori. Fiammetta propone a Galeazzo un esercizio che viene da un vecchio calcolo della miniera: per quali valori vale $(x+3)(x-1)(x-4)\ge0$? Gli zeri ordinati sono $-3$, 1 e 4, e dividono la retta in quattro tratti. Prima di $-3$ tutti e tre i fattori sono negativi, un numero dispari, e il prodotto è negativo. Fra $-3$ e 1 il primo fattore è positivo e gli altri due negativi: due negativi, prodotto positivo. Fra 1 e 4 resta negativo soltanto l'ultimo fattore, e il prodotto è negativo. Oltre 4 sono tutti positivi. Con gli zeri inclusi, l'insieme soluzione è $[-3;1]\cup[4;+\infty)$. Galeazzo nota che, con tre zeri semplici, i segni si alternano a ogni zero, e che il segno dell'ultimo tratto è quello del prodotto dei coefficienti di $x$, qui positivo.

## Il trinomio e la parabola {#parabola}

Per un trinomio di secondo grado la tabella dei segni ha una scorciatoia. Con $a\neq0$ e due radici reali distinte $r_1<r_2$, il trinomio si scrive $a(x-r_1)(x-r_2)$: ha il segno di $a$ fuori dall'intervallo delle radici e il segno opposto fra le radici. Il grafico di $y=ax^2+bx+c$ è una parabola che taglia l'asse orizzontale nelle due radici: se $a>0$ è rivolta verso l'alto, e sta sotto l'asse soltanto fra le radici.

Il discriminante $\Delta=b^2-4ac$ dice quale dei tre casi si presenta. Con $\Delta>0$ le radici sono due e vale la regola appena vista. Con $\Delta=0$ c'è una radice doppia $r$, il trinomio è $a(x-r)^2$, e ha il segno di $a$ ovunque tranne che in $r$, dove si annulla: la parabola tocca l'asse in un punto. Con $\Delta<0$ il trinomio non si annulla mai e ha sempre il segno di $a$. Completando il quadrato lo si vede subito: $x^2+2x+5=(x+1)^2+4$, somma di un quadrato e di un numero positivo, è positivo per ogni $x$. Quindi $x^2+2x+5>0$ è vera per tutti i reali, e $x^2+2x+5\le0$ non è mai vera.

## Quanti minatori per turno {#turno}

Il secondo problema riguarda l'organizzazione. Fiammetta ha registrato che la produzione di un turno, con $n$ minatori nella galleria, è circa $n(14-n)$ tonnellate di ghiaccio. Con pochi minatori la produzione cresce quasi in proporzione; con troppi, nella galleria stretta, gli operai si intralciano, aspettano la gru e la produzione cala. Il contratto con la colonia chiede almeno 40 tonnellate per turno. Galeazzo scrive
$$n(14-n)\ge40,\qquad\text{cioè}\qquad n^2-14n+40\le0.$$
Il trinomio ha radici 4 e 10, perché $4+10=14$ e $4\cdot10=40$, e coefficiente $a=1$ positivo: è negativo o nullo fra le radici. L'insieme soluzione fra i reali è $[4;10]$. Il dominio del problema è fatto di interi, e la risposta è $n\in\{4,5,6,7,8,9,10\}$. La miniera ha otto addetti, quindi può coprire un turno con tutti o dividerli in due turni da quattro, al limite inferiore. Il modello indica anche il numero più produttivo, 7, dove la parabola raggiunge il massimo, 49 tonnellate.

Fiammetta aggiunge un'osservazione pratica: il modello $n(14-n)$ vale soltanto per la galleria attuale. Quando la miniera aprirà una seconda galleria, i minatori potranno dividersi fra due fronti, e la parabola cambierà. Un modello serve a decidere oggi, e va rifatto quando cambiano le condizioni da cui è nato.

## Il vertice e una seconda strada {#vertice}

Sveva mostra un'altra strada per la disequazione dei turni, che passa dal completamento del quadrato. La produzione si riscrive come
$$n(14-n)=49-(n-7)^2,$$
come si controlla sviluppando: $49-n^2+14n-49=14n-n^2$. La scrittura rivela subito il massimo: il quadrato è positivo o nullo, quindi la produzione non supera mai 49 tonnellate, e le raggiunge soltanto per $n=7$, il vertice della parabola. La condizione $49-(n-7)^2\ge40$ diventa $(n-7)^2\le9$, e un quadrato è al più 9 quando la base sta fra $-3$ e 3: $|n-7|\le3$, cioè $4\le n\le10$. Il risultato coincide con quello della tabella dei segni, e la nuova forma aggiunge un'interpretazione: i numeri di minatori ammessi sono quelli che distano al più tre unità dal numero ottimale.

Il completamento del quadrato mostra dunque in un colpo il vertice, il massimo e l'intervallo simmetrico intorno al vertice. Per questo la dispensa del corso lo usa per spiegare il quadro dei segni di ogni trinomio.

## Gli zeri doppi {#doppi}

Sveva aggiunge un caso che la tabella deve trattare con cura. Nella disequazione
$$(x-2)^2(x+1)\le0$$
il fattore $(x-2)^2$ è un quadrato: positivo a sinistra e a destra di 2, nullo in 2. Il suo segno non cambia attraversando lo zero, e per questo lo zero si dice doppio. Il prodotto è negativo per $x<-1$, dove il fattore $x+1$ è negativo; è nullo in $-1$ e in 2; è positivo negli altri punti. L'insieme soluzione è $(-\infty;-1]\cup\{2\}$: una semiretta e un punto isolato. Il punto 2 entra nella soluzione perché la richiesta comprende l'uguaglianza; con una richiesta stretta, $<0$, resterebbe fuori, e la soluzione sarebbe soltanto $(-\infty;-1)$.

Galeazzo osserva che una regola meccanica, «i segni si alternano da un tratto all'altro», sbaglierebbe proprio qui. I segni si alternano attraversando uno zero semplice e restano uguali attraversando uno zero doppio. Più in generale, conta la parità dell'esponente con cui il fattore compare.

## Che cosa resta {#bilancio}

Il segno di un prodotto si ricostruisce dal segno dei suoi fattori, tratto per tratto, con una tabella. Un trinomio di secondo grado ha il segno di $a$ fuori dalle radici e quello opposto fra le radici; il discriminante decide se le radici ci sono, e se sono distinte o coincidenti. La parabola rende visibile la risposta. Gli zeri doppi non cambiano il segno e possono entrare nella soluzione come punti isolati. Il dominio del problema, infine, taglia l'insieme soluzione con i vincoli geometrici e con la richiesta di numeri interi. A fine giornata la sega a filo lavora con un telaio regolato a 50 centimetri, e il turno della sera, per la prima volta, ha esattamente sette minatori.

## Domande di controllo {#controllo}

::: esercizio Una tabella dei segni [medio]
Risolvi $(x-2)(x+1)>0$ con la tabella dei segni.
>>> soluzione
Gli zeri ordinati sono $-1$ e 2. Il prodotto è positivo per $x<-1$, negativo fra $-1$ e 2, positivo per $x>2$. La richiesta stretta esclude gli zeri: l'insieme è $(-\infty;-1)\cup(2;+\infty)$.
:::

::: esercizio Un trinomio senza radici [medio]
Per quali $x$ vale $x^2-4x+7<0$? Rispondi con il discriminante e con il completamento del quadrato.
>>> soluzione
$\Delta=16-28=-12<0$ e $a=1>0$: il trinomio è sempre positivo, quindi la disequazione non ha soluzioni. Completando il quadrato, $x^2-4x+7=(x-2)^2+3\ge3$, positivo per ogni $x$.
:::

::: esercizio Lo zero doppio [medio]
Risolvi $(x-1)^2(x+2)\le0$, e poi $(x-1)^2(x+2)<0$.
>>> soluzione
Il fattore $(x-1)^2$ è positivo tranne in 1, dove si annulla; il segno del prodotto è quello di $x+2$, salvo lo zero in 1. Per $\le0$: $(-\infty;-2]\cup\{1\}$. Per $<0$ i due zeri sono esclusi: $(-\infty;-2)$.
:::
