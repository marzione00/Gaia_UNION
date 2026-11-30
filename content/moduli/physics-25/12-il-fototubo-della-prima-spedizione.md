---
id: m12
titolo: Il fototubo della prima spedizione
sottotitolo: Dati del quaderno conservato al campo della prima spedizione, che misurò con un fototubo e una serie di filtri colorati la tensione d'arresto degli elettroni estratti dalla luce della stella, e analisi che ne ricava la costante di Planck, il lavoro di estrazione del catodo, la frequenza di soglia e la conferma che l'intensità della luce cambia la corrente lasciando invariata l'energia degli elettroni
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: effetto fotoelettrico; energia e quantità di moto del fotone; radiazione di corpo nero e ipotesi di Planck
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «La crisi della fisica classica e la nascita dei quanti», sezione «Effetto fotoelettrico: energia discreta della radiazione»; i dati del quaderno sono di fantasia
c-wm: flux*1361
---
## Il quaderno {#quaderno}

Nel magazzino del campo della prima spedizione, conservato com'era quando i suoi occupanti si trasferirono a {{colonia}}, c'è una cassa di strumenti con un quaderno. Nelle prime settimane sul pianeta la spedizione doveva capire quanta parte dell'ultravioletto della stella arrivasse al suolo, per scegliere i filtri delle visiere, e lo misurò con un fototubo, un bulbo di vetro di quarzo con un catodo metallico e un anodo. Il quaderno riporta anche una serie di misure estranee alla protezione, fatte da un tecnico che volle usare lo strumento per misurare la costante di Planck. Ottavia Carrara ne ha copiato i dati.

## Il metodo {#metodo}

La luce della stella, che al limite dell'atmosfera porta circa {{wm|0}} watt per metro quadrato, passava attraverso un filtro che lasciava entrare soltanto una banda stretta, larga una decina di nanometri, intorno a una lunghezza d'onda nota. Gli elettroni estratti dal catodo raggiungevano l'anodo e producevano una corrente. Il tecnico rendeva l'anodo via via più negativo, finché anche gli elettroni più veloci venivano respinti e la corrente si annullava. La tensione a cui la corrente si annulla, la tensione d'arresto $V_s$, misura l'energia cinetica massima degli elettroni:

$$eV_s = K_{\max} = h\nu - \phi.$$

## I dati {#dati}

| Filtro (nm) | $\nu$ ($10^{14}$ Hz) | $V_s$ (V) |
|---|---|---|
| 300 | 9,99 | 1,85 |
| 340 | 8,82 | 1,38 |
| 380 | 7,89 | 0,99 |
| 420 | 7,14 | 0,70 |
| 460 | 6,52 | 0,45 |
| 500 | 6,00 | 0,24 |
| 540 | 5,55 | 0,07 |
| 580 | 5,17 | nessuna corrente |

## La retta {#retta}

Ottavia mette in grafico le prime sei tensioni in funzione della frequenza. I punti stanno su una retta con scarti di circa un centesimo di volt. La pendenza è di circa $4{,}03 \times 10^{-15}$ volt per hertz, e moltiplicata per la carica elementare dà

$$h \approx 4{,}03 \times 10^{-15} \times 1{,}602 \times 10^{-19} \approx 6{,}45 \times 10^{-34}\ \text{J·s},$$

meno del tre per cento sotto il valore esatto. La retta taglia l'asse delle tensioni a circa $-2{,}18$ V, e quindi il lavoro di estrazione del catodo è circa 2,18 elettronvolt, un valore tipico dei metalli alcalini come il potassio.

## La soglia {#soglia}

La retta incontra l'asse delle frequenze dove $V_s = 0$, cioè alla frequenza di soglia

$$\nu_0 = \frac{\phi}{h} \approx 5{,}40 \times 10^{14}\ \text{Hz},$$

che corrisponde a una lunghezza d'onda di circa 555 nanometri. Gli ultimi due filtri del quaderno lo confermano. Con il filtro da 540 nanometri, appena sopra la soglia in frequenza, la retta prevede una tensione d'arresto di circa sei centesimi di volt, e il tecnico ne misurò sette. Con il filtro da 580 nanometri, sotto la soglia, il fototubo restò muto anche con l'anodo positivo, e il tecnico annotò di averlo lasciato esposto per un'ora senza risultato.

## L'intensità {#intensita}

In un'altra pagina il tecnico tenne fisso il filtro da 420 nanometri e indebolì la luce con lamine grigie che ne lasciavano passare frazioni note. Per ogni lamina misurò la corrente con l'anodo a tensione nulla e la tensione d'arresto.

| Luce trasmessa | Corrente (nA) | $V_s$ (V) |
|---|---|---|
| 100% | 32 | 0,70 |
| 50% | 16 | 0,70 |
| 25% | 8,1 | 0,69 |
| 10% | 3,2 | 0,70 |

