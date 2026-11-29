---
id: m04
titolo: L'inerzia dell'acqua
sottotitolo: Analogia raccontata alla presa d'acqua della sorgente, dove un lungo tubo porta l'acqua alle serre e una valvola chiusa troppo in fretta fa tremare la condotta, per capire l'autoinduzione come un'inerzia della corrente, l'energia immagazzinata nel campo magnetico, la scintilla che scocca aprendo un circuito e la legge di Lenz
tipo: analogia
livello: base
minuti: 25
luogo: raro:sorgente
concetti: autoinduzione e trasformatori; legge di Lenz e correnti parassite; flusso magnetico e legge di Faraday; generatori e corrente alternata
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Induzione ed equazioni di Maxwell»
---
## Il colpo nella condotta {#colpo}

La sorgente Peos sgorga da una parete di roccia a monte della colonia, e una condotta lunga due chilometri porta la sua acqua fino alle serre di Rine. Alla presa c'è una valvola, e Tommaso Rizzi, mandato a chiuderla per una riparazione, la gira di colpo. Dalla condotta arriva un colpo sordo, come una martellata, e il tubo vibra per qualche secondo. Thandiwe Mokoena, che lo aspettava più a valle, gli spiega alla radio che ha appena provocato un colpo d'ariete, e che quel colpo è il modo migliore per capire che cosa faccia una bobina in un circuito.

## La corrente d'acqua ha inerzia {#inerzia}

Nella condotta scorrono tonnellate d'acqua. Per metterle in moto, quando si apre la valvola, la pressione della sorgente deve accelerarle, e ci vuole tempo: la portata cresce gradualmente, finché l'attrito dei tubi equilibra la spinta. Per fermarle, quando si chiude la valvola, bisogna toglier loro tutta la quantità di moto. Se la valvola si chiude in un attimo, la colonna d'acqua che arriva preme contro la valvola chiusa, e la pressione sale bruscamente, abbastanza da far vibrare il tubo o, nei casi peggiori, da romperlo.

Una bobina in un circuito si comporta allo stesso modo. Nell'analogia la corrente corrisponde alla portata d'acqua, la tensione alla differenza di pressione e l'induttanza della bobina alla massa dell'acqua nel tubo. Una bobina si oppone alle variazioni della corrente con una tensione $L\,\mathrm{d}I/\mathrm{d}t$, come una massa si oppone alle variazioni di velocità con una forza $m\,\mathrm{d}v/\mathrm{d}t$. Quando si chiude un circuito con una bobina, la corrente cresce gradualmente; quando lo si apre, la corrente tenta di continuare.

## La scintilla dell'interruttore {#scintilla}

Il colpo d'ariete ha un gemello elettrico. Se si apre bruscamente un interruttore su un circuito con una grossa bobina, la corrente deve passare in un istante da un valore finito a zero. La rapidità della variazione è enorme, e la tensione $L\,\mathrm{d}I/\mathrm{d}t$ che la bobina produce per opporsi sale fino a migliaia di volt: abbastanza da far scoccare una scintilla fra i contatti dell'interruttore che si separano. È per questo che i motori e i relè hanno spesso un diodo o un piccolo circuito in parallelo, che offre alla corrente una via d'uscita graduale, come le condotte hanno valvole a chiusura lenta e serbatoi d'espansione che assorbono il colpo.

## L'energia nel campo {#energia}

L'acqua in moto nella condotta possiede un'energia cinetica, $\frac12mv^2$, che si libera nel colpo d'ariete. La bobina percorsa da corrente possiede un'energia $\frac12LI^2$, che sta nel campo magnetico intorno alle spire. Nella scintilla dell'interruttore si libera proprio quell'energia. Le due formule hanno la stessa forma perché descrivono lo stesso comportamento: in entrambi i casi l'energia si accumula mentre la grandezza in moto cresce, e torna indietro quando la si ferma.

## Lenz come inerzia {#lenz}

L'analogia aiuta anche a ricordare la legge di Lenz. La corrente indotta si oppone alla variazione del flusso che la genera, come l'acqua si oppone alle variazioni della sua portata. Una bobina in cui il flusso magnetico sta crescendo produce una corrente che lo fa crescere più lentamente; una bobina in cui il flusso sta calando ne produce una che lo sostiene. Il flusso magnetico ha, in un certo senso, inerzia: tende a mantenere il valore che aveva.

## Il generatore e la turbina {#turbina}

