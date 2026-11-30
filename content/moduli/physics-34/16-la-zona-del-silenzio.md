---
id: m16
titolo: La zona del silenzio
sottotitolo: Società e scelte collettive, discusse nell'avamposto abbandonato di Raar, che la colonia vorrebbe riaprire come deposito per i rover proprio a metà strada fra le case e le antenne dell'osservatorio, per capire quanto è forte un trasmettitore domestico rispetto al cielo radio, fin dove arrivano le onde su un pianeta senz'aria, quali apparecchi disturbano anche senza trasmettere e come si decide una zona di silenzio radio
tipo: societa
livello: applica
minuti: 35
luogo: sito:abbandonato
concetti: ricevitori radio; mutua induttanza e trasformatori; corrente alternata e impedenza; risonanza e fattore di qualità
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Smorzamento e risonanza» e «Ricevitori per la radioastronomia»; per la zona di silenzio radio statunitense, le pagine dell'osservatorio di Green Bank e del National Radio Astronomy Observatory
---
## Il deposito conteso {#deposito}

L'avamposto di Raar è un gruppo di moduli abbandonati a metà strada fra {{colonia}} e l'osservatorio di Palo, a dodici chilometri dalle antenne. Le squadre delle miniere vorrebbero riaprirlo come deposito per i rover, con una piazzola di ricarica a induzione, un'officina e una radio per comunicare con la colonia. Tiziana Moretto ha chiesto al consiglio di discutere la proposta prima di approvarla. Il consiglio si riunisce proprio a Raar, nel modulo meno rovinato, con Settimio Ronchi, che lo coordina, Duccio Vannini per gli impianti e i responsabili delle miniere.

## Quanto è debole il cielo {#debole}

Tiziana comincia con un confronto. I radioastronomi misurano le sorgenti in jansky: un jansky è un flusso di $10^{-26}$ watt per metro quadrato per ogni hertz di banda. Le sorgenti più brillanti del cielo a bassa frequenza arrivano a qualche migliaio o decina di migliaia di jansky; quelle che Tiziana studia sono mille volte più deboli. Un piccolo trasmettitore da un watt, come la radio di un rover, a dodici chilometri produce un flusso di

$$\frac{P}{4\pi r^2} = \frac{1}{4\pi\times(1{,}2\times10^{4})^2}\ \text{W/m}^2 \approx 5{,}5\times10^{-10}\ \text{W/m}^2.$$

Se quella potenza occupa una banda di diecimila hertz, sono circa $5\times10^{-14}$ watt per metro quadrato per hertz: cinquemila miliardi di jansky. Il rover, anche lontano, è centinaia di milioni di volte più brillante della sorgente più forte del cielo. Un circuito risonante molto selettivo può tenere fuori un segnale che cade in un'altra banda; non può nulla se il disturbo cade nella stessa banda che si vuole osservare.

## Fin dove arrivano le onde {#orizzonte}

Settimio chiede se la curvatura del pianeta non protegga l'osservatorio. Duccio fa il conto dell'orizzonte. Per un'antenna alta $h$ su un pianeta di raggio $R$, l'orizzonte si trova a circa $\sqrt{2Rh}$. Con le antenne di Palo a due metri da terra e un'antenna di Raar su un palo di dieci metri, i due orizzonti si sommano: circa 5 e 11 chilometri, 16 in tutto. Raar, a dodici chilometri, è in vista diretta. Duccio aggiunge che a bassa frequenza le onde si piegano attorno alla curvatura del suolo e arrivano anche oltre l'orizzonte, soltanto un poco attenuate. Sulla Terra la ionosfera fa rimbalzare le onde corte a migliaia di chilometri; qui manca, e questa è l'unica buona notizia: un disturbo lontano oltre qualche decina di chilometri non torna giù dal cielo.

## Chi disturba senza trasmettere {#senza}

Un responsabile delle miniere propone una soluzione semplice: niente radio a Raar, soltanto telefoni via cavo. Tiziana lo ringrazia e spiega che non basta. Una piazzola di ricarica a induzione lavora a 85 chilohertz, e le sue correnti, che non sono perfette sinusoidi, contengono anche le armoniche, multipli della frequenza fondamentale, fino a qualche megahertz. Gli alimentatori a commutazione dei calcolatori, delle lampade e delle batterie dei rover spezzettano la corrente migliaia o milioni di volte al secondo, e ogni filo che collega quei circuiti diventa una piccola antenna. Il motore elettrico di un rover produce scintille alle spazzole, se ne ha, e ciascuna scintilla è un lampo radio su una banda larghissima. Nessuno di questi apparecchi trasmette volontariamente, e tutti si sentono a Palo.

## Che cosa fanno sulla Terra {#terra}

