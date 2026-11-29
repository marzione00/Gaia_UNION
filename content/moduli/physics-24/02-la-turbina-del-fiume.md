---
id: m02
titolo: La turbina del fiume
sottotitolo: Capitolo di campo alla centrale sul fiume, dove l'acqua che scende dalla valle fa girare un generatore, sul flusso magnetico e sulla legge di Faraday, sulla legge di Lenz che dà il verso alle correnti indotte, sulle correnti parassite, sull'autoinduzione, sui generatori di corrente alternata e sui trasformatori che cambiano la tensione
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:avamposto
concetti: flusso magnetico e legge di Faraday; legge di Lenz e correnti parassite; autoinduzione e trasformatori; generatori e corrente alternata; forze magnetiche sulle correnti
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Induzione ed equazioni di Maxwell», con la sezione su Faraday e il campo elettrico non conservativo
---
## La centrale di Dusol {#centrale}

L'avamposto Dusol sta a monte della colonia, dove il fiume esce da una stretta gola prima di allargarsi nella piana costiera. Una piccola diga devia una parte dell'acqua in un canale, che dopo un salto di qualche decina di metri attraversa una turbina e torna nel fiume. L'albero della turbina fa girare un generatore, e il generatore alimenta {{colonia}} giorno e notte. Thandiwe Mokoena porta Tommaso Rizzi nella sala macchine, dove il rumore dell'acqua copre le voci, e gli mostra l'interno di un generatore di scorta smontato: un cilindro di bobine di rame avvolte su un nucleo di lamierini di ferro, e dentro un rotore con grossi magneti.

Il generatore trasforma il moto in corrente. Per capire come, bisogna partire da una scoperta di Michael Faraday: un campo magnetico che cambia produce una corrente.

## Il flusso magnetico {#flusso}

Per una superficie piana di area $A$ in un campo uniforme $\vec B$, il flusso magnetico è

$$\Phi = BA\cos\theta,$$

dove $\theta$ è l'angolo che il campo forma con la normale alla superficie. Il flusso misura quante linee di campo attraversano la superficie: è massimo quando la superficie è perpendicolare al campo e nullo quando è parallela. Si misura in weber, un tesla per metro quadrato. Per una bobina di $N$ spire il flusso concatenato è $N$ volte quello di una spira.

## La legge di Faraday {#faraday}

Faraday trovò nel 1831 che in un circuito chiuso compare una corrente ogni volta che il flusso magnetico attraverso il circuito cambia, e soltanto mentre cambia. La forza elettromotrice indotta è uguale alla rapidità con cui varia il flusso, cambiata di segno:

$$\mathcal{E} = -\frac{\mathrm{d}\Phi}{\mathrm{d}t}.$$

Il flusso può cambiare in tre modi: perché cambia il campo, come quando si avvicina un magnete a una bobina; perché cambia l'area del circuito; perché cambia l'orientazione del circuito rispetto al campo, come in una bobina che ruota. Il risultato è lo stesso in tutti e tre i casi. Nel primo la forza elettromotrice nasce da un campo elettrico prodotto dal campo magnetico variabile, un campo le cui linee si chiudono su se stesse: un campo elettrico che, a differenza di quello delle cariche ferme, compie un lavoro diverso da zero lungo un percorso chiuso. Nel secondo e nel terzo nasce dalla forza di Lorentz sulle cariche del conduttore in moto.

## Il verso della corrente {#lenz}

Il segno meno della legge è la legge di Lenz, del 1834: la corrente indotta circola in modo da produrre un campo magnetico che si oppone alla variazione del flusso che l'ha generata. Se un magnete si avvicina a una bobina con il polo nord, la bobina diventa un magnete con il nord rivolto verso di lui e lo respinge; se il magnete si allontana, la bobina lo attira. In entrambi i casi chi muove il magnete deve compiere lavoro, e quel lavoro diventa l'energia della corrente indotta.

La legge di Lenz è una conseguenza della conservazione dell'energia. Se la corrente indotta favorisse la variazione del flusso, il magnete avvicinato verrebbe attirato, accelererebbe, indurrebbe una corrente maggiore, e si otterrebbe energia dal nulla.

