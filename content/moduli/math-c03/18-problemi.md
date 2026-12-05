---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dal trasporto dei fattori alle potenze con esponente frazionario, dalle equazioni irrazionali ai radicali doppi, con l'orizzonte da un pinnacolo, il volume di un masso in bilico e le leggi di scala di archi e alberi
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: radice quadrata e radice n-esima; dominio di un radicale; stima e confronto di radicali; estrazione e trasporto di fattori; radicali simili; potenze con esponente razionale; razionalizzazione; radicali doppi; equazioni irrazionali e soluzioni estranee; teorema di Pitagora e distanze; leggi di scala; metodo di Erone; approssimazione e cifre significative
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-dc: sqrt(2*R*1000*18)/1000
---
## I dati {#dati}

Alcuni problemi usano dati della zona di {{colonia}}. Il pianeta ha raggio {{R|0}} km, gravità {{g|2}} m/s² e velocità di fuga {{vesc|1}} km/s. I Camini di Ulos sono tredici pinnacoli alti fino a 18 m. Il Masso di Silnor, in bilico su un piedistallo, ha una massa di circa 644 t. Il Cratere Osbe è largo 82 m e fu scavato da un corpo di circa 4,1 m. Secondo i geologi della colonia, un arco di roccia può essere circa 1,08 volte più grande di uno terrestre della stessa roccia e della stessa forma prima di cedere. I problemi restanti si risolvono con i soli dati del testo.

## Come verificare un risultato {#verifica}

Con i radicali ogni risultato porta con sé almeno un controllo. Una radice si verifica elevando il risultato alla potenza dell'indice; una semplificazione con le lettere si verifica guardando il segno, perché una radice principale è positiva o nulla; una soluzione di un'equazione irrazionale si verifica sostituendola nell'equazione di partenza. Un valore numerico calcolato con la forma esatta e con quella trasformata deve coincidere, e una formula con esponenti frazionari deve dare le unità giuste.

## Livello base {#base}

::: esercizio Estrarre e sommare [base]
Semplifica $\sqrt{72}$ e $\sqrt[3]{54}$, poi calcola $\sqrt{50}+\sqrt{32}-\sqrt{18}$.
>>> soluzione
Vale $\sqrt{72}=\sqrt{36\cdot2}=6\sqrt2$ e $\sqrt[3]{54}=\sqrt[3]{27\cdot2}=3\sqrt[3]2$. Nella somma, $\sqrt{50}=5\sqrt2$, $\sqrt{32}=4\sqrt2$, $\sqrt{18}=3\sqrt2$: i radicali sono simili e il risultato è $6\sqrt2$. Controllo numerico: $7{,}07+5{,}66-4{,}24\approx8{,}49$, e $6\sqrt2\approx8{,}49$.
:::

::: esercizio Tre domini [base]
Trova il dominio di $\sqrt{2x-6}$, di $\sqrt[4]{5-x}$ e di $\sqrt[3]{x+1}$.
>>> soluzione
Il primo richiede $2x-6\ge0$, cioè $x\ge3$. Il secondo ha indice pari e richiede $5-x\ge0$, cioè $x\le5$. Il terzo ha indice dispari ed esiste per ogni $x$ reale. Chi impone $x+1\ge0$ anche nel terzo caso tratta l'indice dispari come se fosse pari.
:::

::: esercizio Due razionalizzazioni [base]
Razionalizza $\dfrac{6}{\sqrt3}$ e $\dfrac{4}{\sqrt5-1}$.
>>> soluzione
Nel primo caso si moltiplica per $\sqrt3$: $6\sqrt3/3=2\sqrt3$. Nel secondo si moltiplica per il coniugato $\sqrt5+1$: il denominatore diventa $5-1=4$, e il risultato è $\sqrt5+1$. Controllo numerico: $4/1{,}236\approx3{,}236$ e $\sqrt5+1\approx3{,}236$.
:::

