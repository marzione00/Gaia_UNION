---
id: m09
titolo: Dalla legge di Beer e Lambert alla formula di Eddington
sottotitolo: Derivazione della temperatura superficiale di un'atmosfera grigia
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: profondità ottica; legge di Beer e Lambert; atmosfera grigia; effetto serra; temperatura di equilibrio; legge di Stefan e Boltzmann
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11ª ed., capitolo 12; quaderno del clima di {{colonia}}; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Un modello di effetto serra
c-gr: g/9.81
---

L'inselberg che emerge dalla piana a nord dell'insediamento offre il punto da cui si osserva l'intero campo di ghiaccio, e il programma vi tiene le esercitazioni di calcolo in tuta.

## Il punto di partenza {#partenza}

| Elemento | Contenuto |
|---|---|
| attenuazione lungo un percorso | $\mathrm dI=-I\,\mathrm d\tau$ |
| integrazione | $I=I_0e^{-\tau}$ |
| profondità ottica | $\mathrm d\tau=\kappa\rho\,\mathrm ds$ |
| coefficiente di assorbimento | $\kappa$, in metri quadrati per chilogrammo |

La terza riga definisce la profondità ottica come integrale lungo il percorso, e il quaderno del clima annota che per un'atmosfera stratificata conviene misurarla dall'alto verso il basso.

## L'equilibrio radiativo {#equilibrio}

| Condizione | Contenuto |
|---|---|
| flusso netto verso l'alto costante con la quota | nessun riscaldamento netto degli strati |
| valore del flusso netto | uguale a quello assorbito dalla stella |
| in termini di temperatura | $\sigma T_{eq}^4$ |

La prima riga è la condizione di equilibrio radiativo, e vale in ogni atmosfera che non trasporti calore per convezione.

| Passo | Risultato |
|---|---|
| equazione del trasporto per un'atmosfera grigia | due equazioni per i flussi verso l'alto e verso il basso |
| approssimazione di Eddington | la radiazione è quasi isotropa a ogni quota |
| risultato per la temperatura | $\sigma T^4(\tau)=\sigma T_{eq}^4(1+3\tau/4)$ |
| al suolo, con $\tau$ totale | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ |

La seconda riga è l'approssimazione che dà il nome alla formula, e consiste nel trattare l'intensità come somma di una parte isotropa e di una piccola correzione proporzionale al coseno dell'angolo.

## I casi limite {#limiti}

| Profondità ottica | Fattore | Comportamento |
|---|---|---|
| zero | 1 | nessuna atmosfera assorbente |
| molto minore di uno | $1+3\tau/16$ | crescita lineare |
| uno | 1,1502 | regime intermedio |
| molto maggiore di uno | $(3\tau/4)^{1/4}$ | crescita come la radice quarta |

La seconda riga discende dallo sviluppo in serie della radice quarta, e su {{pianeta}}, con $\tau=0{,}207$, dà un fattore 1,0388 contro il valore esatto di 1,0367: l'approssimazione lineare sbaglia del due per mille.

| Grandezza su {{pianeta}} | Valore esatto | Approssimazione lineare |
|---|---|---|
| fattore | 1,0367 | 1,0388 |
| temperatura superficiale | 225,16 kelvin | 225,61 |
| effetto serra | 7,99 gradi | 8,44 |

L'ultima riga mostra uno scarto di mezzo grado, e il quaderno del clima prescrive la formula esatta nelle relazioni e consente quella lineare nelle stime rapide.

## La temperatura al livello di emissione {#livello}

| Passo | Risultato |
|---|---|
| condizione | $T(\tau)=T_{eq}$ |
| dalla formula | $1+3\tau/4=1$ |
| soluzione | $\tau=0$ |
| interpretazione | la temperatura di equilibrio si trova alla sommità dell'atmosfera |

La quarta riga sembra contraddire il concetto di livello di emissione, e la sezione seguente scioglie l'apparente contraddizione.

| Grandezza | Nel modello grigio radiativo | Nella descrizione per livelli |
|---|---|---|
| quota a cui la temperatura vale $T_{eq}$ | sommità dell'atmosfera | livello di emissione |
| perché differiscono | il modello grigio ha $T(0)=T_{eq}$ per costruzione | il livello è dove la trasmittanza cumulata vale $1/e$ |
| su {{pianeta}} | la differenza è sotto 0,1 kelvin | perché l'atmosfera è poco opaca |

L'ultima riga chiude la questione per questo pianeta, e il quaderno del clima annota che su un'atmosfera opaca le due quote differirebbero di molto.

## Verifica sui dati di {{colonia}} {#verifica}

