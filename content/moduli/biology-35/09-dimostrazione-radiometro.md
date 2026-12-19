---
id: m09
titolo: L'equazione del radiometro
sottotitolo: Da dove viene la radice del prodotto fra banda e tempo
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: equazione del radiometro; temperatura di sistema; rapporto segnale rumore; segnale a banda stretta
fonti: registro dell'osservatorio di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione La ricerca di segnali radio
c-gr: g/9.81
---

L'arco naturale a nord dell'osservatorio ospita la sala di calcolo, e la sessione sulla derivazione si tiene lì.

## L'enunciato {#enunciato}

La densità di flusso minima rilevabile da un radiotelescopio vale

$$\sigma=\frac{2kT_{\text{sys}}}{A_{\text{eff}}\sqrt{\Delta\nu\,\tau}}$$

dove il prodotto fra larghezza di banda e tempo di integrazione compare sotto radice. La derivazione spiega da dove venga quella radice, e perché sia il risultato più importante dell'intera relazione.

## Il primo passo: la potenza di rumore {#potenza}

Un ricevitore a temperatura di sistema $T_{\text{sys}}$ che osservi su una banda $\Delta\nu$ raccoglie una potenza di rumore pari a $kT_{\text{sys}}\Delta\nu$, risultato noto come formula di Nyquist. La potenza di rumore cresce quindi in proporzione alla banda, e questo suggerirebbe di osservare su bande strettissime.

| Banda | Potenza di rumore con temperatura di sistema di 25 kelvin |
|---|---|
| 1 hertz | 3,45 per dieci alla meno ventiduesima watt |
| 1 kilohertz | 3,45 per dieci alla meno diciannovesima |
| 1 megahertz | 3,45 per dieci alla meno sedicesima |
| 300 megahertz | 1,04 per dieci alla meno tredicesima |

Le quattro righe mostrano la proporzionalità diretta, e la conclusione affrettata consisterebbe nel ridurre la banda il più possibile.

## Il secondo passo: la fluttuazione {#fluttuazione}

La potenza di rumore misurata fluttua attorno al proprio valore medio, e la rivelazione di un segnale dipende dalla fluttuazione invece che dal valore medio, perché il valore medio si può sottrarre. La grandezza che conta è quindi la deviazione standard della potenza misurata.

Un segnale di rumore con banda $\Delta\nu$, osservato per un tempo $\tau$, contiene un numero di campioni indipendenti pari a $N=\Delta\nu\,\tau$, risultato che discende dal teorema del campionamento: una banda di larghezza $\Delta\nu$ richiede $2\Delta\nu$ campioni al secondo e ciascuna coppia fornisce un'informazione indipendente sulla potenza. La media di $N$ misure indipendenti ha una deviazione standard pari a quella delle singole misure divisa per la radice di $N$, quindi

$$\frac{\Delta P}{P}=\frac{1}{\sqrt{\Delta\nu\,\tau}}.$$

| Banda e tempo | Campioni indipendenti | Fluttuazione relativa |
|---|---|---|
| 1 hertz, 1 secondo | 1 | 100 per cento |
| 1 hertz, 300 secondi | 300 | 5,8 |
| 1 hertz, 3 600 secondi | 3 600 | 1,7 |
| 1 megahertz, 1 secondo | un milione | 0,1 |

L'ultima riga mostra l'effetto della banda larga sulla stabilità della misura, e insieme alla tavola precedente chiarisce il compromesso.

## Il terzo passo: la combinazione {#combinazione}

La potenza di rumore vale $kT_{\text{sys}}\Delta\nu$ e la sua fluttuazione vale quella potenza divisa per la radice del prodotto fra banda e tempo:

$$\Delta P=\frac{kT_{\text{sys}}\Delta\nu}{\sqrt{\Delta\nu\,\tau}}.$$

Il flusso che produce una potenza pari a $\Delta P$ sull'antenna si ricava dividendo per l'area efficace e per la banda, con un fattore due che tiene conto della sola polarizzazione ricevuta:

$$\sigma=\frac{2\Delta P}{A_{\text{eff}}\Delta\nu}=\frac{2kT_{\text{sys}}}{A_{\text{eff}}\sqrt{\Delta\nu\,\tau}}$$

che è l'enunciato. La banda compare quindi due volte con effetti opposti, al numeratore nella potenza di rumore e al denominatore nella conversione in flusso, e ne resta una sola potenza sotto radice.

## Che cosa la relazione implica {#implica}

| Scelta | Effetto sulla sensibilità in densità di flusso | Effetto sulla rilevabilità di un segnale stretto |
|---|---|---|
| banda più larga | migliora con la radice | peggiora, il segnale si diluisce |
| tempo più lungo | migliora con la radice | migliora |
| area maggiore | migliora in proporzione | migliora |
| temperatura minore | migliora in proporzione | migliora |

La prima riga contiene l'apparente paradosso che la sessione affronta per ultimo: la densità di flusso minima migliora allargando la banda, e la rilevabilità di un segnale a banda stretta peggiora.

