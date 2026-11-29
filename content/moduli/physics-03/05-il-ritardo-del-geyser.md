---
id: m05
titolo: Il ritardo del geyser
sottotitolo: Un laboratorio rapido al faro in rovina, con un cronometro, un geyser freddo e due moti uniformi molto diversi
tipo: laboratorio
livello: base
minuti: 30
luogo: sito:faro
concetti: moti uniformi del suono e della luce; moto rettilineo uniforme; velocità media; unità di velocità e conversioni; moto relativo sulla retta
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafo «Moto rettilineo uniforme»; le misure della velocità del suono eseguite nel 1822 per il Bureau des longitudes fra Villejuif e Montlhéry; i tempi sono di fantasia
c-cs: sqrt(1.34*8.314*T/0.04025)
c-tm: (6.8+7.1+6.9+7.3+7.0)/5
c-dd: cs*tm
c-cm: 1790/tm
c-tl: 1790/299792458
c-cw: cm-4
---
## La domanda {#domanda}

Il faro in rovina sorge su una collina che domina la valle dei geyser freddi. Ogni mezz'ora circa, uno dei geyser lancia in aria una colonna di gas e di cristalli di ghiaccio, con un boato sordo. Da lassù i ragazzi della scuola vedono la colonna salire e, qualche secondo dopo, sentono il boato. La domanda del laboratorio è semplice: quanto dista il geyser dal faro? E, viceversa, se la distanza è nota dalla carta, quanto veloce va il suono nell'aria del pianeta?

## Il principio {#principio}

La luce e il suono partono insieme dal geyser e viaggiano entrambi in linea retta e a velocità costante, cioè di moto uniforme. La luce arriva in un tempo trascurabile: su qualche chilometro impiega qualche milionesimo di secondo. Il suono arriva molto dopo. Il ritardo $\Delta t$ fra il lampo visivo e il boato è quindi il tempo che il suono impiega a percorrere la distanza $d$, e

$$ d = c_s\,\Delta t , $$

dove $c_s$ è la velocità del suono. Nell'aria fredda del pianeta, fatta per circa tre quarti di anidride carbonica e per il resto di azoto, la teoria dei gas prevede una velocità del suono di circa {{cs|0}} metri al secondo alla temperatura media di {{T|0}} kelvin. Sulla Terra, nell'aria a 20 gradi, il suono viaggia a circa 343 metri al secondo; nell'aria terrestre alla temperatura di {{pianeta}} viaggerebbe a circa 305. La differenza principale viene dalla composizione: le molecole di anidride carbonica sono più pesanti di quelle dell'aria terrestre, e il suono vi corre più piano.

## Materiale e procedura {#procedura}

Servono un cronometro per ogni ragazzo, un quaderno e la carta topografica della valle.

1. I ragazzi si dispongono sul terrazzo del faro, rivolti verso la valle, con il cronometro azzerato.
2. Ognuno avvia il cronometro quando vede la colonna del geyser staccarsi dal suolo, e lo ferma quando sente il boato.
3. I tempi di tutti si annotano; si ripete con cinque eruzioni successive.
4. Si cerca sulla carta la distanza fra il faro e la bocca del geyser.

Il metodo usa due volte i riflessi di chi misura, all'avvio e all'arresto. Il tempo di reazione, qualche decimo di secondo, compare in entrambi i gesti e in parte si compensa, perché il cronometro parte e si ferma con un ritardo simile. In parte resta: reagire a uno stimolo visivo inatteso e a uno sonoro atteso richiede tempi diversi.

## I risultati {#risultati}

Le medie della classe per le cinque eruzioni sono state 6,8; 7,1; 6,9; 7,3 e 7,0 secondi. La media generale vale circa {{tm|2}} s, con una dispersione di circa due decimi di secondo. Con la velocità prevista dalla teoria la distanza risulta di circa {{dd|0}} metri.

La carta topografica della colonia indica una distanza di 1790 metri fra il faro e la bocca del geyser. Ribaltando il calcolo, la velocità del suono misurata dalla classe vale $1790/{{tm|2}} \approx {{cm|0}}$ m/s, in buon accordo con la previsione. La luce, per percorrere la stessa distanza, impiega circa {{tl}} secondi, sei milionesimi di secondo: trascurarla è del tutto giustificato.