## La sbarra sulle rotaie {#sbarra}

Un caso semplice mostra il bilancio. Una sbarra di lunghezza $L$ scorre con velocità $v$ su due rotaie collegate da un resistore $R$, in un campo $B$ perpendicolare al piano delle rotaie. L'area del circuito cresce di $Lv$ ogni secondo, e la forza elettromotrice vale

$$\mathcal{E} = BLv.$$

La corrente $I = BLv/R$ percorre la sbarra, che nel campo subisce la forza $ILB$, diretta contro il moto: la legge di Lenz frena la sbarra. Per mantenerla a velocità costante bisogna spingerla con la potenza $Fv = B^2L^2v^2/R$, che è esattamente la potenza $\mathcal{E}^2/R$ dissipata nel resistore. Il lavoro meccanico diventa energia elettrica, e l'energia elettrica calore. In un generatore la turbina fa la parte della mano che spinge la sbarra, e il carico della colonia quella del resistore: più energia chiede la colonia, più la turbina sente l'acqua resistere.

## Il generatore {#generatore}

Nel generatore una bobina di $N$ spire e area $A$ ruota con velocità angolare $\omega$ in un campo $B$, o, come nella centrale, i magneti ruotano davanti a bobine ferme: conta il moto relativo. Il flusso concatenato varia come $NBA\cos\omega t$, e la forza elettromotrice è

$$\mathcal{E}(t) = NBA\omega\,\sin\omega t.$$

È una tensione alternata, che cambia verso due volte a ogni giro. Il generatore di scorta ha bobine di 120 spire e 0,05 m², in un campo di 0,9 T, e ruota a 50 giri al secondo: la tensione ha un'ampiezza di $120 \cdot 0{,}9 \cdot 0{,}05 \cdot 2\pi \cdot 50 \approx 1700$ V. Le tensioni alternate si indicano di solito con il valore efficace, l'ampiezza divisa per $\sqrt2$, che dà in un resistore lo stesso riscaldamento di una tensione continua di quel valore: qui circa 1200 V.

## Tanti poli, pochi giri {#poli}

Il generatore principale della centrale gira molto più lentamente di quello di scorta: l'acqua del canale ha un salto modesto, e la turbina compie appena 250 giri al minuto. Per ottenere comunque una tensione a 50 cicli al secondo, il suo rotore porta dodici coppie di poli magnetici disposti a corona, nord e sud alternati. Ogni bobina dello statore vede passare davanti a sé dodici poli nord e dodici poli sud a ogni giro, e la sua tensione compie dodici cicli completi per giro. La frequenza è il prodotto del numero di coppie di poli per i giri al secondo: $12 \cdot 250/60 = 50$ Hz. Le turbine a vapore delle grandi centrali terrestri, che girano a tremila giri al minuto, hanno invece una sola coppia di poli.

::: esercizio I poli del generatore [base]
Quante coppie di poli servono a un generatore che gira a 150 giri al minuto per produrre 50 Hz?
>>> soluzione
$p = 50/(150/60) = 20$ coppie di poli.
:::

## Le correnti parassite {#parassite}

Tommaso chiede perché il nucleo delle bobine sia fatto di lamierini sottili, isolati l'uno dall'altro, invece che di un blocco di ferro. La risposta è nelle correnti parassite. Un blocco di metallo in un campo magnetico variabile è un insieme di infiniti circuiti chiusi, e la legge di Faraday vi induce correnti che girano all'interno del metallo e lo scaldano per effetto Joule. Dividendo il nucleo in lamierini sottili, separati da uno strato isolante, si interrompono i percorsi delle correnti, che restano piccole.

Le stesse correnti, altrove, sono utili. Un disco di metallo che ruota fra i poli di un magnete viene frenato dalle correnti che vi si inducono, senza contatto e senza usura: è il freno elettromagnetico dei treni e delle gru del porto. E le piastre a induzione della cucina della colonia scaldano le pentole facendo circolare correnti parassite nel loro fondo, con un campo che cambia decine di migliaia di volte al secondo.

## L'autoinduzione {#autoinduzione}

