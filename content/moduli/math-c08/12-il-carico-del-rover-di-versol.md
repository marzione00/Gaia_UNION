---
id: m12
titolo: Il carico del rover di Versol
sottotitolo: Sei misure dell'energia consumata dal rover di una miniera in funzione del carico; la legge affine ricostruita da due punti e controllata sugli altri, gli scarti, il significato fisico dei due coefficienti, l'inversa per il carico massimo e il rischio di estendere la legge fuori dai dati
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera
concetti: ricostruzione della legge dai dati; funzione, dominio e codominio; funzione inversa; dilatazioni; funzioni elementari
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Dati assegnati e ricostruzione della legge», «Iniettività, suriettività e possibilità di invertire» e «Crescita, simmetrie e trasformazioni»; i dati sono di fantasia, arrotondati al decimo di kilowattora
---
## La miniera e il rover {#miniera}

Nella Miniera Versol nove persone estraggono minerale di rame e di ferro, e un rover lo porta a {{colonia}}, a 0,7 chilometri. Con una gravità di {{gRel|2}} volte quella terrestre, il carico pesa di più che sulla Terra a parità di massa, e il rover consuma di più. Ginevra Salimbeni vuole una legge che dia l'energia di un viaggio in funzione del carico, per programmare le ricariche delle batterie.

## I dati {#dati}

Per una settimana il rover ha registrato l'energia consumata in ogni viaggio verso la colonia. Ginevra ha raggruppato i viaggi per carico e ha calcolato le medie:

| carico $m$ (t) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| energia $E$ (kWh) | 3,1 | 4,0 | 4,8 | 5,7 | 6,5 | 7,4 |

Il carico massimo del rover è di 10 tonnellate, e il dominio della funzione è l'intervallo $[0;10]$. Ogni carico dà un solo valore medio di energia, e la tabella descrive una funzione su sei punti.

## Una legge affine {#legge}

Tobia Ranuzzi calcola le differenze fra valori consecutivi: 0,9, 0,8, 0,9, 0,8 e 0,9 kilowattora ogni due tonnellate. Le differenze sono quasi costanti, e Benedetta Marangoni propone l'ipotesi più semplice compatibile con questo andamento: una funzione affine, $E(m)=q+km$.

Due punti con ascisse diverse determinano una sola funzione affine. Con il primo e l'ultimo punto, $(0;3{,}1)$ e $(10;7{,}4)$, si ottiene $q=3{,}1$ e poi $10k=4{,}3$, cioè $k=0{,}43$:
$$E(m)=3{,}1+0{,}43\,m.$$

## Il controllo sugli altri punti {#scarti}

La legge è stata costruita con due punti, e gli altri quattro servono a controllarla. Per $m=2$ prevede 3,96 kWh contro 4,0 misurati; per $m=4$ prevede 4,82 contro 4,8; per $m=6$ 5,68 contro 5,7; per $m=8$ 6,54 contro 6,5. Gli scarti, fra $-0{,}04$ e $+0{,}04$, sono minori della precisione dei dati, arrotondati al decimo, e cambiano di segno. L'ipotesi affine regge.

Benedetta mette però in guardia la classe. Sei punti lasciano aperta la questione della legge, perché molte altre funzioni passano per gli stessi punti, o abbastanza vicino. Per esempio, la funzione
$$G(m)=3{,}1+0{,}43\,m+0{,}001\,m(m-2)(m-4)(m-6)(m-8)(m-10)$$
coincide con $E$ in tutti e sei i carichi della tabella, perché il termine aggiunto si annulla in ciascuno di essi. Fra un punto e l'altro le due funzioni differiscono pochissimo: in $m=5$ il termine aggiunto vale circa $-0{,}23$. Fuori dalla tabella la differenza esplode: in $m=12$ il termine aggiunto vale circa 46. La scelta della legge affine è un'ipotesi, sostenuta dalla fisica del problema e dagli scarti piccoli, e va dichiarata.

## Il significato dei coefficienti {#significato}

Ruggero Tassinari, di passaggio alla miniera, chiede che cosa significhino i due numeri. Ginevra risponde che l'energia di un viaggio serve soprattutto a vincere la resistenza al rotolamento delle ruote, che è proporzionale al peso, cioè alla massa totale del rover carico. Il termine noto, 3,1 kWh, è l'energia per muovere il rover vuoto; il coefficiente 0,43 è l'energia in più per ogni tonnellata di carico.

Se l'energia è proporzionale alla massa totale, allora $E=k\,(M+m)$, dove $M$ è la massa del rover vuoto, e il rapporto fra i due coefficienti dà proprio $M$: $3{,}1/0{,}43\approx7{,}2$ tonnellate. Ginevra controlla sul libretto del rover, che dichiara 7 tonnellate, e la differenza le sembra ragionevole: il libretto non conta gli attrezzi e il conducente.

Tobia pensa a un confronto con la Terra. Il peso è proporzionale alla gravità, e sulla Terra lo stesso rover consumerebbe circa {{gRel|2}} volte di meno per ogni viaggio: la legge terrestre sarebbe $E(m)/{{gRel|2}}$, una dilatazione verticale della legge del pianeta, con entrambi i coefficienti divisi per lo stesso numero.

