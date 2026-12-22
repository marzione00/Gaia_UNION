---
id: m11
titolo: Lo spettrometro a microonde
sottotitolo: Come lo strumento dell'osservatorio di {{pianeta}} misura lunghezze e angoli di legame dalle frequenze a cui le molecole polari assorbono le microonde mentre ruotano, e perché l'anidride carbonica gli resta invisibile
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: misura della forma molecolare; forma e polarità; somma vettoriale dei dipoli; ordini di grandezza
fonti: W. Gordy, R. L. Cook, Microwave Molecular Spectra, 3ª edizione, Wiley, 1984, capitoli 1, 13 e 14; T. J. Balle, W. H. Flygare, Fabry-Perot cavity pulsed Fourier transform microwave spectrometer with a pulsed nozzle particle source, Review of Scientific Instruments 52 (1981) 33-45; G. G. Brown e altri, A broadband Fourier transform microwave spectrometer based on chirped pulse excitation, Review of Scientific Instruments 79 (2008) 053103; Libro della galassia, capitolo «Geometria molecolare e VSEPR», sezione «Come si misura la forma di una molecola»
---
## A che cosa serve {#scopo}

Nell'osservatorio di {{colonia}}, accanto ai telescopi, Lin Yuhan lavora con uno spettrometro a microonde, uno strumento costruito attorno a una camera a vuoto lunga un metro. Lo usa per due compiti. Il primo è riconoscere con certezza le molecole dei gas vulcanici, anche quelle presenti in tracce, perché ogni molecola polare ha uno spettro di microonde unico, come un'impronta digitale. Il secondo è misurare la loro forma: lunghezze di legame con la precisione di frazioni di picometro, angoli con la precisione di centesimi di grado.

## Il principio {#principio}

Una molecola in un gas ruota, e la meccanica quantistica permette soltanto alcune energie di rotazione. Per una molecola lineare, come il solfuro di carbonile delle fumarole, $\mathrm{OCS}$, le energie valgono

$$E_J = h\,B\,J(J+1), \qquad J = 0, 1, 2, \ldots$$

dove $B$ è la costante rotazionale, espressa in hertz, e $J$ il numero quantico di rotazione. La costante dipende dal momento d'inerzia $I$ della molecola, cioè da come la massa è distribuita attorno al centro: $B = h/(8\pi^2 I)$. Una molecola può assorbire radiazione e passare da un livello al successivo, e la frequenza assorbita vale $2B(J+1)$: le righe sono equidistanti, separate da $2B$.

Per il solfuro di carbonile la costante vale circa 6081 megahertz, e le righe cadono a 12,16, 24,33, 36,49 gigahertz e così via, nella regione delle microonde. Dalla costante si ricava il momento d'inerzia, circa $1{,}38\cdot10^{-45}$ chilogrammi per metro quadrato, e dal momento d'inerzia le distanze fra gli atomi.

## La regola della polarità {#polarita}

Una molecola assorbe le microonde soltanto se ha un momento dipolare permanente: ruotando, il dipolo crea un campo elettrico oscillante, che si accoppia con quello della radiazione. Il solfuro di carbonile, lineare ma con estremità diverse, ha un piccolo momento, 0,72 debye, e il suo spettro è intenso. L'anidride carbonica, lineare e simmetrica, ha momento nullo e manca di uno spettro di rotazione pura; per lo strumento resta invisibile, anche quando ce n'è molta. Il diossido di zolfo, piegato e polare, dà uno spettro ricchissimo; l'acqua anche. Per lo strumento di Lin, la forma decide prima di tutto se una molecola esiste o no.

## Com'è fatto {#struttura}

Lo strumento lavora con un getto di gas. Il campione, diluito in argon, esce da un ugello in impulsi brevissimi dentro la camera a vuoto, e si espande raffreddandosi a pochi kelvin. A quelle temperature quasi tutte le molecole si trovano nei livelli di rotazione più bassi, e lo spettro diventa semplice. Un impulso di microonde, che spazza in un microsecondo un'ampia banda di frequenze, mette in rotazione coerente le molecole; dopo l'impulso le molecole riemettono per qualche microsecondo, ciascuna alla propria frequenza. Un ricevitore registra il segnale, e un calcolo di trasformata di Fourier lo traduce in uno spettro. Questa tecnica, introdotta nel 2008, permette di registrare in poche ore spettri che un tempo richiedevano settimane.

## Dalle righe alla forma {#forma}

Una molecola lineare di tre atomi ha due lunghezze di legame, ma una sola costante rotazionale: un'equazione per due incognite. Il trucco è usare gli isotopi. Sostituendo lo zolfo 32 con lo zolfo 34, presente in natura al 4 per cento circa, la massa cambia mentre le distanze restano praticamente le stesse; la nuova costante dà una seconda equazione. Con gli spettri di più versioni isotopiche della stessa molecola, ciascuna registrata nello stesso campione grazie alla sua abbondanza naturale, Lin ricava le posizioni di tutti gli atomi. Per il solfuro di carbonile ottiene circa 116 picometri per il legame fra carbonio e ossigeno e 156 per quello fra carbonio e zolfo.

