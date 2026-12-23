---
id: m09
titolo: La soglia d'errore, ricavata
sottotitolo: Dal vantaggio selettivo alla lunghezza massima, passo per passo
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: soglia d'errore; precisione di copiatura; crescita geometrica; ribozima polimerasi
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); M. Eigen, P. Schuster, The Hypercycle, 1979; Libro della galassia, capitolo «Il mondo a RNA», sezione Ribozimi che copiano l'RNA
c-gr: g/9.81
---

Il giacimento di cristalli di solfato sulla piana poligonale è il luogo dove Lena Vogt svolge la dimostrazione, perché quei cristalli crescono per cicli di gelo e disgelo e le classi li hanno visti formarsi.

La derivazione occupa mezza pagina e le sue conseguenze sono il nocciolo dell'intero capitolo.

## Il punto di partenza {#partenza}

Si consideri una popolazione con due tipi di molecole: la sequenza funzionale e tutte le varianti difettose.

La sequenza funzionale ha un vantaggio $s$ nella moltiplicazione: a ogni ciclo produce $s$ volte più copie di una variante.

Non tutte le sue copie sono però funzionali. Se la precisione per nucleotide vale $q$ e la lunghezza è $L$, la frazione di copie esatte vale

$$Q = q^L .$$

Le altre copie finiscono fra le varianti.

## Il bilancio {#bilancio}

Il numero di molecole funzionali, in rapporto a quello delle varianti, cambia di ciclo in ciclo secondo

$$N_{n+1} = s \, Q \, N_n ,$$

perché ciascuna produce $s$ copie e soltanto la frazione $Q$ di esse è ancora funzionale.

La sequenza si mantiene nella popolazione quando quel fattore supera uno:

$$s \, Q > 1 \quad \Longleftrightarrow \quad s \, q^L > 1$$

## Il passaggio ai logaritmi {#logaritmi}

Prendendo il logaritmo di entrambi i membri:

$$\ln s + L \ln q > 0$$

Poiché $q$ è minore di uno, il suo logaritmo è negativo, quindi dividendo per esso la disuguaglianza si inverte:

$$L < \frac{\ln s}{-\ln q}$$

Per precisione vicina a uno conviene approssimare il denominatore:

$$-\ln q = -\ln(1 - (1-q)) \simeq 1 - q$$

::: legge Soglia d'errore di Eigen
$$L < \frac{\ln s}{1 - q}$$
La lunghezza massima conservabile cresce come il logaritmo del vantaggio selettivo e come l'inverso del tasso di errore.
:::

## Che cosa la formula dice {#dice}

Le due dipendenze hanno pesi molto diversi, e questo è il punto che la dimostrazione serve a stabilire.

| Variazione | Effetto sulla lunghezza massima |
|---|---|
| raddoppiare il vantaggio selettivo, da 10 a 20 | aggiunge il 30 % della lunghezza |
| decuplicare il vantaggio | raddoppia la lunghezza, da s = 10 a s = 100 |
| dimezzare il tasso di errore | raddoppia la lunghezza |
| ridurre il tasso di errore di dieci volte | decuplica la lunghezza |

Le ultime due righe sono proporzionali, le prime due logaritmiche, quindi migliorare la precisione conviene molto più che aumentare il vantaggio.

| q | Tasso di errore | L massima con s = 10 |
|---|---|---|
| 0,90 | 0,10 | 23 |
| 0,95 | 0,05 | 46 |
| 0,99 | 0,01 | 230 |
| 0,995 | 0,005 | 461 |
| 0,999 | 0,001 | 2 303 |
| 0,9999 | 0,0001 | 23 026 |

L'ultima riga corrisponde alla precisione di una DNA polimerasi senza correzione delle bozze, e la lunghezza di ventitremila nucleotidi è dell'ordine di un genoma virale.

Con la correzione delle bozze e la riparazione la precisione cellulare arriva a $10^{-9}$ o $10^{-10}$ per nucleotide, e la lunghezza conservabile a miliardi.

## Il paradosso {#paradosso}

La formula pone un problema circolare, che Eigen stesso individuò.

Per conservare un genoma lungo serve precisione alta; per avere precisione alta servono enzimi di correzione; per codificare quegli enzimi serve un genoma lungo.

| Requisito | Richiede |
|---|---|
| genoma lungo | precisione alta |
| precisione alta | enzimi complessi |
| enzimi complessi | genoma lungo |

Il ciclo si chiude, e la soluzione che Eigen sviluppò dal 1977 con Peter Schuster è l'**iperciclo**: un insieme di molecole corte, ciascuna sotto soglia, che si aiutano a vicenda in un anello di catalisi.

Ogni molecola resta abbastanza corta da essere conservata, e l'insieme porta più informazione di ciascuna.

Il modello ha un difetto noto: un iperciclo è vulnerabile ai parassiti, cioè a molecole che ricevono aiuto senza darne, e la sua stabilità richiede compartimenti.

## La verifica sui dati del laboratorio {#verifica}

La dimostrazione si chiude confrontando la formula con le misure del programma.

| Sistema | q misurata | s stimato | L prevista | L osservata |
|---|---|---|---|---|
| copiatura su stampo in soluzione | 0,89 | 5 | 14 | 5 |
| copiatura su stampo nel ghiaccio | 0,975 | 5 | 64 | 28 |
| ribozima polimerasi, letteratura | 0,989 | 10 | 208 | 206 |

Le prime due righe hanno lunghezze osservate minori delle previste, e la ragione è che la soglia fissa un limite superiore: la lunghezza effettiva dipende anche dalla processività, cioè da quanti nucleotidi la copiatura riesce ad aggiungere prima di fermarsi.

La terza riga coincide, e questa coincidenza è notevole: il ribozima polimerasi del 2013 copia esattamente la lunghezza che la soglia permette, come se la selezione in provetta lo avesse portato al limite.

Vogt chiude la dimostrazione con un'avvertenza: la coincidenza dipende dal vantaggio stimato, e con un vantaggio di 5 la lunghezza prevista scenderebbe a 145 nucleotidi. Il confronto indica quindi soltanto che la soglia è vicina.

## Domande {#esercizi}

::: esercizio La lunghezza massima [base]
Con precisione 0,97 e vantaggio 20, quale lunghezza massima?
>>> soluzione
$L < \ln 20/(1-0{,}97) = 3{,}00/0{,}03 = 100$ nucleotidi.
:::

::: esercizio Precisione contro vantaggio [medio]
Conviene di più raddoppiare il vantaggio selettivo oppure dimezzare il tasso di errore?
>>> soluzione
Dimezzare il tasso di errore, perché raddoppia la lunghezza massima, mentre raddoppiare il vantaggio la aumenta soltanto del rapporto fra i logaritmi, cioè del trenta per cento passando da dieci a venti.
:::

::: esercizio Il paradosso e l'iperciclo [avanzato]
Spiegare il paradosso di Eigen e perché l'iperciclo lo risolve solo in parte.
>>> soluzione
Il paradosso è circolare: un genoma lungo richiede precisione alta, la precisione alta richiede enzimi di correzione, e quegli enzimi richiedono un genoma lungo per essere codificati. L'iperciclo spezza il cerchio distribuendo l'informazione su più molecole corte, ciascuna sotto la propria soglia, che si catalizzano a vicenda in un anello: l'insieme porta più informazione di qualunque singola molecola, senza che nessuna violi la soglia. La soluzione è parziale perché l'anello è vulnerabile ai parassiti, cioè a molecole che ricevono aiuto senza darne, e resiste soltanto se ogni insieme è chiuso in un compartimento.
:::