| Grandezza | Calcolata | Misurata |
|---|---|---|
| profondità ottica totale | 0,207 dall'inversione | 0,21 dall'attenuazione |
| temperatura superficiale | 225,16 kelvin | 225,2 dalla rete di sonde |
| temperatura a profondità ottica 0,1 | 221,1 kelvin | 221,6 dai sondaggi |
| flusso netto verso l'alto | 126,1 watt al metro quadrato | 125 dal radiometro |

La terza riga è la verifica interna al profilo, perché il modello prevede la temperatura a ogni profondità ottica intermedia invece che al solo suolo.

| Scarto | Valore |
|---|---|
| sulla temperatura superficiale | 0,04 kelvin |
| sulla temperatura intermedia | 0,5 kelvin |
| sul flusso netto | 0,9 per cento |

L'ultima riga rientra nell'incertezza del radiometro, che vale il due per cento, e Sparacino annota nel quaderno del clima che l'accordo regge perché l'atmosfera locale è davvero vicina al caso grigio.

## L'approssimazione a due flussi {#dueflussi}

| Passo | Contenuto |
|---|---|
| intensità divisa in una parte verso l'alto e una verso il basso | semplificazione |
| flusso netto | differenza fra le due |
| densità di energia | somma delle due |
| chiusura del sistema | relazione fra flusso netto e gradiente della densità |

La quarta riga è l'approssimazione che rende risolubile il sistema, e consiste nell'assumere che la radiazione sia quasi isotropa a ogni quota.

| Grandezza | Espressione |
|---|---|
| flusso netto verso l'alto | costante, pari a $\sigma T_{eq}^4$ |
| densità di energia in funzione della profondità ottica | cresce linearmente |
| temperatura in funzione della profondità ottica | $\sigma T^4=\sigma T_{eq}^4(1+3\tau/4)$ |
| al suolo | si sostituisce la profondità ottica totale |

La terza riga è il risultato centrale, e il fattore tre quarti discende dal coefficiente della relazione di chiusura: una derivazione più accurata lo sostituisce con una funzione lentamente variabile.

| Trattazione | Fattore davanti a $\tau$ |
|---|---|
| approssimazione di Eddington | 0,750 |
| soluzione esatta per atmosfera grigia | da 0,710 a 0,760 |
| differenza su {{pianeta}} | sotto 0,2 kelvin |

L'ultima riga rientra nell'incertezza delle misure, e il quaderno del clima annota che per {{pianeta}}, con profondità ottica di 0,207, la scelta della trattazione è irrilevante.

## Dal modello al profilo {#profilo}

| Profondità ottica dall'alto | Temperatura calcolata | Quota corrispondente |
|---|---|---|
| 0,000 | 217,2 kelvin | sommità |
| 0,050 | 219,2 | 6,8 chilometri |
| 0,100 | 221,1 | 4,1 |
| 0,150 | 223,0 | 1,9 |
| 0,207 | 225,2 | suolo |

Le cinque righe compongono il profilo radiativo del modello, e il confronto con i sondaggi mostra che il modello sovrastima la temperatura in quota perché ignora la convezione.

| Quota | Modello radiativo | Misura | Differenza |
|---|---|---|---|
| suolo | 225,2 kelvin | 225,2 | 0,0 |
| 2 chilometri | 212,4 | 201,6 | 10,8 |
| 5 | 192,8 | 172,4 | 20,4 |

L'ultima riga mostra uno scarto di venti kelvin, e il quaderno del clima annota che la formula di Eddington va usata per la sola temperatura superficiale, dove l'accordo è entro il decimo di grado.

## Domande {#esercizi}

::: esercizio Il caso di piccola profondità ottica [base]
A che cosa si riduce la formula per profondità ottica molto minore di uno?
>>> soluzione
A $T_s\approx T_{eq}(1+3\tau/16)$, perché la radice quarta di $1+x$ vale circa $1+x/4$ per $x$ piccolo.
:::

::: esercizio Il regime opaco [medio]
Come cresce la temperatura superficiale per atmosfere molto opache?
>>> soluzione
Come la radice quarta della profondità ottica: il fattore tende a $(3\tau/4)^{1/4}$, quindi per decuplicare la temperatura servirebbe moltiplicare la profondità ottica per diecimila.
:::

::: esercizio La verifica intermedia [avanzato]
Perché il confronto a profondità ottica 0,1 è una verifica più stringente di quello al suolo?
>>> soluzione
Perché il valore al suolo è stato usato per ricavare la profondità ottica: l'accordo è automatico. La temperatura a una profondità ottica intermedia discende invece dalla struttura del modello, cioè dalla relazione $\sigma T^4=\sigma T_{eq}^4(1+3\tau/4)$ applicata a un valore di $\tau$ che nessuna misura ha fissato. Il confronto con i sondaggi, che misurano insieme temperatura e trasmittanza cumulata, mette quindi alla prova la forma della relazione invece del suo parametro, e lo scarto di 0,5 kelvin su un'incertezza di 0,4 la conferma entro poco più di una deviazione.
:::
