---
id: m02
titolo: La legge che lega velocità e concentrazioni
sottotitolo: La teoria degli urti, la legge cinetica con la sua costante e i suoi ordini, il metodo delle velocità iniziali con cui si determinano gli esponenti, e il motivo per cui gli ordini non si leggono nei coefficienti dell'equazione, raccontati nella stazione di ricerca di {{pianeta}}
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: teoria degli urti; legge cinetica; costante di velocità; ordine di reazione; metodo delle velocità iniziali; fattori che cambiano la velocità; misura della velocità
fonti: M. Trautz, Das Gesetz der Reaktionsgeschwindigkeit, Zeitschrift für anorganische und allgemeine Chemie 96 (1916) 1-28; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 17B e 18A; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 2; Libro della galassia, capitolo «Velocità di reazione», sezioni «La teoria degli urti», «La legge cinetica» e «Il metodo delle velocità iniziali»
---
## La stazione {#stazione}

La stazione di ricerca di {{pianeta}}, a tre ore di rover dalla colonia, ha il banco cinetico: quattro reattori piccoli, termostatati, ciascuno con il suo spettrofotometro. Anjali Raghunathan ci porta la classe di Rasmus Thorvald per la lezione che, dice, separa chi sa misurare una velocità da chi sa prevederla.

«Il capitolo precedente vi ha insegnato a misurare quanto in fretta una reazione procede in un certo istante. Oggi la domanda è: se raddoppio la concentrazione di un reagente, che cosa succede alla velocità?»

## Gli urti {#urti}

La risposta comincia da un'immagine. Perché due molecole reagiscano devono incontrarsi: la teoria degli urti, sviluppata all'inizio del Novecento, costruisce la cinetica su questa idea semplice. Il numero di incontri per secondo in un volume dato cresce con il numero di particelle presenti, e quindi con le concentrazioni.

Non tutti gli urti producono una reazione, e la teoria lo riconosce con due condizioni. La prima è l'energia: l'urto deve essere abbastanza violento da rompere i legami che vanno rotti, e la frazione di urti abbastanza energici dipende fortemente dalla temperatura, come mostrerà il capitolo successivo. La seconda è l'orientamento: molte molecole reagiscono soltanto se si incontrano dalla parte giusta, e un urto ben energico ma mal diretto rimbalza senza conseguenze.

La velocità risulta quindi il prodotto di tre fattori: quanti urti avvengono, quale frazione ha energia sufficiente, quale frazione ha l'orientamento giusto. Il primo dipende dalle concentrazioni, gli altri due dalla temperatura e dalla forma delle molecole, che a temperatura costante restano fissi. È da qui che nasce la forma della legge cinetica.

## La legge cinetica {#legge}

Per molte reazioni, a temperatura costante, la velocità è proporzionale al prodotto delle concentrazioni dei reagenti, ciascuna elevata a una potenza:

$$v = k\,[\mathrm{A}]^m [\mathrm{B}]^n .$$

La costante $k$ si chiama costante di velocità e dipende dalla reazione e dalla temperatura; gli esponenti $m$ e $n$ sono gli ordini di reazione rispetto ad A e a B, e la loro somma è l'ordine complessivo.

Anjali scrive alla lavagna l'avvertimento che ripete a ogni corso: gli ordini si determinano sperimentalmente, e in generale sono diversi dai coefficienti dell'equazione bilanciata. La reazione fra idrogeno e iodio, $\mathrm{H_2 + I_2 \rightarrow 2\,HI}$, ha legge cinetica $v = k[\mathrm{H_2}][\mathrm{I_2}]$, con gli esponenti uguali ai coefficienti; quella fra idrogeno e bromo, scritta allo stesso modo, ha una legge cinetica complicata, con un esponente un mezzo e un termine al denominatore. Le due equazioni si somigliano, i loro meccanismi sono diversi, e la cinetica lo rivela.

## Le unità della costante {#unita}

Le unità di $k$ dipendono dall'ordine complessivo, perché la velocità ha sempre le unità di moli per litro al secondo.

| Ordine complessivo | Unità di $k$ |
|---|---|
| zero | mol L⁻¹ s⁻¹ |
| primo | s⁻¹ |
| secondo | L mol⁻¹ s⁻¹ |
| terzo | L² mol⁻² s⁻¹ |