## Il vento {#vento}

Il giorno dell'esperimento soffiava una brezza di circa 4 m/s dalla valle verso il faro. Il suono si propaga nell'aria, e l'aria che si muove lo trasporta. Rispetto al suolo, la velocità del suono che viaggia nel verso del vento è la somma della velocità del suono nell'aria e della velocità del vento: è un moto relativo su una retta, come quello dei treni sul binario della miniera. Con la brezza a favore il suono arriva un po' prima, e la velocità misurata rispetto al suolo è un poco maggiore di quella nell'aria ferma, circa 4 m/s in più. Corretta per il vento, la misura della classe dà circa {{cw|0}} m/s per la velocità del suono nell'aria ferma.

Per eliminare l'effetto del vento si può ripetere la misura in verso opposto: un secondo gruppo, accanto al geyser, ascolta un segnale sonoro prodotto al faro. La media delle due velocità misurate, una con il vento a favore e una con il vento contrario, cancella in buona parte l'effetto del vento. Fu questo il metodo che i fisici francesi usarono nel 1822, sparando colpi di cannone alternati da due alture vicino a Parigi, Villejuif e Montlhéry, e cronometrando il ritardo dall'una all'altra.

## Una seconda misura: l'eco {#eco}

Dietro il faro, a nord, la collina finisce con una parete di roccia verticale. Un ragazzo propone di usarla per una seconda misura, che richiede un solo osservatore. Batte due assi di legno una contro l'altra e ascolta l'eco: il suono va fino alla parete, si riflette e torna indietro. Il ritardo dell'eco corrisponde al doppio della distanza fra l'osservatore e la parete, e $d = c_s\,\Delta t/2$.

Il ritardo, misurato più volte con il cronometro, vale circa 1,3 secondi, e la parete risulta a circa 165 metri. Con un intervallo così breve, però, i tempi di reazione pesano molto di più. La classe adotta allora un trucco antico: batte le assi a ritmo, cercando la cadenza in cui ogni nuovo colpo coincide con l'eco del colpo precedente. Quando la coincidenza è perfetta, l'intervallo fra due colpi è uguale al ritardo dell'eco, e cronometrare venti colpi riduce di venti volte l'effetto dei riflessi. La misura migliora, e la distanza della parete, confrontata con la carta, dà una seconda stima della velocità del suono, indipendente dalla prima.

Il confronto delle due stime è istruttivo. Con il geyser il suono attraversa la valle, più calda vicino alle bocche dei geyser; con l'eco percorre aria più fredda, lungo il pendio. Una differenza di qualche metro al secondo fra le due velocità è quindi attesa, ed è la traccia della temperatura diversa dell'aria lungo i due percorsi.

## I limiti {#limiti}

Il metodo funziona perché la distanza è grande. Con un ritardo di sette secondi, un errore di due decimi di secondo pesa circa il tre per cento. Con un geyser a cento metri il ritardo sarebbe di circa quattro decimi di secondo, paragonabile ai tempi di reazione, e la misura diventerebbe inaffidabile. Inoltre la velocità del suono dipende dalla temperatura dell'aria, che sulla valle cambia di decine di gradi fra il giorno e la notte e fra il suolo e le quote più alte: il suono che arriva dal geyser attraversa aria a temperature diverse, e la velocità misurata è una media lungo il percorso.

## Domande di controllo {#controllo}

::: esercizio Un geyser più lontano [base]
Un altro geyser produce un boato che arriva 11,5 s dopo la colonna. Quanto dista, con una velocità del suono di {{cs|0}} m/s?
>>> soluzione
$d = {{cs|0}} \times 11{,}5$ m, cioè circa 2,9 km.
:::

::: esercizio Vento contrario [medio]
Se la brezza di 4 m/s soffiasse dal faro verso il geyser, quale ritardo misurerebbe la classe per lo stesso geyser a 1790 m, con una velocità del suono nell'aria ferma di {{cw|0}} m/s?
>>> soluzione
Rispetto al suolo il suono viaggerebbe a circa ${{cw|0}} - 4$ m/s, e il ritardo varrebbe $1790/({{cw|0}} - 4)$, circa due decimi di secondo più del ritardo misurato con il vento a favore.
:::
