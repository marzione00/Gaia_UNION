---
id: m02
titolo: Dalle moli alle masse, ai gas, alle soluzioni
sottotitolo: Come un'equazione bilanciata diventa una catena di calcoli, dalle moli di un reagente alle moli di un prodotto, e da queste a grammi, litri di gas alla pressione di {{pianeta}} e millilitri di soluzione, con le equazioni ioniche nette, nel laboratorio della stazione meteorologica
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: rapporti stechiometrici fra moli; calcoli fra masse; stechiometria con gas e soluzioni; equazioni ioniche nette; equazioni chimiche e bilanciamento
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 4-1, 4-2, 4-3 e 6-5; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitolo 1; Libro della galassia, capitolo «Stechiometria e reagente limitante», sezioni «Rapporti fra quantità chimiche», «Calcoli con le masse», «Gas e soluzioni nei calcoli» ed «Equazioni ioniche»
c-vm: 8.314*T/pPa*1000
---
## I palloni della stazione {#palloni}

La stazione meteorologica di {{pianeta}}, a qualche ora di cammino da {{colonia}}, lancia ogni giorno un pallone sonda riempito d'idrogeno. L'idrogeno si produce sul posto, scomponendo l'acqua con la corrente di un piccolo elettrolizzatore. Henrique Lacerda vi porta la classe e propone un problema concreto: quanta acqua serve per riempire un pallone? La domanda è concreta, perché l'acqua della stazione arriva dalla colonia una volta al mese, in taniche, e ogni litro usato per l'idrogeno è un litro sottratto alle altre necessità dei tecnici. Per rispondere bisogna attraversare tutta la catena della stechiometria: dalla reazione bilanciata alle moli, dalle moli ai grammi e ai litri.

## I rapporti fra moli {#rapporti}

L'equazione bilanciata dice in quali proporzioni le sostanze reagiscono, in molecole e quindi in moli. Per l'elettrolisi dell'acqua,

$$\mathrm{2\,H_2O \longrightarrow 2\,H_2 + O_2} ,$$

due moli d'acqua danno due moli d'idrogeno e una d'ossigeno. Ogni coppia di sostanze ha il suo rapporto stechiometrico: due moli d'idrogeno per due d'acqua, cioè uno a uno; una d'ossigeno per due d'acqua, cioè uno a due. Il rapporto si usa come un fattore di conversione: per sapere quante moli d'ossigeno si ottengono da 10,0 moli d'acqua si moltiplica per un mezzo, e si trovano 5,0 moli. Per il reattore di Sabatier, $\mathrm{CO_2 + 4\,H_2 \rightarrow CH_4 + 2\,H_2O}$, da 10,0 moli di anidride carbonica servono 40,0 moli d'idrogeno, e si ottengono 10,0 moli di metano e 20,0 d'acqua.

## La catena dei calcoli {#catena}

Quasi ogni problema di stechiometria segue la stessa catena in tre passi. Si trasforma la quantità data in moli; si usa il rapporto stechiometrico per passare alle moli della sostanza cercata; si trasformano queste nella grandezza richiesta. Le conversioni fra moli e altre grandezze sono sempre le stesse: per una massa si divide o si moltiplica per la massa molare; per un gas si usa l'equazione di stato; per una soluzione la molarità.

Un esempio con le masse. Quanto ossigeno serve per bruciare 100 grammi di metano, secondo $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}$? Primo passo: $100/16{,}04 \approx 6{,}23$ moli di metano. Secondo: il rapporto è due a uno, quindi servono 12,47 moli d'ossigeno. Terzo: $12{,}47 \times 32{,}00 \approx 399$ grammi. Servono quasi quattro volte la massa del metano: i coefficienti uguali o diversi non dicono nulla sulle masse, finché non si passa per le masse molari.

