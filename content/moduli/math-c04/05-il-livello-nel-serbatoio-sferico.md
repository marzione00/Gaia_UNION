---
id: m05
titolo: Il livello nel serbatoio sferico
sottotitolo: Laboratorio nella Miniera Duar, dove un serbatoio sferico da riusare richiede di passare dal volume al livello del liquido, risolvendo un'equazione di terzo grado con il metodo di bisezione e controllando il risultato con la simmetria della sfera
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:miniera-abbandonata
concetti: equazioni di grado superiore e sostituzione; insieme soluzione; dal testo all'equazione; formula risolutiva e discriminante
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Grado superiore: ridurre la struttura» e «Costruire l'equazione dal testo»; Archimede, Sulla sfera e il cilindro, libro II, per il volume del segmento sferico
c-vt: 4/3*3.14159265*8
---
## Serbatoi da riusare {#serbatoi}

La Miniera Duar è stata abbandonata quattordici anni fa, quando il filone di minerale ricco di zolfo si è esaurito. Portare il minerale in orbita richiedeva di raggiungere la velocità di fuga del pianeta, 14,4 chilometri al secondo, e il costo superava ormai il valore del carico. Sono rimasti i container, le macchine ferme e una fila di serbatoi sferici d'acciaio, dello stesso tipo che si vede sui gradoni di {{colonia}}.

Il consiglio vuole riusare i serbatoi come riserve d'acqua per le serre. Clelia Tornabuoni, l'ingegnera della miniera di zolfo ancora attiva, porta Livia Righini a ispezionarli. Ogni serbatoio è una sfera con un raggio interno di 2 metri e un volume di circa {{vt|1}} metri cubi. Un sensore sul fondo misura il livello dell'acqua, cioè l'altezza $h$ della superficie sopra il punto più basso; ai coltivatori serve invece il volume. Il laboratorio consiste nel costruire la tabella che converte l'uno nell'altro, e nel segnare sul tubo di livello le tacche corrispondenti a 5, 10, 20 e 30 metri cubi.

## Dal livello al volume {#volume}

L'acqua in una sfera occupa un segmento sferico. Archimede ne calcolò il volume nel trattato Sulla sfera e il cilindro; con un raggio $r$ e un'altezza $h$ la formula è
$$V=\frac{\pi h^2(3r-h)}3.$$
Con $r=2$ m Livia compila la prima colonna. Per $h=1$ m si ottiene $V=5\pi/3\approx5{,}24$ m³; per $h=2$ m, metà della sfera, $16\pi/3\approx16{,}76$ m³; per $h=3$ m, $9\pi\approx28{,}27$ m³; per $h=4$ m il serbatoio è pieno. Il calcolo in questa direzione è diretto: si sostituisce e si ottiene un numero.

La tabella mostra già una cosa importante: i volumi crescono in modo diseguale. Il primo metro di livello contiene poco più di cinque metri cubi, il secondo più di undici, perché la sfera si allarga verso il centro. Una scala del livello con tacche equidistanti darebbe indicazioni sbagliate sul volume, e per questo servono le tacche calcolate.

## Dal volume al livello {#cubica}

Per segnare la tacca dei 10 metri cubi bisogna fare il cammino inverso: trovare $h$ tale che $V=10$. Moltiplicando per 3 e dividendo per $\pi$, l'equazione diventa
$$h^3-6h^2+\frac{30}\pi=0,$$
un'equazione di terzo grado. Il termine noto, $30/\pi\approx9{,}549$, è irrazionale, e la ricerca di radici razionali con la regola di Ruffini è senza speranza. Esiste una formula risolutiva per le equazioni di terzo grado, pubblicata nel Cinquecento, ma quando le tre radici sono reali, come in questo caso, la formula passa attraverso radici quadrate di numeri negativi, e il calcolo diventa più lungo della risposta.

Prima di calcolare, Livia guarda l'insieme soluzione. Un'equazione di terzo grado ha al massimo tre radici reali, e qui ne ha tre: una negativa, circa $-1{,}16$, una fra 0 e 2 e una maggiore di 4, circa $5{,}71$. Soltanto quella fra 0 e 4 ha senso per il serbatoio. Le altre due risolvono l'equazione e restano fuori dal problema, perché corrispondono a sfere immaginarie prolungate oltre la parete, dove la formula di Archimede continua a dare numeri.

## Il metodo di bisezione {#bisezione}

Clelia propone un metodo che non richiede formule. Si indica con $f(h)=h^3-6h^2+9{,}549$ il primo membro. In $h=0$ vale $9{,}549$, positivo; in $h=2$ vale $8-24+9{,}549=-6{,}451$, negativo. Il polinomio è una funzione continua, e passando da un valore positivo a uno negativo deve annullarsi almeno una volta fra 0 e 2. Si calcola il valore nel punto medio, $h=1$: $f(1)=4{,}549$, positivo. La radice sta dunque fra 1 e 2, dove il segno cambia. Il nuovo punto medio è 1,5, con $f(1{,}5)\approx-0{,}576$, negativo: la radice sta fra 1 e 1,5. E così via.