La spiegazione sta nella distinzione fra densità di flusso e flusso. Un segnale a banda stretta porta tutta la propria potenza dentro pochi hertz, quindi la sua densità di flusso resta alta e il suo flusso complessivo resta fisso; osservandolo con una banda di un megahertz si somma il rumore di un milione di hertz al segnale di uno solo, e il rapporto segnale rumore peggiora. La scelta corretta consiste nell'adattare la banda del canale alla larghezza del segnale cercato, e poiché quest'ultima è ignota le ricerche analizzano gli stessi dati con canali di larghezze diverse.

| Larghezza del canale | Rapporto segnale rumore per un segnale da 1 hertz |
|---|---|
| 1 hertz | ottimale |
| 10 | peggiora di 3,2 volte |
| 100 | peggiora di 10 volte |
| 1 000 | peggiora di 32 volte |

Le quattro righe mostrano la dipendenza dalla radice del rapporto fra le larghezze, e giustificano il costo di calcolo dei canali da un hertz.

## La verifica sperimentale della relazione {#verifica}

Il quaderno riporta la prova con cui l'osservatorio verifica l'equazione all'inizio di ogni stagione, perché una relazione derivata va confrontata con lo strumento reale. La prova consiste nel misurare la fluttuazione della potenza su una regione di cielo priva di sorgenti, al variare del tempo di integrazione, e confrontarla con la previsione.

| Tempo di integrazione | Fluttuazione prevista | Fluttuazione misurata |
|---|---|---|
| 1 secondo | 143 jansky | 146 |
| 10 | 45,2 | 46,8 |
| 100 | 14,3 | 15,1 |
| 300 | 8,3 | 9,4 |
| 1 000 | 4,5 | 6,8 |
| 3 000 | 2,6 | 6,1 |

Le ultime due righe mostrano lo scostamento che la prova cerca, perché oltre un certo tempo la fluttuazione smette di calare come la radice.

Lo scostamento ha un nome e una causa. Le derive lente del guadagno dell'amplificatore e della temperatura delle strutture introducono una variazione del segnale misurato di natura sistematica, che mediare più a lungo lascia inalterata. Oltre il tempo in cui quelle derive diventano confrontabili con la fluttuazione statistica, integrare ancora resta privo di effetto. Il tempo limite della parabola di {{colonia}} vale circa seicento secondi, e il programma adotta integrazioni di trecento per restare con margine sotto quel valore.

| Causa dello scostamento | Tempo caratteristico |
|---|---|
| deriva del guadagno dell'amplificatore | 800 secondi |
| variazione della temperatura dello specchio | 2 000 secondi |
| variazione del traboccamento con l'elevazione | dipende dal puntamento |
| instabilità dell'oscillatore locale | oltre 5 000 secondi |

La prima riga domina, e la tecnica usata per aggirarla consiste nell'alternare il puntamento fra la sorgente e una posizione vicina a intervalli brevi: la differenza fra le due misure elimina le derive comuni, al costo di dimezzare il tempo utile sulla sorgente.

Tomás Arriaga nota che questa alternanza, adottata per ragioni strumentali, fornisce al tempo stesso la verifica sulla provenienza del segnale descritta nel capitolo sulla ricerca radio: una sola tecnica risolve due problemi distinti, circostanza che il quaderno segnala come esempio di quanto spesso accada nella pratica strumentale.

## Domande {#esercizi}

::: esercizio La formula di Nyquist [base]
Come dipende la potenza di rumore dalla banda osservata?
>>> soluzione
In proporzione diretta: vale il prodotto fra la costante di Boltzmann, la temperatura di sistema e la larghezza di banda.
:::

::: esercizio L'origine della radice [medio]
Da dove viene la radice del prodotto fra banda e tempo?
>>> soluzione
Dal numero di campioni indipendenti contenuti nella misura, pari al prodotto fra banda e tempo: la media di quei campioni ha una fluttuazione relativa pari all'inverso della radice del loro numero.
:::

::: esercizio Il paradosso della banda [avanzato]
Perché allargare la banda migliora la sensibilità e peggiora la rilevabilità di un segnale stretto?
>>> soluzione
Perché le due grandezze sono diverse. La densità di flusso minima rilevabile migliora con la radice della banda, perché una banda più larga contiene più campioni indipendenti e la media fluttua meno; questo vale per una sorgente che emetta su tutta la banda osservata, come le sorgenti astrofisiche continue. Un segnale a banda stretta concentra invece tutta la propria potenza in pochi hertz, quindi il suo flusso complessivo resta fisso mentre il rumore raccolto cresce in proporzione alla banda del canale: il rapporto segnale rumore peggiora con la radice del rapporto fra la larghezza del canale e quella del segnale. Osservare un segnale da un hertz con canali da mille lo indebolisce di trentadue volte, e poiché la larghezza del segnale cercato resta ignota le ricerche analizzano gli stessi dati con canali di larghezze diverse, pagando il costo di calcolo corrispondente.
:::

## Fonti {#fonti}

Registro dell'osservatorio di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione La ricerca di segnali radio.
