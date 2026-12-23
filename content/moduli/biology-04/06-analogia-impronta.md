---
id: m06
titolo: Lo spettro come impronta
sottotitolo: Un'analogia utile e il punto in cui tradisce
tipo: analogia
livello: base
minuti: 40
luogo: raro:barcane
concetti: righe spettrali; spettroscopia rotazionale; transizioni molecolari; censimento delle molecole interstellari
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, capitoli 1 e 4; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, capitoli 4 e 10; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; Libro della galassia, capitolo «Elementi e molecole della vita nello spazio», sezione «Riconoscere le molecole a distanza»
---

## L'immagine {#immagine}

Dag Sørensen introduce la spettroscopia dicendo che ogni molecola ha un'impronta digitale, e l'immagine funziona bene fino a un certo punto.

**La somiglianza.** Un'impronta identifica una persona perché è unica e perché esiste un archivio con cui confrontarla. Uno spettro identifica una molecola allo stesso modo.

**L'archivio.** Per le impronte esiste un casellario; per le molecole esistono i cataloghi spettroscopici, costruiti misurando in laboratorio le frequenze di ogni specie.

**La parzialità.** Un frammento di impronta può bastare se contiene abbastanza punti caratteristici. Una riga sola non basta, e tre o quattro righe nelle posizioni giuste sì.

## Dove l'analogia è precisa {#precisa}

Il punto più stretto riguarda la logica dell'identificazione.

Nessuno confronta un'impronta con tutte quelle esistenti: si cercano le corrispondenze su un sottoinsieme di caratteristiche, e si valuta la probabilità che una corrispondenza sia casuale.

La spettroscopia fa lo stesso. Si cercano le righe previste per una specie, si contano quelle trovate, e si calcola quanto sia probabile che altrettante righe di un'altra specie cadano per caso nelle stesse posizioni.

Il criterio corrente richiede almeno quattro righe coincidenti entro l'incertezza di misura, con intensità relative compatibili con la temperatura della nube.

La seconda condizione è quella che spesso smaschera le identificazioni affrettate: le intensità relative sono fissate dalla fisica, quindi una coincidenza di posizioni con intensità sbagliate è un indizio contro.

## Dove l'analogia si rompe {#rompe}

Tre differenze, e la terza è la più importante.

**Le molecole sono molte di meno delle persone.** Esistono poche centinaia di specie identificate e qualche migliaio di candidate plausibili, contro miliardi di persone. L'archivio è quindi molto più piccolo, e una coincidenza casuale è meno probabile.

**Gli spettri si sovrappongono.** Due impronte non si mescolano, mentre lo spettro di una nube è la somma di tutte le specie presenti. Nelle regioni ricche le righe sono così fitte da formare una foresta, e isolarne una richiede modelli.

**Lo spettro dipende dalle condizioni.** Un'impronta è la stessa a qualunque temperatura; uno spettro cambia, perché le intensità relative delle righe dipendono dalla temperatura e dalla densità.

La terza differenza è insieme un problema e una risorsa: dalle intensità relative si ricavano temperatura e densità della regione osservata, informazioni che un'impronta non darebbe mai.

## Le barcane {#barcane}

Mira Kovač porta le classi al campo di dune a mezzaluna per un'analogia di secondo livello.

Una barcana ha una forma riconoscibile, con i corni rivolti sottovento, e la sua geometria dipende dalla velocità del vento, dalla quantità di sabbia e dalla rugosità del suolo.

Chi sa leggerla ricava dalla forma le condizioni che l'hanno prodotta, come chi legge uno spettro ricava temperatura e densità.

La differenza è il tempo di risposta. Una duna impiega anni a riorganizzarsi, quindi registra una media; uno spettro risponde in frazioni di secondo, quindi registra lo stato attuale.

Mira fa misurare l'angolo fra i corni e la larghezza della duna, e dal rapporto le classi stimano la velocità media del vento: $18 \pm 4$ metri al secondo, contro i 16 che la sonda misura come media annuale.

## Un'analogia alternativa {#alternativa}

Il quaderno delle righe propone una seconda immagine, che Dag considera più onesta.

Uno spettro assomiglia a una partitura più che a un'impronta.