Più a valle la condotta passa attraverso una piccola turbina, che alimenta le pompe delle serre. La turbina è l'analogo di un generatore: l'acqua che scende sotto pressione cede energia alle pale, come le cariche che attraversano un carico cedono energia al circuito. Se il generatore deve alimentare un carico maggiore, la corrente indotta frena di più il rotore, e la turbina sente l'acqua opporsi di più: è di nuovo la legge di Lenz, che trasforma ogni richiesta d'energia elettrica in una resistenza meccanica.

## Il trasformatore come leva {#leva}

Thandiwe estende l'immagine al trasformatore della centrale. Due condotte che si scambiano energia attraverso una turbina e una pompa montate sullo stesso albero si comportano come primario e secondario: una condotta con molta acqua a bassa pressione può far girare la turbina, e la pompa sullo stesso albero spingere poca acqua ad alta pressione in un'altra condotta. La potenza, prodotto della portata per la pressione, resta quasi la stessa nelle due condotte, meno le perdite. Nel trasformatore di {{colonia}} il ruolo dell'albero comune è svolto dal flusso magnetico nel nucleo di ferro, condiviso dalle due bobine: dal lato con poche spire passa molta corrente a bassa tensione, dal lato con molte spire poca corrente ad alta tensione, e la potenza è quasi la stessa. Come una leva scambia forza con spostamento, il trasformatore scambia corrente con tensione.

::: esercizio La leva elettrica [base]
Un trasformatore riceve 20 A a 1200 V e li trasforma a 15 000 V. Quale corrente esce dal secondario, trascurando le perdite?
>>> soluzione
$I_2 = 20 \cdot 1200/15\,000 = 1{,}6$ A.
:::

## Dove l'analogia si ferma {#limiti}

L'acqua è fatta di materia, e la sua inerzia è quella della sua massa. L'inerzia della corrente in una bobina viene invece dal campo magnetico che la corrente produce intorno alle spire, e la massa degli elettroni vi ha una parte trascurabile. Un filo rettilineo ha un'induttanza piccola; lo stesso filo avvolto in tante spire intorno a un nucleo di ferro ne ha una grandissima, perché le spire condividono il campo. Nessuna condotta d'acqua diventa più pesante avvolgendola su se stessa.

Il colpo d'ariete, poi, si propaga lungo il tubo come un'onda di pressione, alla velocità del suono nell'acqua. Il campo di una bobina cambia nello stesso istante in tutte le spire, finché la bobina è piccola rispetto alla lunghezza d'onda dei segnali. E l'analogia trascura le cariche: nell'acqua non c'è niente che corrisponda alla repulsione fra elettroni né ai campi elettrici che guidano la corrente lungo i fili.

## Riassunto {#riassunto}

Una bobina si comporta come l'acqua in una lunga condotta: la corrente cresce e cala gradualmente, come la portata, perché la bobina si oppone alle sue variazioni con una tensione $L\,\mathrm{d}I/\mathrm{d}t$, analoga alla forza d'inerzia $m\,\mathrm{d}v/\mathrm{d}t$. Interrompere bruscamente la corrente produce una sovratensione e una scintilla, come chiudere di colpo una valvola produce un colpo d'ariete. L'energia $\frac12LI^2$ della bobina corrisponde all'energia cinetica dell'acqua. La legge di Lenz si legge come un'inerzia del flusso. L'analogia si ferma perché l'inerzia della bobina viene dal campo magnetico, cresce avvolgendo il filo in spire e non dipende dalla massa delle cariche.

## Domande di controllo {#controllo}

::: esercizio La sovratensione [base]
Una corrente di 2,0 A in una bobina da 0,50 H viene interrotta in 1,0 ms. Quale tensione media produce la bobina?
>>> soluzione
$V = L\,\Delta I/\Delta t = 0{,}50 \cdot 2{,}0/0{,}001 = 1000$ V.
:::

::: esercizio La chiusura lenta [base]
Perché una valvola a chiusura lenta evita il colpo d'ariete, e qual è l'analogo elettrico?
>>> soluzione
Riduce la rapidità con cui cambia la portata, e quindi la sovrapressione. In un circuito, far calare la corrente in un tempo più lungo riduce la tensione $L\,\mathrm{d}I/\mathrm{d}t$: è il ruolo del diodo in parallelo alla bobina.
:::

::: esercizio L'energia della bobina [medio]
Quanta energia libera la bobina dell'esercizio precedente, e dove finisce se l'interruttore fa una scintilla?
>>> soluzione
$\frac12 \cdot 0{,}50 \cdot 2{,}0^2 = 1{,}0$ J, che si dissipa nella scintilla come luce, suono e calore e in parte consuma i contatti.
:::
