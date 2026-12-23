---
id: m14
titolo: Quanto ci mette a riassestarsi
sottotitolo: Il ponte fra la perturbazione e il tempo di risposta
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: perturbazione di un equilibrio; compromesso fra resa e velocità; catalizzatore; condizioni di lavoro; quoziente di reazione
fonti: K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 1; O. Levenspiel, Chemical Reaction Engineering, 3ª edizione, Wiley, 1999, capitolo 5; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; Libro della galassia, capitolo «Perturbazioni dell’equilibrio», sezione «Il principio di Le Chatelier»
---

## La domanda che il principio lascia aperta {#aperta}

Il principio dice dove il sistema andrà dopo una perturbazione, e tace sul quando. Per un impianto il quando è spesso la domanda più importante, perché determina quanto a lungo l'impianto produce fuori specifica dopo ogni variazione.

Il modulo raccoglie quello che si può dire sul tempo di riassestamento, e il filo è lo stesso del pianeta precedente: la costante dice il dove, la cinetica il quando, e le due sono indipendenti salvo un vincolo.

## Il tempo di rilassamento {#rilassamento}

Per una perturbazione piccola, lo scostamento dall'equilibrio decade in modo esponenziale, con una costante di tempo che dipende dalle costanti cinetiche dei due versi e dalla composizione.

Per la reazione semplice $\mathrm{A} \rightleftharpoons \mathrm{B}$ vale

$$\tau = \frac{1}{k_d + k_i} ,$$

e per reazioni di ordine superiore la formula contiene anche le concentrazioni di equilibrio. Per $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C}$, per esempio,

$$\tau = \frac{1}{k_d([\mathrm{A}]_e + [\mathrm{B}]_e) + k_i} .$$

Il punto da trattenere è che il tempo di risposta dipende dalla somma dei contributi dei due versi, quindi è sempre minore del tempo che la sola reazione diretta impiegherebbe. Un sistema vicino all'equilibrio risponde più in fretta di quanto si otterrebbe estrapolando la velocità iniziale di una reazione partita da zero.

## Perché un catalizzatore accorcia il transitorio {#catalizzatore}

Un catalizzatore moltiplica entrambe le costanti cinetiche per lo stesso fattore, quindi divide il tempo di rilassamento per quel fattore senza toccare la composizione finale.

L'effetto è quello che l'impianto di contatto sfrutta: fra un letto e il successivo il gas viene raffreddato, cioè perturbato, e la reazione deve riassestarsi nello spazio di pochi metri di letto catalitico. Senza catalizzatore il riassestamento richiederebbe chilometri di tubo.

Il quaderno riporta il conto per il primo letto. Con il catalizzatore di vanadio, il tempo di contatto necessario a portare il gas a un punto percentuale dall'equilibrio vale 0,9 secondi a 500 gradi. Senza catalizzatore, alla stessa temperatura, la reazione in fase omogenea richiederebbe circa quattro anni.

## Le perturbazioni veloci e quelle lente {#veloci}

Le perturbazioni si classificano in base al rapporto fra il tempo in cui vengono imposte e il tempo di rilassamento del sistema, e la classificazione decide quale descrizione usare.

Se la perturbazione è lenta rispetto al rilassamento, il sistema resta in equilibrio durante tutto il cambiamento, passando per una successione di stati di equilibrio. È il caso di un reattore la cui temperatura viene portata da 400 a 500 gradi in un'ora, con un tempo di rilassamento di un secondo.

Se la perturbazione è rapida, il sistema si trova fuori equilibrio e vi ritorna dopo. È il caso della compressione nell'esperienza della siringa, dove la compressione dura due secondi e il riassestamento, rallentato dal calore che il gas deve cedere al bagno, trenta.

Se i due tempi sono confrontabili, la descrizione richiede di integrare le equazioni cinetiche, e né la termodinamica né la cinetica da sole bastano. È la situazione in cui si trova un impianto durante un avviamento o un arresto, ed è la ragione per cui quelle manovre hanno procedure proprie.

## Il caso del reattore in continuo {#continuo}

Per un reattore attraversato da una corrente, il tempo che conta è quello di contatto, cioè il tempo che un elemento di fluido passa nella zona di reazione.

Il rapporto fra tempo di contatto e tempo di rilassamento determina quanto il gas all'uscita si avvicina all'equilibrio. Un rapporto di cinque porta al novantanove per cento del percorso verso l'equilibrio, un rapporto di uno al sessantatré per cento, un rapporto di 0,2 al diciotto.

Il modulo sull'azoto aggiunto al reattore mostra che cosa succede quando una perturbazione cambia quel rapporto. Aumentando la portata, il tempo di contatto cala, il rapporto peggiora e l'uscita si allontana dall'equilibrio, anche quando l'equilibrio stesso è migliorato.

Ingrid fa notare che questa è la ragione per cui nei reattori industriali si parla di conversione raggiunta invece che di conversione all'equilibrio, e per cui due impianti con la stessa chimica e tempi di contatto diversi producono rese diverse.