Gli studenti notano la conseguenza pratica: leggendo le unità di una costante di velocità su una tabella si conosce subito l'ordine della reazione, senza bisogno di altro. È anche un controllo rapido di un calcolo, perché un risultato con le unità sbagliate segnala un ordine sbagliato.

## Il metodo delle velocità iniziali {#iniziali}

Gli ordini si determinano con una serie di prove in cui si cambia una concentrazione per volta e si misura la velocità iniziale. Anjali ne mostra una, fatta sul banco la settimana prima, su una reazione fra due soluzioni che la colonia usa per i trattamenti dei metalli.

| Prova | $[\mathrm{A}]_0$ (mol L⁻¹) | $[\mathrm{B}]_0$ (mol L⁻¹) | $v_0$ (mol L⁻¹ s⁻¹) |
|---|---|---|---|
| 1 | 0,100 | 0,100 | $2{,}0 \times 10^{-4}$ |
| 2 | 0,200 | 0,100 | $4{,}0 \times 10^{-4}$ |
| 3 | 0,100 | 0,200 | $8{,}0 \times 10^{-4}$ |
| 4 | 0,200 | 0,200 | $1{,}6 \times 10^{-3}$ |

Il confronto fra la prima e la seconda prova isola A, perché B è uguale: raddoppiando A la velocità raddoppia, quindi l'ordine rispetto ad A è uno. Il confronto fra la prima e la terza isola B: raddoppiando B la velocità quadruplica, quindi l'ordine rispetto a B è due. La legge cinetica è

$$v = k\,[\mathrm{A}][\mathrm{B}]^2 ,$$

di ordine complessivo tre, e la quarta prova serve da verifica: raddoppiando entrambe le concentrazioni la velocità dovrebbe crescere di otto volte, e cresce di otto.

La costante si ricava da una qualunque riga: $k = v_0/([\mathrm{A}][\mathrm{B}]^2) = 2{,}0 \times 10^{-4}/(0{,}100 \times 0{,}0100) = 0{,}20$ litri al quadrato per mole al quadrato al secondo, con le unità del terzo ordine, come doveva essere.

## Quando il rapporto non è intero {#intero}

Rasmus chiede che cosa succede se, raddoppiando una concentrazione, la velocità cresce di una volta e mezzo invece che di due o di quattro. Anjali risponde che allora l'ordine è frazionario, e si ricava con i logaritmi:

$$m = \frac{\ln(v_2/v_1)}{\ln([\mathrm{A}]_2/[\mathrm{A}]_1)} .$$

Con un rapporto di velocità di 1,5 e un rapporto di concentrazioni di 2, l'ordine vale $\ln 1{,}5/\ln 2 \approx 0{,}58$, cioè circa un mezzo. Gli ordini frazionari sono comuni nelle reazioni a catena e in quelle catalizzate su una superficie, e sono un indizio prezioso sul meccanismo.

## Perché gli ordini differiscono dai coefficienti {#perche}

La ragione sta nei meccanismi, che il capitolo successivo tratterà. Una reazione complessiva avviene quasi sempre in più passaggi elementari, e la velocità dell'insieme la detta il passaggio più lento: gli ordini riflettono quel passaggio e le specie che vi partecipano, mentre i coefficienti dell'equazione complessiva riflettono il bilancio degli atomi.

Soltanto per un passaggio elementare, cioè per una reazione che avviene davvero in un solo urto, gli ordini coincidono con i coefficienti. È la ragione per cui un chimico che vede una legge cinetica con ordini uguali ai coefficienti sospetta un passaggio unico, e uno che vede un ordine zero o frazionario sa che il meccanismo è articolato.

## Le reazioni di ordine zero {#zero}

Un caso merita attenzione, perché sembra assurdo e invece è comune. Un ordine zero rispetto a una sostanza significa che la velocità resta la stessa al variare della sua concentrazione. La sostanza c'è e reagisce, e aggiungerne altra lascia il ritmo immutato.

