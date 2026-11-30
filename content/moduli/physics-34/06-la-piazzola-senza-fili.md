---
id: m06
titolo: La piazzola senza fili
sottotitolo: Stima fatta sull'orlo del cratere di Savel, dove la colonia vuole ricaricare i rover con due bobine affacciate attraverso la polvere invece che con prese e spine, per stimare con ordini di grandezza la mutua induttanza fra le bobine, la tensione indotta, la frequenza da usare, il condensatore che compensa la bobina e il campo a cui è esposto chi passa vicino durante la carica
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: mutua induttanza e trasformatori; legge di Faraday; risonanza e fattore di qualità; corrente alternata e impedenza
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Legge di Faraday e legge di Lenz», «L'energia del campo magnetico», «Smorzamento e risonanza» e «Corrente alternata e potenza»
---
## La polvere nelle prese {#polvere}

Il cratere di Savel è una conca larga qualche chilometro, scavata da un meteorite caduto in tempi recenti per la geologia, con l'orlo coperto di blocchi scuri. Sul lato rivolto alla colonia, {{colonia}} vi ha installato i pannelli solari che alimentano i rover delle miniere. I rover si ricaricano con una spina, ma la regolite del pianeta senz'aria è una polvere finissima, carica di elettricità statica, che si attacca a tutto: i contatti si sporcano, si consumano e a volte non chiudono il circuito. Duccio Vannini propone di sostituirli con piazzole a induzione, come quelle che sulla Terra caricano alcune automobili elettriche: una bobina sepolta sotto la piazzola, una seconda bobina sotto il rover, nessun contatto. Matilde Rovelli lo aiuta a stimare se l'idea regge.

## Le due bobine {#bobine}

Duccio immagina due bobine piatte uguali, di 40 centimetri di raggio, con dieci spire ciascuna, una sopra l'altra a 20 centimetri di distanza: lo spazio fra la piazzola e il fondo del rover. Una corrente alternata $I_1$ nella bobina della piazzola produce un campo che attraversa anche la bobina del rover. Il rapporto fra il flusso concatenato con la seconda bobina e la corrente nella prima si chiama **mutua induttanza**, $M$, e la forza elettromotrice indotta nella seconda vale $-M\,dI_1/dt$.

Per stimare $M$, Matilde usa il campo sull'asse della prima bobina, alla distanza della seconda,

$$B \approx \frac{\mu_0 N_1 I_1 a^2}{2\,(a^2 + d^2)^{3/2}},$$

e lo moltiplica per l'area e per il numero di spire della seconda. Il campo vero è più debole lontano dall'asse, e la stima è un po' generosa, ma va bene per l'ordine di grandezza:

$$M \approx \frac{\mu_0 N_1 N_2\,\pi a^4}{2\,(a^2 + d^2)^{3/2}} \approx 6\times10^{-5}\ \text{H}.$$

Circa 60 microhenry. L'induttanza di ciascuna bobina, con un filo di qualche millimetro, è di circa 250 microhenry: soltanto un quarto circa del flusso della prima bobina attraversa la seconda. Il resto si richiude attorno al filo della prima senza raggiungere il rover.

## La frequenza {#frequenza}

Con una corrente sinusoidale di ampiezza $I_1$ e pulsazione $\omega$, la forza elettromotrice indotta nel rover ha ampiezza $\omega MI_1$. Matilde prova con la frequenza della rete, 50 hertz, e una corrente di 10 ampere: circa 0,2 volt, del tutto inutili. A 85 chilohertz, la frequenza scelta sulla Terra per la ricarica delle automobili, la stessa corrente induce circa 300 volt. Il guadagno viene tutto dalla rapidità della variazione: la legge di Faraday premia le frequenze alte. Duccio aggiunge che salire ancora di frequenza ha un prezzo, perché la corrente si concentra sulla superficie dei fili e la loro resistenza cresce, e perché l'elettronica deve commutare più in fretta.

## Il condensatore che compensa {#compensazione}

C'è un ostacolo. La bobina del rover ha una reattanza $\omega L_2$, che a 85 chilohertz vale circa 130 ohm, e quella reattanza limita la corrente che la tensione indotta riesce a far circolare. Duccio mette in serie alla bobina del rover un condensatore scelto in modo che il circuito risuoni proprio a 85 chilohertz:

$$C_2 = \frac{1}{\omega^2L_2} \approx \frac{1}{(5{,}3\times10^{5})^2\times2{,}5\times10^{-4}}\ \text{F} \approx 14\ \text{nF}.$$

Alla risonanza le due reattanze si cancellano, e la corrente è limitata soltanto dalla resistenza del carico, la batteria con il suo convertitore. Con una tensione indotta di circa 300 volt e un carico equivalente di una trentina di ohm, la potenza trasferita è dell'ordine di un paio di chilowatt, abbastanza per ricaricare un rover in una notte. Anche la bobina della piazzola viene compensata con un condensatore, perché il generatore non debba fornire la corrente che serve soltanto a magnetizzare la bobina.

