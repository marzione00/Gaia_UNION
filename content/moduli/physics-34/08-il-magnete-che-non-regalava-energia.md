---
id: m08
titolo: Il magnete che non regalava energia
sottotitolo: Errore discusso accanto al relitto di Rase, dove una tecnica propone di avvolgere bobine attorno al grande magnete permanente di una nave caduta per ricavarne energia senza consumare nulla, per capire perché un campo costante, per quanto intenso, lascia la bobina senza corrente, da dove viene davvero l'energia di un generatore e quali altre idee sbagliate sull'induzione si nascondono nella stessa proposta
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: legge di Faraday; legge di Lenz; induttanza e circuiti RL; risonanza e fattore di qualità
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Legge di Faraday e legge di Lenz», «Induttanza e circuiti RL», «Smorzamento e risonanza» ed «Errori frequenti»
---
## Il magnete nella stiva {#stiva}

Il relitto di Rase è una nave da trasporto precipitata sulla piana molti anni prima dell'arrivo dei coloni, spezzata in due tronconi. Nella stiva del troncone posteriore c'è un oggetto che ha sempre incuriosito la colonia: un grande magnete permanente, un blocco di lega metallica largo un metro, parte di un vecchio separatore di minerali, con un campo di quasi un tesla fra le sue due facce. Oriana Pellegatta, tecnica della manutenzione di {{colonia}}, ha scritto una proposta al consiglio: avvolgere attorno al magnete grandi bobine di rame e collegarle alle batterie della colonia, per avere energia gratuita da un campo che non si esaurisce mai. Duccio Vannini, chiamato a dare un parere, va al relitto con Oriana e con Matilde Rovelli.

## L'errore {#errore}

Nella proposta Oriana scrive che «un campo magnetico così intenso, attraverso una bobina di migliaia di spire, produce una tensione elevata e continua». Aggiunge che, se la corrente indotta fosse troppo bassa, si potrebbe «portare il circuito in risonanza, così da moltiplicare l'energia raccolta». Infine scrive che la bobina andrà collegata alle batterie «attraverso un condensatore, perché una bobina blocca la corrente continua». Duccio apprezza la curiosità della proposta, e indica a Oriana tre errori, uno per frase.

## Perché il campo fermo non basta {#fermo}

La legge di Faraday lega la forza elettromotrice alla variazione del flusso magnetico, $\mathcal E = -N\,d\Phi_B/dt$. Una bobina ferma attorno a un magnete fermo vede un flusso grande e costante, e la sua derivata è nulla: la forza elettromotrice è zero, con mille spire o con un milione. Matilde lo verifica subito: avvolge una decina di spire di filo attorno a un angolo del magnete e le collega a un voltmetro sensibile. Lo strumento segna zero. Quando Matilde sfila di colpo le spire, l'ago scatta per un istante e torna a zero. Il magnete del relitto, conclude Duccio, è un serbatoio di campo e di nessuna energia disponibile; per indurre una corrente bisogna cambiare il flusso, e per cambiarlo bisogna muovere qualcosa.

## Chi paga l'energia {#paga}

Oriana obietta che allora basta far ruotare le bobine davanti al magnete, come in un alternatore. Duccio è d'accordo che così si ottiene corrente, e le chiede chi farà ruotare le bobine. Per la legge di Lenz la corrente indotta si oppone alla variazione che la produce: le bobine percorse da corrente vengono frenate dal campo del magnete, e per tenerle in rotazione serve un motore che spinge contro quel freno. L'energia elettrica raccolta viene tutta dal lavoro del motore, meno le perdite. Il magnete fa da tramite, e alla fine della giornata è identico a com'era al mattino. Una centrale elettrica funziona proprio così: i magneti degli alternatori non si consumano, e l'energia viene dal vapore, dall'acqua o dal vento che fanno girare le turbine.

## La risonanza che non moltiplica {#risonanza}

