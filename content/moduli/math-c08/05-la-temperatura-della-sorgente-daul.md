---
id: m05
titolo: La temperatura della sorgente Daul
sottotitolo: Laboratorio sul bordo di una sorgente calda, dove nove misure della temperatura alla distanza dal centro diventano una funzione decrescente definita a tratti; l'inversa trova il confine oltre il quale crescono i microrganismi fotosintetici, e una funzione a gradini traduce le temperature in fasce di colore
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: funzione, dominio e codominio; immagine; crescita e decrescenza; funzione inversa; funzioni definite a tratti; funzioni a gradini; composizione di funzioni
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Leggere un grafico», «Iniettività, suriettività e possibilità di invertire», «Funzioni definite a tratti» e «Dati assegnati e ricostruzione della legge»; le misure sono di fantasia, arrotondate al grado
---
## La sorgente {#sorgente}

La Scaturigo Daul è una pozza d'acqua calda larga 31 metri, al centro di una conca di depositi minerali. Con una pressione di {{pBar|2}} bar l'acqua bolle a circa 130 gradi, perché la temperatura di ebollizione cresce con la pressione, e al centro della pozza l'acqua arriva vicina a quel valore. Verso il bordo si raffredda, fino quasi alla temperatura dell'aria. Intorno al centro azzurro si dispongono anelli colorati: sono tappeti di microrganismi diversi, ciascuno adatto a un intervallo di temperatura. Gli organismi fotosintetici conosciuti sulla Terra si fermano intorno ai 73 gradi.

Ruggero Tassinari, il ricercatore dell'Excubitorium Tova di {{colonia}}, vuole sapere fin dove arriva il centro privo di organismi fotosintetici, e Benedetta Marangoni trasforma la domanda in un laboratorio per la classe.

## Le misure {#misure}

Avvicinarsi al centro è pericoloso. La classe tende un cavo fra due paletti piantati ai lati opposti della pozza, sopra un diametro, e fa scorrere lungo il cavo una sonda appesa a un filo, che si immerge di pochi centimetri. Tobia Ranuzzi legge la distanza dal centro sul cavo graduato, Ruggero la temperatura sul display.

| distanza $r$ (m) | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 15,5 |
|---|---|---|---|---|---|---|---|---|---|
| temperatura $T$ (°C) | 126 | 118 | 104 | 90 | 77 | 63 | 48 | 32 | 22 |

La temperatura dipende dalla distanza dal centro, e a ogni distanza corrisponde una sola temperatura: il problema descrive una funzione $T(r)$ con dominio $[0;15{,}5]$, il raggio della pozza. Le misure lungo l'altro semidiametro danno valori uguali entro un grado, e Ruggero ne deduce che la pozza è quasi simmetrica.

## Una funzione dai dati {#modello}

Nove misure non bastano a conoscere la temperatura in ogni punto. Benedetta propone l'ipotesi più semplice: fra due misure vicine la temperatura varia in modo lineare. Il modello unisce i nove punti con otto segmenti, e diventa una funzione definita a tratti. Nel tratto fra 8 e 10 metri, per esempio,
$$T(r)=77-7\,(r-8),\qquad 8\le r\le10,$$
perché la temperatura scende di 14 gradi in 2 metri, sette gradi al metro. Tobia controlla gli estremi del tratto: $T(8)=77$ e $T(10)=77-14=63$, come nella tabella.

Le differenze fra misure consecutive sono $-8$, $-14$, $-14$, $-13$, $-14$, $-15$, $-16$ e, nell'ultimo tratto di un metro e mezzo, $-10$. Tutte negative: la funzione è strettamente decrescente sul suo dominio. L'immagine va dal valore al bordo a quello al centro, $[22;126]$. Vicino al centro la temperatura cala più lentamente, e Ruggero lo attribuisce all'acqua calda che risale proprio sotto il centro e si allarga.

## Il confine dei fotosintetici {#confine}

La domanda di Ruggero è inversa: data la temperatura di 73 gradi, a quale distanza si trova? Poiché la funzione è strettamente decrescente, a ogni temperatura dell'immagine corrisponde una sola distanza, e la funzione inversa esiste. Il valore 73 sta fra 77 e 63, quindi nel tratto fra 8 e 10 metri; risolvendo $77-7\,(r-8)=73$ si ottiene $r-8=\tfrac47$, cioè
$$r\approx8{,}57\ \text{metri}.$$
Il centro privo di organismi fotosintetici è un disco di raggio poco superiore a otto metri e mezzo. Ruggero misura sul posto il primo anello colorato e lo trova a circa 8,6 metri dal centro.

Benedetta chiede quanto sia affidabile il risultato. Con un errore di un grado sulla temperatura, e una pendenza di sette gradi al metro, l'errore sulla distanza è circa un settimo di metro: il confine sta fra 8,4 e 8,7 metri. L'ipotesi lineare fra due misure aggiunge un'incertezza simile. Il valore trovato concorda con l'osservazione entro questi margini.