Livia annota i passi in una tabella:

| passo | intervallo | punto medio | segno di $f$ |
|---|---|---|---|
| 1 | [0; 2] | 1 | + |
| 2 | [1; 2] | 1,5 | − |
| 3 | [1; 1,5] | 1,25 | + |
| 4 | [1,25; 1,5] | 1,375 | + |
| 5 | [1,375; 1,5] | 1,4375 | + |
| 6 | [1,4375; 1,5] | 1,46875 | − |
| 7 | [1,4375; 1,46875] | 1,453 | − |
| 8 | [1,4375; 1,453] | 1,445 | + |

Dopo otto passi la radice è chiusa fra 1,445 e 1,453 metri, in un intervallo largo meno di un centimetro, intorno a 1,449 metri. A ogni passo l'intervallo si dimezza: partendo da una larghezza di 2 metri, dopo $n$ passi resta $2/2^n$. Per arrivare al millimetro servono 11 passi, perché $2/2^{11}\approx0{,}98$ mm. Il metodo è lento, ma non sbaglia mai direzione, e funziona per qualunque equazione con una funzione continua che cambia segno.

## Perché la bisezione {#perche}

Livia chiede perché non usare un metodo più veloce. Clelia le mostra il metodo di Newton, che a ogni passo segue la tangente al grafico e raddoppia all'incirca le cifre corrette, contro il guadagno di un terzo di cifra della bisezione. Il metodo di Newton, però, può fallire: se la stima iniziale cade dove il grafico è quasi orizzontale, la tangente porta lontano, magari verso una delle radici da scartare. La bisezione è più lenta e sempre affidabile, perché tiene la radice chiusa in un intervallo che si restringe. Nei programmi della colonia i due metodi lavorano insieme: la bisezione restringe l'intervallo, il metodo di Newton rifinisce il risultato.

## Un controllo di simmetria {#simmetria}

Per le altre tacche Livia ripete il procedimento: circa 0,97 metri per 5 metri cubi, circa 2,26 metri per 20 e circa 3,20 metri per 30. Clelia le suggerisce un controllo che usa la forma della sfera. Una sfera è simmetrica rispetto al piano che passa per il centro: lo spazio vuoto sopra l'acqua, capovolto, è un segmento sferico come quello pieno. Quindi il livello per un volume $V$ e quello per il volume complementare $33{,}51-V$ devono sommare a 4 metri, il diametro. La tacca dei 16,76 metri cubi, metà del serbatoio, deve cadere esattamente a 2 metri, e la verifica nell'equazione lo conferma: $8-24+16=0$. Un controllo indipendente dal metodo di calcolo scopre errori che il metodo stesso non vedrebbe.

## Che cosa resta {#bilancio}

Il passaggio dal livello al volume è un calcolo diretto; il passaggio inverso è un'equazione di terzo grado. Prima di risolverla conviene contare e localizzare le radici, e scegliere quella che ha senso nel problema. Il metodo di bisezione trova la radice con la precisione voluta usando soltanto il cambio di segno, e il numero di passi necessari si calcola in anticipo. Una proprietà geometrica, la simmetria della sfera, offre infine un controllo che non dipende dal metodo. Le tacche, incise sul tubo di livello, finiscono in un serbatoio che dopo quattordici anni torna a servire.

## Domande di controllo {#controllo}

::: esercizio Il numero di passi [medio]
Partendo da un intervallo largo 4 metri, quanti passi di bisezione servono per chiudere la radice in un intervallo largo meno di un centimetro?
>>> soluzione
Dopo $n$ passi la larghezza è $4/2^n$ metri. Serve $4/2^n<0{,}01$, cioè $2^n>400$; poiché $2^8=256$ e $2^9=512$, bastano 9 passi.
:::

::: esercizio Le radici da scartare [medio]
L'equazione del livello per 10 metri cubi ha anche le radici $-1{,}16$ e $5{,}71$. Perché soddisfano l'equazione e vanno scartate?
>>> soluzione
Sono numeri che annullano il polinomio, quindi appartengono all'insieme soluzione dell'equazione. Il problema però chiede un livello fra 0 e 4 metri, l'altezza interna del serbatoio: una profondità negativa o maggiore del diametro non corrisponde a nessuna situazione reale. Il dominio del problema è più stretto di quello dell'equazione.
:::

::: esercizio La simmetria [medio]
Se il livello per 5 metri cubi è circa 0,97 m, quale livello corrisponde a $33{,}51-5=28{,}51$ metri cubi? Spiega il ragionamento.
>>> soluzione
Per la simmetria della sfera i due livelli sommano al diametro, 4 m: il livello cercato è circa $4-0{,}97=3{,}03$ m. Lo spazio vuoto sopra 28,51 metri cubi d'acqua ha la stessa forma e lo stesso volume di 5 metri cubi d'acqua sul fondo, capovolti.
:::