La seconda frase confonde la risonanza con una sorgente di energia. In un circuito risonante, spinto alla sua frequenza propria, le reattanze della bobina e del condensatore si compensano, e la corrente diventa grande perché l'impedenza si riduce alla sola resistenza. L'energia, però, arriva sempre dalla sorgente che spinge il circuito, e la resistenza la dissipa. La risonanza permette di prelevare con efficienza l'energia offerta da una sorgente a una certa frequenza, come fa una radio con il segnale dell'antenna; non può tirarne fuori di più di quella che la sorgente offre. Senza una forza elettromotrice che spinge, un circuito risonante oscilla soltanto se qualcuno lo ha caricato, e le sue oscillazioni si spengono.

## La bobina e la corrente continua {#continua}

La terza frase rovescia il comportamento di una bobina. Un induttore si oppone alle variazioni della corrente, e la corrente costante lo attraversa. In corrente continua, a regime, la forza elettromotrice autoindotta $-L\,dI/dt$ è nulla, e una bobina ideale si comporta come un filo, con la sola resistenza del rame. In corrente alternata la sua opposizione, la reattanza $\omega L$, cresce con la frequenza. È il condensatore, invece, che a regime blocca la corrente continua. Matilde mostra a Oriana un alimentatore della colonia: dopo il raddrizzatore, una grossa bobina in serie lascia passare la corrente continua e frena le oscillazioni rimaste, e un condensatore verso massa assorbe ciò che la bobina non ha fermato.

## La proposta corretta {#corretta}

Oriana ringrazia e riscrive la proposta. Il magnete del relitto è prezioso, ma per un altro motivo: con un campo di quasi un tesla su un metro, è perfetto per il laboratorio di fisica della scuola, dove si possono misurare forze sulle correnti, effetti Hall e correnti indotte nei metalli in movimento. Duccio suggerisce di aggiungere una frase sull'energia: se la colonia vuole un generatore di riserva, serve una sorgente che faccia lavoro, come una turbina o un motore, e il magnete del relitto può diventare il rotore di un piccolo alternatore didattico, mosso a mano.

## Riassunto {#riassunto}

Un campo magnetico costante, per quanto intenso, lascia nulla la forza elettromotrice in una bobina ferma, perché la legge di Faraday dipende dalla variazione del flusso. Muovendo le bobine si ottiene corrente, ma per la legge di Lenz il campo le frena, e l'energia elettrica viene dal lavoro di chi le muove. La risonanza aumenta la corrente perché riduce l'impedenza alla resistenza, e l'energia viene sempre dalla sorgente. Un induttore si oppone alle variazioni della corrente: in corrente continua, a regime, si comporta come un filo, mentre è il condensatore a bloccare la corrente continua.

## Domande di controllo {#controllo}

::: esercizio Il voltmetro a zero [base]
Una bobina di 1000 spire circonda una faccia del magnete, con un flusso di 0,50 Wb per spira, costante. Quanto vale la forza elettromotrice? E se il flusso scende a zero in 0,25 s?
>>> soluzione
Con il flusso costante la forza elettromotrice è nulla. Se il flusso scende a zero in 0,25 s, il valore medio vale $1000\times0{,}50/0{,}25 = 2000$ V, per un quarto di secondo.
:::

::: esercizio Il freno di Lenz [medio]
Un piccolo alternatore manda 20 W a una lampada. Trascurando le perdite, quale potenza deve fornire chi gira la manovella? Se la gira a 2,0 giri al secondo, quale momento torcente deve applicare?
>>> soluzione
Almeno 20 W. Con $\omega = 2\pi\times2{,}0 \approx 12{,}6$ rad/s, il momento torcente vale $P/\omega \approx 1{,}6$ N·m.
:::

::: esercizio La bobina in continua [avanzato]
Una bobina di 0,20 H con resistenza di 4,0 Ω è collegata a 12 V in continua. Quale corrente scorre a regime? Quale impedenza ha la stessa bobina a 50 Hz?
>>> soluzione
A regime $I = 12/4{,}0 = 3{,}0$ A. A 50 Hz la reattanza vale $2\pi\times50\times0{,}20 \approx 63$ Ω, e l'impedenza $\sqrt{4^2 + 63^2} \approx 63$ Ω.
:::