## Dalle temperature ai colori {#gradini}

Ruggero ha un quaderno in cui classifica i tappeti microbici in quattro fasce, secondo la temperatura dell'acqua: fascia A sopra 73 gradi, senza fotosintetici; fascia B fra 60 e 73; fascia C fra 45 e 60; fascia D sotto 45. La regola che associa a ogni temperatura la sua fascia è una funzione a gradini: costante su ogni intervallo, con salti nei punti 45, 60 e 73. Gli estremi vanno decisi con cura, e Ruggero stabilisce che ogni valore di confine appartiene alla fascia più calda.

Componendo le due funzioni si ottiene la fascia in funzione della distanza: prima la distanza diventa temperatura, poi la temperatura diventa fascia. La composizione è ancora una funzione a gradini, questa volta della distanza. I suoi salti si trovano invertendo $T$ nei tre valori di confine: oltre al salto a circa 8,57 metri, il valore 60 cade nel tratto fra 10 e 12 metri, dove la temperatura scende di 7,5 gradi al metro, e dà $r=10+3/7{,}5=10{,}4$ metri; il valore 45 cade fra 12 e 14 metri, dove scende di 8 gradi al metro, e dà $r=12+3/8\approx12{,}4$ metri. Gli anelli previsti hanno quindi larghezze di circa 1,8 e 2 metri, e la fascia più fredda occupa l'ultimo tratto fino al bordo.

## L'altro semidiametro {#simmetria}

Il cavo attraversa tutta la pozza, e la classe ripete le misure sull'altro semidiametro. Le temperature coincidono con le prime entro un grado. Benedetta propone di descrivere le misure con una sola funzione, usando come ingresso la posizione $x$ lungo il cavo, negativa da una parte del centro e positiva dall'altra, con dominio $[-15{,}5;15{,}5]$. Poiché la temperatura dipende soltanto dalla distanza dal centro, la nuova funzione si ottiene componendo $T$ con il valore assoluto:
$$S(x)=T(|x|).$$
La funzione $S$ è pari: $S(-x)=T(|-x|)=T(|x|)=S(x)$, e il suo grafico è simmetrico rispetto all'asse verticale, con il massimo al centro. Per $x\ge0$ coincide con $T$; per $x<0$ ripete la stessa curva ribaltata.

Tobia nota che la costruzione funziona con qualunque funzione definita sulle distanze, e produce sempre una funzione pari. Ruggero aggiunge che una pozza alimentata da una bocca laterale darebbe misure diverse sui due lati, e allora la funzione della posizione perderebbe la simmetria: il confronto fra i due semidiametri è un controllo dell'ipotesi che la sorgente risalga dal centro.

## Che cosa resta {#bilancio}

Una tabella di misure diventa una funzione soltanto con un'ipotesi sui valori intermedi, qui l'andamento lineare fra due misure, che produce una funzione a tratti. Il segno delle differenze dice se la funzione cresce o decresce, e una funzione strettamente decrescente si può invertire: la distanza alla quale l'acqua ha una certa temperatura si trova nel tratto giusto, risolvendo un'equazione di primo grado. Misure simmetriche sui due semidiametri danno una funzione pari della posizione, costruita con il valore assoluto. Una classificazione per fasce è una funzione a gradini, e la sua composizione con la temperatura dà le distanze degli anelli. Ruggero confronta le distanze previste con quelle degli anelli visibili, e annota le differenze per la prossima campagna di misure.

## Domande di controllo {#controllo}

::: esercizio Un valore intermedio [medio]
Con il modello a tratti, quale temperatura ha l'acqua a 5 metri dal centro?
>>> soluzione
Il tratto è quello fra 4 e 6 metri, con una discesa di 14 gradi in 2 metri: $T(5)=104-7=97$ gradi.
:::

::: esercizio Il punto a 100 gradi [medio]
A quale distanza dal centro l'acqua ha 100 gradi?
>>> soluzione
100 sta fra 104 e 90, nel tratto fra 4 e 6 metri: $104-7\,(r-4)=100$ dà $r=4+\tfrac47\approx4{,}57$ metri.
:::

::: esercizio La fascia di un punto [medio]
In quale fascia si trova un punto a 11 metri dal centro?
>>> soluzione
Nel tratto fra 10 e 12 metri la temperatura scende di 7,5 gradi al metro: $T(11)=63-7{,}5=55{,}5$ gradi, fra 45 e 60, quindi fascia C.
:::

::: esercizio Una funzione pari dai dati [medio]
Con la funzione $S(x)=T(|x|)$ e il modello a tratti, quanto vale la temperatura nel punto del cavo $x=-11$? E in $x=11$?
>>> soluzione
$S(-11)=T(11)$ e $S(11)=T(11)$. Nel tratto fra 10 e 12 metri, $T(11)=63-7{,}5=55{,}5$ gradi: i due punti, simmetrici rispetto al centro, hanno la stessa temperatura.
:::