## Il carico massimo per una ricarica {#inversa}

La batteria del rover garantisce 6 kWh per viaggio, con un margine di sicurezza. Ginevra chiede il carico massimo compatibile. La funzione è strettamente crescente, e quindi invertibile:
$$m(E)=\frac{E-3{,}1}{0{,}43}.$$
Con $E=6$ si ottiene $m\approx6{,}7$ tonnellate. Il dominio dell'inversa è l'immagine della funzione di partenza, $[3{,}1;7{,}4]$: un'energia minore di 3,1 kWh non basta neppure a muovere il rover vuoto, e l'inversa darebbe un carico negativo.

## Il viaggio di ritorno {#ritorno}

Ginevra ricorda che la legge riguarda soltanto l'andata, dalla miniera alla colonia, con il carico. Il ritorno avviene a vuoto, e il rover consuma ogni volta circa 2,2 kWh. L'energia di un viaggio completo, andata e ritorno, è quindi
$$R(m)=E(m)+2{,}2=5{,}3+0{,}43\,m,$$
la stessa retta traslata in alto di 2,2. La pendenza resta 0,43, perché il carico viaggia soltanto all'andata: ogni tonnellata in più costa la stessa energia di prima. Con la batteria da 6 kWh per viaggio completo, il carico massimo scende a $(6-5{,}3)/0{,}43\approx1{,}6$ tonnellate, e Ginevra decide di ricaricare il rover a ogni arrivo alla colonia, così che la batteria debba coprire una sola tratta per volta.

## L'energia per tonnellata {#per-tonnellata}

Ginevra vuole sapere se convenga viaggiare con carichi pieni. Divide l'energia per il carico trasportato e ottiene l'energia per tonnellata:
$$e(m)=\frac{E(m)}m=\frac{3{,}1}m+0{,}43,\qquad 0<m\le10.$$
Il grafico è un ramo del reciproco, dilatato di un fattore 3,1 e traslato in alto di 0,43, e la funzione è decrescente: più carico porta il rover, meno energia spende per ogni tonnellata. Con 2 tonnellate servono circa 1,98 kWh per tonnellata, con 10 soltanto 0,74. Lo zero va escluso dal dominio, perché un viaggio a vuoto trasporta niente e la divisione perde senso. La conclusione pratica è semplice: conviene aspettare di avere un carico pieno prima di partire, salvo quando il minerale serve con urgenza.

## Fuori dalla tabella {#estrapolazione}

Un caposquadra della miniera propone di caricare 12 tonnellate in un viaggio eccezionale, e chiede quanta energia servirebbe. La legge affine darebbe $3{,}1+5{,}16\approx8{,}3$ kWh. Benedetta fa notare che 12 tonnellate stanno fuori dal dominio, perché il rover è omologato per 10: nessuna misura copre quel carico, e con un sovraccarico la resistenza delle ruote e lo sforzo dei motori potrebbero crescere più che in proporzione. La formula si può calcolare, e il risultato manca di qualunque garanzia. Ginevra respinge la proposta.

## Che cosa dicono i dati {#bilancio}

Differenze quasi costanti suggeriscono una legge affine, e due punti con ascisse diverse la determinano; gli altri punti la controllano, attraverso scarti piccoli e di segno alterno. Una tabella finita ammette infinite leggi, e la scelta di una di esse è un'ipotesi da dichiarare, sostenuta dalla fisica del problema. I coefficienti hanno un significato: la parte fissa e la parte proporzionale al carico, il cui rapporto dà la massa del rover. L'energia per tonnellata è un reciproco traslato e decrescente, e premia i carichi pieni. L'inversa risponde alla domanda sul carico massimo, sul dominio dato dall'immagine. Il viaggio di ritorno a vuoto trasla la retta in alto e ne lascia invariata la pendenza. Fuori dai dati la formula resta calcolabile e perde la sua garanzia.

## Domande di controllo {#controllo}

::: esercizio Un viaggio con 5 tonnellate [medio]
Quanta energia prevede la legge per un viaggio con 5 tonnellate di carico?
>>> soluzione
$E(5)=3{,}1+0{,}43\cdot5=5{,}25$ kWh.
:::

::: esercizio Un'altra coppia di punti [medio]
Ricostruisci la legge affine con i punti $(2;4{,}0)$ e $(8;6{,}5)$ e confrontala con quella del modulo.
>>> soluzione
$k=(6{,}5-4{,}0)/6\approx0{,}417$ e $q=4{,}0-2k\approx3{,}17$: $E\approx3{,}17+0{,}417\,m$. Le due leggi differiscono di pochi centesimi nel dominio, e la scelta dei punti conta poco perché gli scarti sono piccoli.
:::

::: esercizio Il termine aggiunto [medio]
Verifica che il termine $0{,}001\,m(m-2)(m-4)(m-6)(m-8)(m-10)$ vale circa $-0{,}23$ in $m=5$.
>>> soluzione
$5\cdot3\cdot1\cdot(-1)\cdot(-3)\cdot(-5)=-225$, e $0{,}001\cdot(-225)=-0{,}225$.
:::