Accade quando il passaggio lento riguarda qualcos'altro. Nelle reazioni catalizzate su una superficie, quando il catalizzatore è saturo, ogni sito attivo è già occupato e la velocità dipende dal numero di siti invece che dalla concentrazione del reagente: aggiungere reagente mette altre molecole in coda. Lo stesso accade nelle reazioni avviate dalla luce, dove la velocità dipende dai fotoni assorbiti, e in molte reazioni catalizzate dagli enzimi quando il substrato è abbondante.

Anjali mostra il caso che riguarda la colonia. Il reattore lento ha un catalizzatore solido, e a concentrazioni alte la sua velocità smette di crescere: il registro dei tempi mostra undici giorni per ciclo con la concentrazione di partenza raddoppiata rispetto al progetto, e undici giorni anche con quella di progetto. Chi avesse cercato di accelerarlo caricando più reagente avrebbe sprecato materia prima senza guadagnare un'ora.

## La verifica di una legge cinetica {#verifica}

Determinati gli ordini, la legge va verificata su una prova che non è servita a ricavarla. È quello che Anjali fa con la quarta riga della tabella, e il principio vale in generale: una legge ricavata da tre misure e verificata su una quarta è molto più solida di una legge ricavata da quattro misure.

Il secondo controllo è la costanza di $k$. Calcolata riga per riga, la costante deve risultare uguale entro l'errore sperimentale; se cresce o cala in modo sistematico al crescere di una concentrazione, la legge scelta è sbagliata, e di solito manca un ordine o il termine di un prodotto che rallenta la reazione. Nel banco della stazione le quattro righe danno 0,20, 0,20, 0,20 e 0,20 litri al quadrato per mole al quadrato al secondo, e quella colonna di numeri uguali vale come conferma.

## Che cosa serve ricordare {#ricordare}

La velocità nasce dagli urti efficaci, cioè abbastanza energici e ben orientati. La legge cinetica lega la velocità alle concentrazioni con una costante e con esponenti sperimentali. Le unità della costante rivelano l'ordine complessivo. Il metodo delle velocità iniziali determina gli ordini cambiando una concentrazione per volta. Gli ordini coincidono con i coefficienti soltanto nei passaggi elementari.

## Il caso dei prodotti che rallentano {#prodotti}

C'è un'ultima complicazione che il banco incontra spesso. In alcune reazioni la velocità cala più in fretta di quanto il consumo dei reagenti giustifichi, perché un prodotto rallenta la reazione, occupando il catalizzatore o riformando i reagenti. La legge cinetica, allora, contiene la concentrazione di un prodotto con un esponente negativo, oppure al denominatore.

Il metodo delle velocità iniziali è immune a questo problema, ed è la ragione principale per cui si usa: all'istante zero i prodotti non ci sono ancora, e la velocità misurata riguarda soltanto i reagenti che si sono messi nel recipiente. Se invece si ricava la legge da una curva seguita fino alla fine, l'effetto dei prodotti si mescola a quello dei reagenti, e gli ordini che ne escono sono apparenti.

Il controllo è semplice: si ripete una prova aggiungendo fin dall'inizio una piccola quantità del prodotto. Se la velocità iniziale cala, il prodotto rallenta la reazione, e la legge cinetica deve contenerlo.

## Domande {#esercizi}

::: esercizio Gli ordini dalle prove [medio]
Tre prove con velocità iniziali: con A 0,10 e B 0,10 la velocità è $1{,}0 \times 10^{-3}$; con A 0,20 e B 0,10 è $2{,}0 \times 10^{-3}$; con A 0,10 e B 0,20 è $1{,}0 \times 10^{-3}$. Qual è la legge cinetica?
>>> soluzione
L'ordine rispetto ad A è uno, quello rispetto a B è zero: $v = k[\mathrm{A}]$, con $k = 1{,}0 \times 10^{-2}$ al secondo.
:::

::: esercizio Le unità [medio]
Una costante di velocità vale $3{,}5 \times 10^{-2}$ litri per mole al secondo. Qual è l'ordine complessivo della reazione? Quanto vale la velocità con tutte le concentrazioni a 0,50 moli per litro, se gli ordini sono uno e uno?
>>> soluzione
L'ordine complessivo è due. La velocità è $3{,}5 \times 10^{-2} \times 0{,}50 \times 0{,}50 = 8{,}8 \times 10^{-3}$ moli per litro al secondo.
:::
