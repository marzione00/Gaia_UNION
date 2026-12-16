---
id: m11
titolo: Seguire una reazione con la luce
sottotitolo: Come lo spettrofotometro dell'avamposto di {{pianeta}} misura una concentrazione dalla luce che una soluzione assorbe, perché la legge che lo governa rende la misura continua e non distruttiva, e come si segue una reazione che finisce in un millesimo di secondo
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: misura della velocità; velocità media e velocità istantanea; costante di velocità; reazioni del primo ordine; ordini di grandezza
fonti: A. Beer, Bestimmung der Absorption des rothen Lichts in farbigen Flüssigkeiten, Annalen der Physik und Chemie 86 (1852) 78-88; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitoli 18 e 19; B. Chance, The accelerated and stopped-flow methods, Journal of the Franklin Institute 229 (1940) 613-640; Libro della galassia, capitolo «Velocità di reazione», sezione «Come si misura la velocità»
---
## A che cosa serve {#scopo}

Nel laboratorio dell'avamposto di {{pianeta}} lo strumento più usato è uno spettrofotometro da banco: una sorgente di luce, un monocromatore che ne seleziona una lunghezza d'onda, un alloggiamento per la cuvetta e un rivelatore. Serve a misurare quanta luce una soluzione assorbe, e da lì la concentrazione di una sostanza colorata.

Per la cinetica è lo strumento ideale, perché la misura è continua, rapida e lascia intatta la soluzione: la stessa cuvetta resta nel raggio per tutta la reazione, e il grafico della concentrazione nel tempo si costruisce da solo.

## Il principio {#principio}

Una soluzione colorata assorbe una frazione della luce che la attraversa, e la frazione dipende da quante particelle assorbenti il raggio incontra. Ne segue la legge che porta i nomi di Lambert e Beer:

$$A = \varepsilon\,b\,c ,$$

dove $A$ è l'assorbanza, $\varepsilon$ il coefficiente di assorbimento molare, caratteristico della sostanza e della lunghezza d'onda, $b$ il cammino ottico, cioè lo spessore attraversato, e $c$ la concentrazione.

L'assorbanza è definita come il logaritmo del rapporto fra la luce entrante e quella uscente: un'assorbanza di 1 significa che passa un decimo della luce, di 2 che ne passa un centesimo. La definizione logaritmica è proprio ciò che rende l'assorbanza proporzionale alla concentrazione.

## Un esempio {#esempio}

Anjali Raghunathan misura una soluzione del complesso colorato che il laboratorio usa come indicatore, con un coefficiente di 5500 litri per mole e per centimetro a 540 nanometri, in una cuvetta da un centimetro.

| Assorbanza | Concentrazione (mol L⁻¹) |
|---|---|
| 0,550 | $1{,}00 \times 10^{-4}$ |
| 0,275 | $5{,}00 \times 10^{-5}$ |
| 0,120 | $2{,}18 \times 10^{-5}$ |

Poiché l'assorbanza è proporzionale alla concentrazione, il grafico del logaritmo dell'assorbanza contro il tempo ha la stessa pendenza di quello del logaritmo della concentrazione: per determinare la costante di una reazione del primo ordine si può lavorare direttamente con l'assorbanza, senza convertire nulla. Gli studenti apprezzano la scorciatoia, e Anjali ricorda che vale soltanto per il primo ordine, perché negli altri ordini la conversione serve.

## L'intervallo utile {#intervallo}

Lo strumento lavora bene fra assorbanze di circa 0,1 e 1,5. Sotto 0,1 la differenza fra la luce entrante e quella uscente è piccola e il rumore domina; sopra 1,5 la luce che arriva al rivelatore è troppo poca, e piccole deviazioni dalla legge diventano grandi errori sulla concentrazione.

Da qui due regole pratiche del laboratorio. La prima è scegliere la lunghezza d'onda del massimo di assorbimento, dove il coefficiente è grande e la misura poco sensibile a un piccolo errore di taratura del monocromatore. La seconda è diluire o cambiare cuvetta, invece di lavorare fuori intervallo: cuvette da 0,5 e da 5 centimetri permettono di spostare l'assorbanza di un fattore dieci in entrambe le direzioni.

## Le reazioni veloci {#veloci}