Tiziana racconta come la Terra ha affrontato lo stesso problema. Nel 1958 gli Stati Uniti istituirono attorno all'osservatorio di Green Bank, nella Virginia Occidentale, e a una stazione della marina militare vicina la zona di silenzio radio nazionale, un'area di circa 34 mila chilometri quadrati in cui ogni nuovo trasmettitore fisso deve essere coordinato con l'osservatorio. Nella zona più vicina, entro sedici chilometri, le restrizioni sono le più severe, e i telefoni cellulari sono quasi assenti. Una legge dello stato della Virginia Occidentale vieta, entro quella distanza, di usare apparecchi elettrici che disturbino la ricezione. Anche i grandi radiotelescopi più recenti sono stati costruiti in regioni remote e protette.

Duccio aggiunge che lo stesso problema esiste già dentro la colonia. Quando la piastra a induzione della cucina è accesa, una piccola radio posata accanto ne sente le armoniche come un sibilo. A dodici chilometri il sibilo è miliardi di volte più debole, e ancora troppo forte per Palo.

## Le proposte {#proposte}

Duccio presenta tre soluzioni tecniche per Raar. La prima è spostare il deposito: un altro gruppo di moduli abbandonati, più vicino alla colonia e dietro una collina rispetto a Palo, costerebbe due giorni di lavoro in più e allungherebbe di sei chilometri i viaggi dei rover. La seconda è schermare: chiudere la piazzola e l'officina in moduli di metallo collegati a terra, con filtri su tutti i cavi che escono, una gabbia di Faraday in cui le correnti indotte dalle onde si oppongono alle onde stesse. La terza è il calendario: concentrare la ricarica e i lavori rumorosi nelle ore in cui l'osservatorio guarda verso la stella, quando il cielo radio è comunque dominato dai suoi lampi. I responsabili delle miniere preferiscono Raar e la schermatura; Tiziana preferisce lo spostamento.

## La decisione {#decisione}

Dopo un'ora il consiglio vota. Il deposito si sposterà nei moduli dietro la collina, fuori dalla vista delle antenne. Raar resterà chiuso, e attorno a Palo nasce una zona di silenzio radio con un raggio di venti chilometri: dentro, ogni apparecchio elettrico nuovo va approvato dall'osservatorio, e i rover in transito spengono le radio e comunicano con un cavo lungo il percorso. Per compensare i sei chilometri in più, l'osservatorio metterà a disposizione delle miniere i dati del suo ricevitore che sorveglia i lampi della stella, utili a prevedere le tempeste. Settimio chiude la riunione ricordando che il cielo radio di un pianeta senza ionosfera è un patrimonio raro, e che un silenzio rotto si ricostruisce con fatica.

## Che cosa resta {#bilancio}

Le sorgenti del cielo radio hanno flussi di frazioni di jansky o di qualche migliaio di jansky, e un trasmettitore di un watt a dodici chilometri le supera di centinaia di milioni di volte. Un ricevitore selettivo respinge i disturbi fuori banda, mentre quelli nella stessa banda richiedono distanza, ostacoli o silenzio. Su un pianeta senz'aria le onde si propagano in vista diretta, con un orizzonte di qualche chilometro, e si piegano un poco oltre a bassa frequenza. Disturbano anche apparecchi privi di trasmettitore, come le piazzole a induzione con le loro armoniche, gli alimentatori e i motori. La zona di silenzio è una scelta collettiva che bilancia i costi per chi lavora con il valore di un cielo osservabile.

## Domande di controllo {#controllo}

::: esercizio L'orizzonte [base]
Quanto dista l'orizzonte per un'antenna alta 2,0 m su un pianeta di 6205 km di raggio?
>>> soluzione
$\sqrt{2Rh} = \sqrt{2\times6{,}205\times10^{6}\times2{,}0} \approx 5{,}0\times10^{3}$ m, circa 5 km.
:::

::: esercizio Il flusso del rover [medio]
Un rover trasmette 0,10 W su una banda di 10 kHz a 20 km dalle antenne. Quale flusso per hertz arriva, in jansky?
>>> soluzione
$0{,}10/(4\pi\times4{,}0\times10^{8}) \approx 2{,}0\times10^{-11}$ W/m²; diviso per $10^{4}$ Hz, $2{,}0\times10^{-15}$ W/m²/Hz, cioè $2\times10^{11}$ Jy.
:::

::: esercizio Le armoniche della piazzola [avanzato]
La piazzola lavora a 85 kHz. Quale armonica cade vicino a 5,0 MHz, una delle frequenze dell'osservatorio? Perché le armoniche dispari sono di solito le più intense in un'onda quasi quadrata?
>>> soluzione
$5{,}0\times10^{6}/8{,}5\times10^{4} \approx 59$: la cinquantanovesima armonica, a 5,015 MHz. Un'onda quadra simmetrica contiene soltanto armoniche dispari, con ampiezze che calano come $1/n$; la cinquantanovesima è dispari, e un'onda quasi quadra ne contiene ancora una parte.
:::