::: figura libro-mappa
{"w":652,"h":246,"items":[{"t":"rect","p":[14,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[14,40],[134,40],[134,92],[14,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[74.0,63.0],"s":"massa di A","c":"ax","size":12},{"t":"text","p":[74.0,80.0],"s":"g","c":"muted","size":10},{"t":"rect","p":[182,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[182,40],[302,40],[302,92],[182,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[242.0,63.0],"s":"moli di A","c":"ax","size":12},{"t":"text","p":[242.0,80.0],"s":"mol","c":"muted","size":10},{"t":"rect","p":[350,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[350,40],[470,40],[470,92],[350,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[410.0,63.0],"s":"moli di B","c":"ax","size":12},{"t":"text","p":[410.0,80.0],"s":"mol","c":"muted","size":10},{"t":"rect","p":[518,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[518,40],[638,40],[638,92],[518,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[578.0,63.0],"s":"massa di B","c":"ax","size":12},{"t":"text","p":[578.0,80.0],"s":"g","c":"muted","size":10},{"t":"arrow","p":[138,66,178,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[158.0,30],"s":"/ M(A)","c":"force","size":12},{"t":"arrow","p":[306,66,346,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[326.0,30],"s":"× b/a","c":"force","size":12},{"t":"arrow","p":[474,66,514,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[494.0,30],"s":"× M(B)","c":"force","size":12},{"t":"rect","p":[92,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[92,150],[242,150],[242,202],[92,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[167.0,173.0],"s":"soluzione di A","c":"ax","size":12},{"t":"text","p":[167.0,190.0],"s":"volume e concentrazione","c":"muted","size":10},{"t":"rect","p":[272,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[272,150],[422,150],[422,202],[272,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[347.0,173.0],"s":"gas A","c":"ax","size":12},{"t":"text","p":[347.0,190.0],"s":"volume, T e P","c":"muted","size":10},{"t":"arrow","p":[172,148,212,96],"c":"force","w":2,"head":8},{"t":"text","p":[158,124],"s":"n = cV","c":"force","size":11,"a":"end"},{"t":"arrow","p":[342,148,278,96],"c":"force","w":2,"head":8},{"t":"text","p":[348,124],"s":"n = PV/RT","c":"force","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"a e b: coefficienti di A e di B nell'equazione bilanciata","c":"muted","size":11}]}
---
Il percorso dei calcoli stechiometrici. Le masse si convertono in moli con le masse molari, i volumi di soluzioni con la molarità, i volumi di gas con l'equazione di stato; il passaggio da una sostanza all'altra avviene sempre in moli, con il rapporto dei coefficienti.
:::

## I gas {#gas}

Quando un reagente o un prodotto è un gas, il terzo passo usa l'equazione di stato, $V = nRT/P$. Le condizioni contano. All'aperto su {{pianeta}}, con circa {{pBar|1}} bar e {{Tc|0}} gradi, una mole di gas occupa circa {{vm|1}} litri; nella colonia, a un bar e alla stessa temperatura, circa 24,4.

Il pallone della stazione deve contenere due metri cubi d'idrogeno alla pressione e alla temperatura dell'aria esterna. Le moli sono

$$n = \frac{PV}{RT} = \frac{2{,}66\cdot10^{5} \times 2{,}0}{8{,}314 \times 293} \approx 218\ \text{mol} .$$

Il rapporto uno a uno fra idrogeno e acqua dice che servono 218 moli d'acqua, cioè $218 \times 18{,}02 \approx 3{,}9$ chilogrammi: poco meno di quattro litri d'acqua per un pallone. L'elettrolisi produce anche 109 moli d'ossigeno, che la stazione conserva in bombola per le tute.

## Le soluzioni {#soluzioni}

Quando un reagente è in soluzione, il primo o il terzo passo usa la molarità: $n = cV$. Il laboratorio della stazione neutralizza le soluzioni acide di scarto con idrossido di sodio. Per 25,0 millilitri di acido solforico 0,100 M, secondo $\mathrm{H_2SO_4 + 2\,NaOH \rightarrow Na_2SO_4 + 2\,H_2O}$: le moli d'acido sono $0{,}100 \times 0{,}0250 = 2{,}50\cdot10^{-3}$; quelle di idrossido il doppio, $5{,}00\cdot10^{-3}$; con idrossido 0,150 M servono $5{,}00\cdot10^{-3}/0{,}150 \approx 0{,}0333$ litri, cioè 33,3 millilitri. Il fattore due dell'equazione è il punto in cui si sbaglia più spesso: l'acido solforico ha due idrogeni da cedere.

## Un esempio con tre conversioni {#esempio}

Lo stesso schema regge anche quando i passaggi sono di tipi diversi. Il laboratorio della stazione prepara a volte idrogeno in piccole quantità sciogliendo zinco in acido cloridrico, secondo $\mathrm{Zn + 2\,HCl \rightarrow ZnCl_2 + H_2}$. Con 5,0 grammi di zinco, massa molare 65,38, si hanno 0,0765 moli. Servono il doppio di moli d'acido, 0,153, che con acido 2,0 M occupano 76,5 millilitri. Si ottengono 0,0765 moli d'idrogeno, che all'aria della stazione occupano circa 0,70 litri, e in una stanza a un bar circa 1,9. Tre conversioni diverse, da una massa a un volume di soluzione e a un volume di gas, passano tutte per lo stesso numero, le moli di zinco.

## Quando un reagente è impuro {#purezza}

I reagenti veri contengono impurità. Il calcare che la colonia scalda per produrre ossido di calcio, $\mathrm{CaCO_3 \rightarrow CaO + CO_2}$, contiene circa il 92 per cento di carbonato di calcio; il resto è sabbia e argilla, che non reagiscono. Da dieci grammi di calcare si ottengono quindi le moli di 9,2 grammi di carbonato, 0,0919, e altrettante moli di anidride carbonica, circa 4,0 grammi, invece dei 4,4 che darebbe il carbonato puro. Prima di ogni calcolo conviene chiedersi quale parte del materiale pesato partecipa davvero alla reazione: la purezza si applica al primo passo della catena, quando si trasforma la massa in moli.

## Le cifre significative {#cifre}

Un'ultima avvertenza riguarda la precisione dei risultati. Un calcolo stechiometrico non può essere più preciso dei dati da cui parte. Se la massa di metano è nota con tre cifre, 100 grammi, il risultato si scrive con tre cifre, 399 grammi, anche se la calcolatrice mostra 399,0025. Le masse molari delle tabelle, note con quattro o cinque cifre, limitano di rado la precisione; la limitano le misure di laboratorio, le bilance, le pipette e i manometri. Nei moduli, i risultati intermedi si tengono con una cifra in più, e si arrotonda soltanto alla fine.

## Le moli come valuta {#valuta}

Henrique propone agli studenti un'immagine per ricordare la catena. Le moli sono come la valuta di un mercato in cui ogni sostanza ha il suo cambio: la massa molare per i grammi, il volume molare per i litri di gas, la molarità per i litri di soluzione. Per passare dai grammi di una sostanza ai litri di un'altra si passa sempre per la valuta comune, evitando il cambio diretto, e il rapporto stechiometrico è il tasso di cambio fra le moli delle due sostanze. Scrivere le unità a ogni passaggio, e semplificarle come frazioni, è il modo più sicuro per evitare errori. Se alla fine restano grammi quando si cercavano litri, la catena ha un anello mancante.

## Dalla stazione alla colonia {#colonia}

Gli stessi conti, su scala più grande, decidono la vita della colonia. Trecento persone respirano ogni giorno circa 250 chilogrammi d'ossigeno, cioè circa 7900 moli. Per ottenerle con l'elettrolisi servono il doppio di moli d'acqua, circa 15 800, cioè circa 284 chilogrammi d'acqua al giorno; e l'elettrolisi libera insieme circa 32 chilogrammi d'idrogeno, che vanno al reattore di Sabatier. Il modulo successivo segue quell'idrogeno attraverso il reattore e mostra che cosa accade quando i reagenti non arrivano nelle proporzioni giuste.

## Le equazioni ioniche nette {#ioniche}

Molte reazioni in soluzione coinvolgono soltanto alcuni degli ioni presenti. Mescolando nitrato d'argento e cloruro di sodio, si forma cloruro d'argento solido, mentre gli ioni sodio e nitrato restano in soluzione come prima. L'equazione completa,

$$\mathrm{AgNO_3(aq) + NaCl(aq) \longrightarrow AgCl(s) + Na{}NO_3(aq)} ,$$

si può riscrivere separando gli elettroliti forti nei loro ioni, e togliendo gli ioni che compaiono uguali da entrambe le parti, detti ioni spettatori. Resta l'equazione ionica netta:

$$\mathrm{Ag^+(aq) + Cl^-(aq) \longrightarrow AgCl(s)} .$$

L'equazione netta mostra ciò che accade davvero, e vale per qualunque sale d'argento solubile e qualunque cloruro solubile. Anche le neutralizzazioni fra acidi e basi forti hanno la stessa equazione netta, $\mathrm{H^+ + OH^- \rightarrow H_2O}$. Un'equazione ionica netta è bilanciata quando sono bilanciati sia gli atomi sia le cariche.

## Un controllo con le masse {#controllo}

Henrique chiude con un controllo che ogni studente deve fare. Nella catena dei calcoli, alla fine, la massa totale dei prodotti calcolati deve uguagliare quella dei reagenti consumati. Nell'esempio del metano: 100 grammi di metano più 399 d'ossigeno fanno 499; i prodotti sono $6{,}23 \times 44{,}01 \approx 274$ grammi di anidride carbonica e $12{,}47 \times 18{,}02 \approx 225$ d'acqua, 499 in tutto. Se il conto non torna, c'è un errore nei coefficienti o nelle masse molari. Il controllo richiede pochi secondi e scopre la maggior parte degli sbagli, compreso il più comune, un coefficiente dimenticato.

## Che cosa ricordare {#ricordare}

I calcoli stechiometrici passano sempre per le moli. I coefficienti dell'equazione bilanciata danno i rapporti fra moli; le masse molari, l'equazione di stato e la molarità collegano le moli a grammi, litri di gas e volumi di soluzione. Le equazioni ioniche nette mostrano soltanto le specie che reagiscono, e vanno bilanciate per atomi e per cariche. Le impurità si tolgono al primo passo, e la precisione del risultato è quella dei dati di partenza.

## Domande {#esercizi}

::: esercizio L'ossigeno dell'elettrolisi [medio]
Quanti grammi d'ossigeno si ottengono dall'elettrolisi di un chilogrammo d'acqua?
>>> soluzione
Un chilogrammo d'acqua sono $1000/18{,}02 \approx 55{,}5$ moli, che danno 27,8 moli d'ossigeno, cioè circa 888 grammi.
:::

::: esercizio L'anidride carbonica del metano [medio]
Quanti metri cubi di anidride carbonica, alla pressione e alla temperatura dell'aria di {{pianeta}}, consuma il reattore per produrre un chilogrammo di metano?
>>> soluzione
Un chilogrammo di metano sono $1000/16{,}04 \approx 62{,}3$ moli, e servono altrettante moli di anidride carbonica: $V = 62{,}3 \times 8{,}314 \times 293/2{,}66\cdot10^5 \approx 0{,}57$ metri cubi.
:::