Per le molecole piegate, come il diossido di zolfo, servono tre momenti d'inerzia, uno per ogni asse principale, e lo spettro è più complicato, ma il principio è lo stesso: dai momenti d'inerzia di più versioni isotopiche si ricavano lunghezze e angoli. L'angolo di 119,3 gradi del diossido di zolfo, citato nei moduli precedenti, viene da misure di questo tipo.

## Il momento dipolare {#dipolo}

Lo stesso strumento misura il momento dipolare. Applicando un campo elettrico al gas, le righe si spostano e si dividono, perché l'energia di una molecola polare che ruota dipende dall'orientazione del suo dipolo rispetto al campo; l'entità dello spostamento è proporzionale al quadrato del momento. È il metodo con cui si sono misurati quasi tutti i momenti dipolari delle molecole piccole citati nei libri.

::: figura libro-clorometani
{"w":660,"h":246,"items":[{"t":"text","p":[330,22],"s":"momento dipolare (D)","c":"ax","size":12},{"t":"text","p":[150,56],"s":"CH₄","c":"ax","size":13,"a":"end"},{"t":"line","p":[160,42,160,64],"c":"force2","w":2},{"t":"text","p":[166.0,58],"s":"0,00","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,92],"s":"CH₃Cl","c":"ax","size":13,"a":"end"},{"t":"rect","p":[160,78,378.0,22],"c":"force2","r":1},{"t":"text","p":[544.0,94],"s":"1,89","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,128],"s":"CH₂Cl₂","c":"ax","size":13,"a":"end"},{"t":"rect","p":[160,114,320.0,22],"c":"force2","r":1},{"t":"text","p":[486.0,130],"s":"1,60","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,164],"s":"CHCl₃","c":"ax","size":13,"a":"end"},{"t":"rect","p":[160,150,208.0,22],"c":"force2","r":1},{"t":"text","p":[374.0,166],"s":"1,04","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,200],"s":"CCl₄","c":"ax","size":13,"a":"end"},{"t":"line","p":[160,186,160,208],"c":"force2","w":2},{"t":"text","p":[166.0,202],"s":"0,00","c":"ax","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"i due tetraedri regolari, CH₄ e CCl₄, hanno momento nullo","c":"muted","size":11}]}
---
Momenti dipolari dei cloroderivati del metano. Le cinque molecole hanno tutte una disposizione tetraedrica attorno al carbonio; soltanto le due con quattro atomi esterni uguali sono apolari.
:::

## Una scoperta nel pennacchio {#scoperta}

Il registro dell'osservatorio ricorda il giorno in cui lo strumento trovò nei campioni del pennacchio una serie di righe che nessuna libreria riconosceva. Lin ne misurò una ventina, notò che la loro spaziatura corrispondeva a una molecola piegata con un atomo pesante, e calcolò per confronto gli spettri attesi di alcune candidate. Le righe coincidevano con quelle del monossido di dizolfo, $\mathrm{S_2O}$, una molecola instabile, simile all'ozono e al diossido di zolfo, che sulla Terra si prepara in laboratorio e che i modelli chimici prevedono nei gas vulcanici di Io, la luna di Giove. Con diciotto elettroni di valenza, come il diossido di zolfo, ha tre gruppi sull'atomo di zolfo centrale ed è piegata, con un angolo di circa 118 gradi. La scoperta mostrò al consiglio un vantaggio dello strumento: identifica una molecola sconosciuta dalla sua forma, senza bisogno di isolarla.

## Il confronto con il modello {#modello}

Lin usa spesso lo strumento per controllare le previsioni del modello VSEPR. Per le molecole del secondo periodo il modello prevede correttamente la forma e il verso delle deviazioni degli angoli; per l'acido solfidrico, misurato a 92,1 gradi, sbaglia di una quindicina di gradi. Le misure servono anche per i calcoli quantistici, che vengono tarati sulle geometrie sperimentali e poi usati per le molecole troppo instabili per essere misurate.

## Cautele {#cautele}

Le misure vanno interpretate con attenzione. Le distanze ricavate dalle costanti dello stato fondamentale sono medie sulla vibrazione di punto zero, e differiscono di qualche millesimo dalle distanze di equilibrio, al fondo della buca di energia; per ottenere queste ultime servono correzioni calcolate. Lo strumento vede soltanto le molecole polari, e per le molecole molto grandi gli spettri diventano così fitti che serve un calcolo quantistico per assegnare le righe.

## Domande {#esercizi}

::: esercizio Le righe del solfuro [medio]
Con una costante rotazionale di 6081 megahertz, calcola la frequenza della transizione da $J = 3$ a $J = 4$ del solfuro di carbonile.
>>> soluzione
$2B(J+1) = 2 \times 6081 \times 4 \approx 48\,650$ megahertz, cioè circa 48,65 gigahertz.
:::

::: esercizio Visibili e invisibili [base]
Quali di questi gas delle fumarole hanno uno spettro di rotazione pura nelle microonde: $\mathrm{CO_2}$, $\mathrm{SO_2}$, $\mathrm{OCS}$, $\mathrm{N_2}$, $\mathrm{H_2S}$?
>>> soluzione
Lo hanno le molecole polari: $\mathrm{SO_2}$, $\mathrm{OCS}$ e $\mathrm{H_2S}$. Ne sono prive $\mathrm{CO_2}$, lineare e simmetrica, e $\mathrm{N_2}$, biatomica con due atomi uguali.
:::