La corrente è proporzionale all'intensità della luce, mentre la tensione d'arresto resta la stessa entro un centesimo di volt. Dimezzare la luce dimezza il numero dei fotoni, e quindi degli elettroni estratti, lasciando invariata l'energia di ciascun fotone e quindi l'energia massima degli elettroni. È la previsione di Einstein del 1905, contraria a quella della teoria ondulatoria.

## Le correzioni {#correzioni}

Il tecnico annotò due cautele. La prima riguarda il contatto fra due metalli diversi, il catodo e l'anodo, che crea fra di essi una piccola differenza di potenziale anche a circuito aperto. Questa differenza sposta tutte le tensioni d'arresto della stessa quantità, e quindi lascia invariata la pendenza, mentre l'intercetta misura in realtà una combinazione dei lavori di estrazione dei due metalli. La costante di Planck che si ricava dalla pendenza è affidabile; il lavoro di estrazione è soltanto indicativo.

La seconda riguarda l'anodo stesso, che colpito da un poco di luce diffusa può emettere a sua volta elettroni e produrre una debole corrente inversa. Per questo il punto in cui la corrente si annulla è un poco incerto, e il tecnico preferì misurare la tensione alla quale la corrente smette di diminuire.

## La stella come lampada {#sorgente}

Ottavia si chiede perché il tecnico abbia usato la luce della stella, che ha uno spettro continuo, invece di una lampada con righe ben definite. La risposta è nel quaderno: la spedizione non aveva ancora lampade ultraviolette, e la stella offriva gratuitamente una sorgente intensa in tutto l'intervallo fra 300 e 600 nanometri. I filtri sceglievano ogni volta una banda stretta, e la larghezza della banda introduceva un'incertezza di pochi centesimi d'elettronvolt sull'energia dei fotoni, paragonabile agli altri errori della misura.

La stella offriva anche un vantaggio inatteso. Durante una giornata la sua altezza sull'orizzonte cambia, e con essa l'intensità della luce che attraversa i filtri. Il tecnico annotò che la corrente con l'anodo a tensione nulla variava di quasi un fattore due fra la mattina e il mezzogiorno, mentre la tensione d'arresto per ogni filtro restava la stessa entro un centesimo di volt. Il pianeta stesso aveva eseguito il controllo sull'intensità che la tabella delle lamine grigie avrebbe poi confermato in modo più ordinato.

## Che cosa ne fece la spedizione {#spedizione}

La misura della costante di Planck rimase una curiosità. Le misure di protezione, nelle pagine seguenti, mostrarono che la luce del giorno conteneva ultravioletto fino a circa 200 nanometri, dove l'anidride carbonica dell'aria comincia ad assorbire con forza, e la spedizione adottò per le visiere un filtro che taglia tutto ciò che sta sotto i 400 nanometri.

## Riassunto {#riassunto}

La spedizione misurò con un fototubo la tensione d'arresto degli elettroni estratti dalla luce della stella filtrata a diverse lunghezze d'onda. Le tensioni crescono linearmente con la frequenza, con pendenza $h/e$, e danno $h \approx 6{,}45 \times 10^{-34}$ J·s. L'intercetta indica un lavoro di estrazione di circa 2,18 eV e una soglia vicina a 555 nm, confermata dall'assenza di corrente con il filtro da 580 nm. Indebolendo la luce, la corrente diminuisce in proporzione mentre la tensione d'arresto resta invariata. Il potenziale di contatto fra i metalli sposta l'intercetta senza cambiare la pendenza.

## Domande di controllo {#controllo}

::: esercizio L'energia degli elettroni [base]
Con il filtro da 300 nm, qual è in joule l'energia cinetica massima degli elettroni?
>>> soluzione
$K = eV_s = 1{,}602 \times 10^{-19} \times 1{,}85 \approx 3{,}0 \times 10^{-19}$ J.
:::

::: esercizio La previsione a 360 nm [medio]
Usa la retta per prevedere la tensione d'arresto con un filtro da 360 nm.
>>> soluzione
$\nu = 8{,}33 \times 10^{14}$ Hz, e $V_s \approx 4{,}03 \times 10^{-15} \times 8{,}33 \times 10^{14} - 2{,}18 \approx 1{,}18$ V.
:::

::: esercizio Il catodo di cesio [medio]
Un catodo con lavoro di estrazione 1,9 eV avrebbe dato corrente con il filtro da 580 nm? E con uno da 700 nm?
>>> soluzione
Un fotone da 580 nm porta $1240/580 \approx 2{,}14$ eV, più di 1,9 eV: sì, con $V_s \approx 0{,}24$ V. Un fotone da 700 nm porta 1,77 eV, troppo poco: nessuna corrente.
:::

::: esercizio La pendenza invariata [avanzato]
Se un potenziale di contatto di 0,30 V avesse sommato la stessa quantità a tutte le tensioni misurate, quale valore di $h$ e quale lavoro di estrazione apparente avrebbe ottenuto il tecnico?
>>> soluzione
La pendenza non cambia, quindi $h \approx 6{,}45 \times 10^{-34}$ J·s. L'intercetta sale di 0,30 V, a $-1{,}88$ V, e il lavoro di estrazione apparente scende a 1,88 eV.
:::