Lo spettrofotometro da banco richiede di mescolare i reagenti, chiudere il coperchio e avviare la misura: una trentina di secondi, durante i quali una reazione rapida è già finita.

Per quelle esiste un accessorio, il dispositivo a flusso bloccato. Due siringhe spingono i reagenti in una camera di miscelazione e poi in una cella di osservazione; quando il flusso si arresta di colpo contro un fermo, nella cella c'è una miscela fresca e omogenea, e la misura comincia in un millesimo di secondo. Il metodo, messo a punto negli anni Trenta e Quaranta del Novecento per gli enzimi, permette di seguire reazioni che finiscono in pochi millisecondi.

L'avamposto ne ha uno, usato raramente: su {{pianeta}}, osserva Anjali, il problema è quasi sempre l'opposto, cioè seguire una reazione che dura settimane senza che lo strumento si starizzi nel frattempo.

## Cautele {#cautele}

Il quaderno del laboratorio elenca le insidie. Il bianco va fatto con la stessa cuvetta e con il solvente della prova, perché anche il solvente assorbe un poco. Le cuvette vanno maneggiate sulle facce smerigliate, e un'impronta digitale vale qualche centesimo di assorbanza. Le bolle d'aria nella cella falsano la lettura e vanno eliminate inclinando la cuvetta. Le soluzioni molto concentrate si discostano dalla legge, perché le particelle interagiscono e il coefficiente cambia. La temperatura della cella va controllata, perché la reazione che si segue dipende da essa: le celle termostatate sono la norma nelle misure cinetiche.

## Perché si lavora al massimo di assorbimento {#massimo}

Anjali spiega con cura la scelta della lunghezza d'onda, perché è la decisione che più spesso rovina una misura cinetica fatta da principianti.

Un colorante assorbe su una banda larga, con un massimo. Lavorando sul massimo si hanno tre vantaggi. Il coefficiente è il più grande possibile, e quindi la misura è sensibile. La curva, in quel punto, è piatta, e un piccolo errore nella lunghezza d'onda selezionata cambia pochissimo il coefficiente. Infine la sovrapposizione con l'assorbimento di altre specie è di solito minore, perché i massimi di sostanze diverse cadono in punti diversi.

C'è un caso in cui conviene spostarsi dal massimo: quando la soluzione è troppo concentrata e l'assorbanza esce dall'intervallo utile. Invece di diluire, si può scegliere un punto sul fianco della banda, dove il coefficiente è minore. Anjali lo sconsiglia per le misure cinetiche, perché sul fianco la curva è ripida e la misura diventa sensibile a ogni deriva del monocromatore, che in una misura lunga è inevitabile.

Nelle reazioni in cui compare un prodotto colorato e scompare un reagente colorato esiste un punto particolare, detto isosbestico, in cui le due sostanze hanno lo stesso coefficiente e l'assorbanza resta costante per tutta la reazione. Quel punto è inutile per seguire la cinetica, ed è utilissimo come controllo: se l'assorbanza al punto isosbestico cambia, nella miscela sta succedendo qualcosa in più delle due sostanze previste.

## Domande {#esercizi}

::: esercizio La concentrazione dall'assorbanza [medio]
Con un coefficiente di 4200 litri per mole e per centimetro e una cuvetta da 1,0 centimetri, quale concentrazione dà un'assorbanza di 0,84?
>>> soluzione
$c = 0{,}84/4200 = 2{,}0 \times 10^{-4}$ moli per litro.
:::

::: esercizio La costante dall'assorbanza [medio]
L'assorbanza di un reagente scende da 0,800 a 0,200 in 240 secondi, in una reazione del primo ordine. Quanto vale la costante?
>>> soluzione
$k = \ln(0{,}800/0{,}200)/240 = 1{,}386/240 = 5{,}8 \times 10^{-3}$ al secondo.
:::

::: esercizio Il punto isosbestico [medio]
Durante una reazione l'assorbanza al punto isosbestico cresce del dieci per cento. Che cosa si deduce?
>>> soluzione
Che nella miscela c'è una terza specie assorbente, o che qualcosa è cambiato nella cella, per esempio una torbidità: con le sole due specie previste l'assorbanza in quel punto resterebbe costante.
:::