## Un criterio pratico {#criterio}

Il quaderno riassume in tre righe come affrontare una perturbazione su un impianto.

Si prevede il verso con il principio, in cinque secondi, per sapere se vale la pena di procedere.

Si calcola la nuova composizione di equilibrio, in cinque minuti, per sapere quanto si guadagna al massimo.

Si stima il tempo di riassestamento e lo si confronta con il tempo di contatto, per sapere quanto di quel massimo si otterrà davvero.

Il terzo passaggio è quello che distingue un calcolo di scuola da un calcolo di impianto, e nei casi raccontati in questo pianeta è quello che è stato saltato.

## Perché i transitori costano {#costano}

La stazione misura il costo dei transitori, e il numero è istruttivo.

Ogni volta che un impianto cambia condizioni di lavoro, il prodotto che esce durante il riassestamento è fuori specifica e va riciclato o declassato. L'impianto dell'ammoniaca registra in media quattordici cambi di condizioni al mese, ciascuno con un transitorio di quaranta minuti, per un totale di nove ore mensili di produzione fuori specifica.

Il conto in materia dà 3,0 tonnellate al mese di ammoniaca riciclata, cioè l'uno e tre per cento della produzione. Il riciclo costa energia, quindi l'uno e tre per cento in materia diventa quasi l'uno per cento sul consumo complessivo.

Il modo per ridurlo sta in due direzioni. La prima è ridurre il numero di cambi, raggruppandoli: l'impianto raccoglie oggi le richieste di modifica e le esegue in un'unica manovra settimanale, dove prima le eseguiva via via. La seconda è accorciare il transitorio, cosa che dipende dal tempo di contatto e dal volume dei circuiti, quindi dal progetto.

Ingrid annota nel quaderno che il transitorio è il costo che i calcoli di progetto trascurano sempre, perché nei calcoli l'impianto lavora in condizioni stazionarie e nella realtà ci arriva soltanto a tratti.

## Un conto di transitorio {#conto}

Il calcolo tipico serve a sapere quanto tempo l'impianto resta fuori specifica, e si fa in tre passaggi.

Si stima il tempo di rilassamento della reazione alle condizioni di lavoro, dalle costanti cinetiche o dal tempo di contatto necessario a raggiungere l'equilibrio.

Si stima il tempo di ricambio dei volumi, cioè il rapporto fra il volume del circuito e la portata volumetrica. Per l'impianto dell'ammoniaca, con un circuito di riciclo di dodici metri cubi e una portata di quattro metri cubi al minuto, vale tre minuti.

Si prende il maggiore dei due e lo si moltiplica per quattro o cinque, perché il transitorio si considera concluso quando lo scostamento è sceso sotto il due per cento, cioè dopo quattro costanti di tempo.

Per l'impianto dell'ammoniaca il tempo di rilassamento della reazione vale pochi secondi, e il ricambio dei volumi tre minuti: il transitorio è governato dai volumi, e dura circa dodici minuti per il solo reattore. I quaranta minuti registrati comprendono anche il circuito frigorifero e la colonna di condensazione, che hanno inerzie maggiori.

Il risultato generale è che nei grandi impianti il transitorio è quasi sempre governato dai volumi invece che dalla chimica, e questo è il motivo per cui i reattori di prova riassestano in secondi e gli impianti in ore.

## Domande {#esercizi}

::: esercizio Somma invece di rapporto [base]
Perché il tempo di rilassamento dipende dalla somma delle costanti cinetiche?
>>> soluzione
Perché quando il sistema è spostato dall'equilibrio entrambe le reazioni contribuiscono a riportarlo indietro, e i loro effetti si sommano. Il rapporto delle stesse costanti dà invece la costante di equilibrio.
:::

::: esercizio Lenta o rapida [medio]
Come si decide se una perturbazione vada trattata come lenta o come rapida?
>>> soluzione
Confrontando il tempo in cui viene imposta con il tempo di rilassamento del sistema: se è molto maggiore il sistema resta in equilibrio durante tutto il cambiamento, se è molto minore il sistema si trova fuori equilibrio e vi ritorna dopo.
:::

::: esercizio Il tempo di contatto [avanzato]
Un reattore ha un rapporto fra tempo di contatto e tempo di rilassamento pari a 1. Quanta parte del percorso verso l'equilibrio compie il gas?
>>> soluzione
Il sessantatré per cento, cioè $1 - e^{-1}$, perché lo scostamento dall'equilibrio decade in modo esponenziale con quella costante di tempo.
:::

::: esercizio I tre passaggi [medio]
Quali sono i tre passaggi per affrontare una perturbazione su un impianto, e quale viene saltato più spesso?
>>> soluzione
Prevedere il verso con il principio, calcolare la nuova composizione di equilibrio, stimare il tempo di riassestamento e confrontarlo con il tempo di contatto. Il terzo è quello che viene saltato.
:::