::: esercizio Esponenti frazionari [base]
Calcola $27^{2/3}$, $16^{-3/4}$ e $(\sqrt[3]5)^6$.
>>> soluzione
$27^{2/3}=(\sqrt[3]{27})^2=3^2=9$. $16^{-3/4}=1/(\sqrt[4]{16})^3=1/2^3=1/8$. $(\sqrt[3]5)^6=5^{6/3}=5^2=25$. Conviene sempre estrarre prima la radice e poi elevare, per lavorare con numeri piccoli.
:::

::: esercizio Lati e spigoli [base]
Un modulo abitativo a pianta quadrata deve avere un pavimento di 60 m², e un serbatoio cubico deve contenere 5 m³. Trova il lato e lo spigolo, in forma esatta e approssimata.
>>> soluzione
Il lato è $\sqrt{60}=2\sqrt{15}\approx7{,}75$ m, lo spigolo $\sqrt[3]5\approx1{,}71$ m. Controllo: $7{,}75^2\approx60{,}1$ e $1{,}71^3\approx5{,}00$. Due cifre decimali bastano per un progetto con incertezze di centimetri.
:::

## Livello medio {#medio}

::: esercizio Una soluzione di troppo [medio]
Risolvi $\sqrt{x+7}=x+1$.
>>> soluzione
Si impone $x+1\ge0$, cioè $x\ge-1$. Elevando al quadrato: $x+7=x^2+2x+1$, cioè $x^2+x-6=0$, con soluzioni $2$ e $-3$. La seconda viola la condizione ed è estranea: per $x=-3$ il primo membro vale 2 e il secondo $-2$. L'unica soluzione è $x=2$, e la verifica dà $\sqrt9=3=2+1$.
:::

::: esercizio Ordinare senza calcolatrice [medio]
Disponi in ordine crescente $\sqrt[3]5$, $\sqrt3$ e $\sqrt[6]{30}$.
>>> soluzione
Si portano allo stesso indice 6 con la proprietà invariantiva: $\sqrt[3]5=\sqrt[6]{25}$, $\sqrt3=\sqrt[6]{27}$. Con lo stesso indice si confrontano i radicandi: $25<27<30$, quindi $\sqrt[3]5<\sqrt3<\sqrt[6]{30}$.
:::

::: esercizio Un radicale doppio [medio]
Semplifica $\sqrt{11-6\sqrt2}$, cercando un quadrato della forma $(a-b\sqrt2)^2$.
>>> soluzione
Si cerca $a^2+2b^2=11$ e $2ab=6$: con $a=3$ e $b=1$ funziona, perché $(3-\sqrt2)^2=9-6\sqrt2+2=11-6\sqrt2$. Poiché $3-\sqrt2$ è positivo, la radice principale vale $3-\sqrt2\approx1{,}586$. La forma $\sqrt2-3$ ha lo stesso quadrato ed è negativa, quindi va scartata.
:::

::: esercizio Due passi di Erone [medio]
Approssima $\sqrt{20}$ con due passaggi del metodo di Erone, partendo da 4. Quante cifre decimali sono corrette?
>>> soluzione
Primo passo: la media fra 4 e $20/4=5$ è 4,5. Secondo passo: la media fra 4,5 e $20/4{,}5\approx4{,}4444$ è circa 4,4722. Il valore di $\sqrt{20}$ è 4,47214: le prime tre cifre decimali sono già corrette, e l'errore è di circa nove centomillesimi.
:::

::: esercizio Un cratere doppio [medio]
Il Cratere Osbe è largo circa venti volte il corpo che lo ha scavato. Un cratere largo il doppio, 164 m, quale corpo richiederebbe? Di quante volte sarebbe più pesante, a parità di materiale? E per un corpo di massa 27 volte maggiore, quanto sarebbe largo il cratere?
>>> soluzione
Con lo stesso rapporto, il corpo misurerebbe circa 8,2 m, il doppio. La massa cresce con il cubo del diametro: $2^3=8$ volte. Per una massa 27 volte maggiore il diametro cresce di $27^{1/3}=3$, e il cratere sarebbe largo circa $3\cdot82=246$ m, se la proporzione con il diametro restasse la stessa.
:::