Una bobina percorsa da corrente produce un campo magnetico, e quindi un flusso attraverso le sue stesse spire. Se la corrente cambia, cambia il flusso, e nella bobina si induce una forza elettromotrice che si oppone alla variazione. Il flusso concatenato è proporzionale alla corrente, $N\Phi = LI$, e la costante $L$ è l'induttanza della bobina:

$$\mathcal{E} = -L\,\frac{\mathrm{d}I}{\mathrm{d}t}.$$

È il comportamento della bobina che il percorso aveva incontrato nei [circuiti](unit:physics-23), e ora ne ha la spiegazione. Per stabilire una corrente $I$ in una bobina occorre vincere quella forza elettromotrice, e il lavoro fatto resta immagazzinato nel campo magnetico come energia $\frac12 LI^2$.

## Il trasformatore {#trasformatore}

Due bobine avvolte sullo stesso nucleo di ferro condividono quasi tutto il flusso. Una tensione alternata applicata alla prima, il primario, produce un flusso variabile che attraversa anche la seconda, il secondario, e vi induce una tensione. Poiché ogni spira sente la stessa variazione di flusso, le tensioni stanno come i numeri di spire:

$$\frac{V_2}{V_1} = \frac{N_2}{N_1}.$$

In un trasformatore ideale la potenza si conserva, $V_1I_1 = V_2I_2$, e le correnti stanno nel rapporto inverso. All'uscita della centrale un trasformatore alza i 1200 V del generatore a 15 000 V per la linea che scende lungo la valle, e la corrente si riduce nella stessa proporzione, con perdite nei cavi più di cento volte minori. All'arrivo un altro trasformatore abbassa la tensione per la colonia. Il trasformatore funziona soltanto con correnti variabili: con una corrente continua il flusso resta fisso, e nel secondario non si induce nulla. È uno dei motivi per cui le reti elettriche della Terra, e quella della colonia, usano la corrente alternata.

## Riassunto {#riassunto}

Il flusso magnetico misura le linee di campo che attraversano una superficie. Quando il flusso attraverso un circuito cambia, nel circuito si induce una forza elettromotrice pari alla rapidità della variazione, con il verso che si oppone alla variazione stessa: sono le leggi di Faraday e di Lenz, e la seconda esprime la conservazione dell'energia. Una bobina che ruota in un campo produce una tensione alternata di ampiezza $NBA\omega$. Nei metalli massicci i campi variabili inducono correnti parassite, dannose nei nuclei e utili nei freni e nelle piastre a induzione. Una bobina si oppone alle variazioni della propria corrente con l'autoinduzione, e immagazzina l'energia $\frac12LI^2$. Il trasformatore cambia le tensioni alternate nel rapporto dei numeri di spire.

## Domande di controllo {#controllo}

::: esercizio Il flusso [base]
Una spira di 0,20 m² sta in un campo di 0,50 T, con la perpendicolare inclinata di 60° sul campo. Quanto vale il flusso?
>>> soluzione
$\Phi = 0{,}50 \cdot 0{,}20 \cdot \cos 60° = 0{,}050$ Wb.
:::

::: esercizio La sbarra [base]
Una sbarra di 0,50 m scorre a 4,0 m/s in un campo di 0,30 T. Quale forza elettromotrice si induce?
>>> soluzione
$\mathcal{E} = BLv = 0{,}30 \cdot 0{,}50 \cdot 4{,}0 = 0{,}60$ V.
:::

::: esercizio Il trasformatore [medio]
Un trasformatore ha 400 spire al primario e 20 000 al secondario. Con 230 V al primario, quale tensione dà il secondario? Se il secondario eroga 0,10 A, quale corrente assorbe il primario?
>>> soluzione
$V_2 = 230 \cdot 50 = 11\,500$ V. Conservando la potenza, $I_1 = 0{,}10 \cdot 50 = 5{,}0$ A.
:::

::: esercizio L'energia della bobina [medio]
Quanta energia immagazzina una bobina da 0,20 H percorsa da 10 A?
>>> soluzione
$U = \frac12 LI^2 = \frac12 \cdot 0{,}20 \cdot 100 = 10$ J.
:::