Le righe sono note a frequenze precise, la loro intensità è il volume, e la loro larghezza racconta il movimento, perché l'effetto Doppler allarga le righe in proporzione alla dispersione di velocità.

Da uno spettro si legge quindi che cosa c'è, quanto ce n'è, quanto è caldo e come si muove, cioè quattro informazioni invece di una.

Un'impronta identifica, e una partitura si esegue.

## Un esercizio di identificazione {#esercizio-id}

Dag Sørensen propone alle classi un esercizio che riproduce il lavoro vero.

Si forniscono cinque righe osservate, con frequenza, intensità e larghezza, e tre cataloghi parziali di molecole candidate.

| Riga | Frequenza (GHz) | Intensità (mK) | Larghezza (kHz) |
|---|---|---|---|
| A | 96,741 | 142 | 310 |
| B | 145,103 | 198 | 308 |
| C | 193,454 | 171 | 315 |
| D | 241,791 | 96 | 312 |
| E | 150,498 | 240 | 90 |

Il primo passo è guardare le larghezze: quattro righe hanno circa 310 chilohertz, la quinta novanta.

La riga E ha quindi un'origine diversa, e il modulo con la cronaca spiega che cosa sospettare.

Il secondo passo è guardare le frequenze delle quattro restanti: 96,741, 145,103, 193,454, 241,791.

Le differenze valgono 48,362, 48,351 e 48,337 gigahertz, cioè costanti entro lo 0,05 per cento.

Si tratta quindi di una successione rotazionale con $2cB = 48{,}35$ gigahertz, da cui il momento d'inerzia:

$$I = \frac{h}{4\pi^2 \times 48{,}35\times10^{9}} = 3{,}47\times10^{-46} \ \text{kg} \cdot \text{m}^2 .$$

Il terzo passo è confrontare con i cataloghi, e le quattro frequenze corrispondono al metanolo, le cui transizioni principali formano una successione quasi regolare.

Il quarto passo è il controllo delle intensità: una successione rotazionale ha un massimo di intensità al livello più popolato, e qui il massimo cade sulla seconda riga, compatibile con una temperatura di una ventina di kelvin.

## Che cosa l'esercizio insegna {#insegna-id}

Tre cose, che il quaderno delle righe elenca.

**Le larghezze si guardano per prime.** Separano i segnali di origine diversa prima di qualunque altra analisi.

**Le differenze contano più delle posizioni.** Una successione regolare identifica il momento d'inerzia senza bisogno del catalogo, che serve poi per attribuire il nome.

**Le intensità chiudono il controllo.** La loro distribuzione deve essere compatibile con una temperatura sola, e il valore ottenuto deve essere ragionevole per la regione.

Dag aggiunge che un'identificazione fatta in questo ordine è difficile da sbagliare, e che quasi tutti gli errori storici nascono dal partire dal catalogo invece che dai dati.

## Domande {#esercizi}

::: esercizio Il criterio delle quattro righe [medio]
Perché serve più di una riga per identificare una molecola?
>>> soluzione
Perché una singola coincidenza di frequenza può essere casuale, dato il numero di specie candidate. Quattro righe nelle posizioni previste, con intensità relative compatibili, rendono la coincidenza casuale estremamente improbabile.
:::

::: esercizio Le intensità relative [avanzato]
Perché le intensità relative smascherano le identificazioni affrettate?
>>> soluzione
Perché sono fissate dalla fisica, cioè dalla popolazione dei livelli alla temperatura della nube. Una coincidenza di posizioni con intensità incompatibili indica che le righe appartengono a specie diverse.
:::

::: esercizio La foresta di righe [medio]
Perché lo spettro di una regione ricca è difficile da interpretare?
>>> soluzione
Perché è la somma degli spettri di tutte le specie presenti, e nelle regioni ricche le righe sono così fitte da sovrapporsi. Isolare il contributo di una specie richiede un modello dell'insieme.
:::

::: esercizio Quattro informazioni [base]
Che cosa si legge da uno spettro, oltre all'identità delle molecole?
>>> soluzione
La quantità, dall'intensità assoluta; la temperatura, dalle intensità relative delle righe; la velocità e la sua dispersione, dalla posizione e dalla larghezza delle righe per effetto Doppler.
:::