## Livello avanzato {#avanzato}

::: esercizio L'orizzonte da un pinnacolo [avanzato]
Stima la distanza dell'orizzonte dalla cima del più alto dei Camini di Ulos, trascurando la statura dell'osservatore. Se l'altezza fosse nota con un'incertezza di 1 m, quale incertezza avrebbe la distanza?
>>> soluzione
Con $d\approx\sqrt{2Rh}$ e $h=18$ m si ottiene $d\approx{{dc|1}}$ km. L'incertezza relativa sull'altezza è circa $1/18\approx5{,}6\%$, e sulla distanza si dimezza, circa il 2,8%: qualche centinaio di metri. Il termine $h^2$ trascurato vale, rispetto a $2Rh$, circa un milionesimo e mezzo.
:::

::: esercizio Il volume del masso [avanzato]
Supponi che il Masso di Silnor sia di granito, con densità $2700\ \text{kg/m}^3$. Calcola il suo volume, lo spigolo di un cubo con lo stesso volume e il diametro di una sfera con lo stesso volume.
>>> soluzione
Il volume è $644\,000/2700\approx238{,}5\ \text{m}^3$. Lo spigolo del cubo è $\sqrt[3]{238{,}5}\approx6{,}20$ m. Per la sfera, $V=\pi d^3/6$ dà $d=\sqrt[3]{6V/\pi}\approx\sqrt[3]{455{,}5}\approx7{,}69$ m. Controllo: $6{,}2^3\approx238$. La forma reale del masso è irregolare, e i due valori ne danno l'ordine di grandezza.
:::

::: esercizio Archi e alberi [avanzato]
La grandezza massima di un arco di roccia, a forma costante, è proporzionale a $g^{-1}$; l'altezza massima di un tronco, a diametro fissato, è proporzionale a $g^{-1/3}$. Con una gravità pari a 0,93 volte quella terrestre, calcola i due fattori e spiega perché sono così diversi.
>>> soluzione
Per l'arco il fattore è $1/0{,}93\approx1{,}075$, circa 1,08 come stimano i geologi; per il tronco è $(1/0{,}93)^{1/3}\approx1{,}025$. Con esponente $-1$ una variazione del 7% della gravità passa quasi intera al risultato; con esponente $-1/3$ ne passa circa un terzo. L'esponente misura quanto la grandezza è sensibile alla causa.
:::

::: esercizio Cinque cifre [avanzato]
Calcola $\sqrt{10001}-100$ arrotondando ogni passaggio a cinque cifre significative, prima direttamente e poi con la forma razionalizzata. Confronta con il valore esatto, circa 0,0049999.
>>> soluzione
Con cinque cifre $\sqrt{10001}\approx100{,}00$, e la differenza diretta dà 0: tutte le cifre si sono cancellate. La forma razionalizzata $1/(\sqrt{10001}+100)\approx1/200{,}00=0{,}0050000$ è corretta fino alla quinta cifra. La stessa espressione, in due forme equivalenti, dà un risultato nullo e uno quasi esatto.
:::

::: esercizio Un numero e il suo reciproco [avanzato]
Dimostra che per ogni $a>0$ vale $a+\dfrac1a\ge2$, e indica quando vale l'uguaglianza. Che cosa dice il risultato sul perimetro di un rettangolo di area 1?
>>> soluzione
Per la disuguaglianza fra le medie, $\frac12\left(a+\frac1a\right)\ge\sqrt{a\cdot\frac1a}=1$, quindi la somma è almeno 2. In alternativa, $a+1/a-2=(\sqrt a-1/\sqrt a)^2\ge0$. L'uguaglianza vale soltanto per $a=1$. Un rettangolo di area 1 e lati $a$ e $1/a$ ha perimetro $2(a+1/a)\ge4$, e il minimo si raggiunge con il quadrato di lato 1.
:::