## Il rover parcheggiato male {#allineamento}

Matilde chiede che cosa succede se il rover si ferma spostato di lato. Se il centro della bobina del rover si sposta di 20 centimetri, metà del suo raggio, una parte delle linee del campo attraversa la bobina in verso opposto, nella zona più esterna, e il flusso netto cala. Stima che la mutua induttanza scenda a circa la metà, e con essa la tensione indotta. Duccio le spiega che i sistemi veri regolano la corrente della piazzola per compensare, entro certi limiti, e che oltre quei limiti il rover riceve un messaggio: riposizionarsi. Sul pianeta senz'aria, aggiunge, il rover lo fa da solo, guidato da tre piccole bobine di misura che sentono il campo della piazzola.

## Il campo vicino alla piazzola {#esposizione}

Infine la sicurezza. Al centro della bobina della piazzola, con 10 spire e 10 ampere, il campo vale

$$B = \frac{\mu_0 N I}{2a} \approx \frac{4\pi\times10^{-7}\times10\times10}{0{,}80}\ \text{T} \approx 160\ \mu\text{T},$$

un campo che cambia 85 mila volte al secondo. Le raccomandazioni internazionali sull'esposizione del pubblico a campi magnetici di questa frequenza fissano livelli di riferimento di qualche decina di microtesla. Sotto il rover, dove il campo è più intenso, nessuno passa; a un metro dal bordo della piazzola il campo scende a pochi microtesla. La regola che Duccio propone è semplice: durante la carica nessuno si avvicina a meno di un metro, e la piazzola si spegne da sola se un sensore rileva una persona o un oggetto di metallo sotto il rover, che si scalderebbe per le correnti indotte come una pentola su una piastra a induzione.

## Il confronto con la spina {#spina}

Matilde chiede quanto si perda con le bobine rispetto a una spina. Duccio stima che i migliori sistemi a induzione della Terra trasferiscano oltre il novanta per cento dell'energia, quando le bobine sono ben allineate, contro il novantotto o novantanove per cento di un cavo con una buona presa. La differenza si trasforma in calore nelle bobine e nell'elettronica. Sul pianeta senz'aria quel calore va smaltito con radiatori, perché manca l'aria che lo porterebbe via. Il guadagno, però, è la fine delle prese consumate dalla polvere e dei rover fermi per un contatto sporco.

## Che cosa insegnano le stime {#bilancio}

Due bobine di 40 centimetri a 20 centimetri di distanza hanno una mutua induttanza di qualche decina di microhenry. A 50 hertz inducono frazioni di volt; a 85 chilohertz centinaia di volt, perché la forza elettromotrice cresce con la frequenza. Un condensatore che fa risuonare il circuito alla frequenza di lavoro elimina la reattanza delle bobine, e la potenza trasferita arriva a un paio di chilowatt. La mutua induttanza cala rapidamente con il disallineamento e con la distanza. Il campo al centro della piazzola supera i livelli raccomandati per il pubblico, e chi passa deve restare a distanza durante la carica.

## Domande di controllo {#controllo}

::: esercizio La tensione indotta [base]
Con una mutua induttanza di 60 µH e una corrente di 10 A di ampiezza a 85 kHz, quale forza elettromotrice di picco compare nella bobina del rover?
>>> soluzione
$\omega MI = 2\pi\times8{,}5\times10^{4}\times6{,}0\times10^{-5}\times10 \approx 320$ V.
:::

::: esercizio Il condensatore [medio]
Quale condensatore fa risuonare a 85 kHz una bobina di 250 µH? Quanto vale la reattanza della bobina a quella frequenza?
>>> soluzione
$\omega = 2\pi\times8{,}5\times10^{4} \approx 5{,}34\times10^{5}$ rad/s; $X_L = \omega L \approx 134$ Ω e $C = 1/(\omega^2L) \approx 1/(2{,}85\times10^{11}\times2{,}5\times10^{-4}) \approx 14$ nF.
:::

::: esercizio La distanza doppia [avanzato]
Se il rover avesse le ruote più alte e le bobine fossero a 40 cm invece che a 20 cm, di quanto cambierebbe la mutua induttanza secondo la formula della stima?
>>> soluzione
$M$ va come $(a^2 + d^2)^{-3/2}$: con $a = 0{,}40$ m si passa da $(0{,}16 + 0{,}04)^{-3/2} \approx 11{,}2$ a $(0{,}16 + 0{,}16)^{-3/2} \approx 5{,}5$ m⁻³, e la mutua induttanza si dimezza circa.
:::
